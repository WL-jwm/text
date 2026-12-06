/**
 * 拆分自 wsDataSourceBase.ts — 通道运维纯函数（指标快照 / 心跳保活 / 主动断开）
 * 基类方法仅保留上下文编排，具体逻辑集中于此以便测试与复用。
 */

import { connectionLogger } from './realtimeLogger';
import type { WsConnectionState, DataSourceType } from './realtimeTypes';
import type { WsChannelContext } from './wsChannelTypes';

export interface WsMetrics {
  state: WsConnectionState;
  reconnectCount: number;
  messagesReceived: number;
  bytesReceived: number;
  errors: number;
  lastMessageTime: number;
  url: string | null;
}

const IDLE_METRICS: WsMetrics = {
  state: 'idle',
  reconnectCount: 0,
  messagesReceived: 0,
  bytesReceived: 0,
  errors: 0,
  lastMessageTime: 0,
  url: null,
};

/** 读取通道连接指标（无上下文时返回 idle 快照） */
export function buildWsMetrics(ctx: WsChannelContext | undefined): WsMetrics {
  if (!ctx) return { ...IDLE_METRICS };
  return {
    state: ctx.state,
    reconnectCount: ctx.reconnectCount,
    messagesReceived: ctx.messagesReceived,
    bytesReceived: ctx.bytesReceived,
    errors: ctx.errors,
    lastMessageTime: ctx.lastMessageTime,
    url: ctx.wsConfig.url,
  };
}

/** 启动心跳定时器（发送 ping 帧 + 静默超时检测） */
export function startWsHeartbeat(ctx: WsChannelContext, sourceType: DataSourceType): void {
  const heartbeatMs = ctx.wsConfig.heartbeatMs ?? 30000;
  stopWsHeartbeat(ctx);
  ctx.heartbeatTimer = setInterval(() => {
    if (ctx.ws?.readyState === WebSocket.OPEN) {
      // 发送 ping 帧（以文本形式，服务端需支持）
      try {
        ctx.ws.send(JSON.stringify({ type: 'ping', timestamp: Date.now() }));
      } catch {
        // 发送失败，连接可能已断开
        connectionLogger.warn(ctx.channel, sourceType, '心跳发送失败');
      }
    }
    // 检查消息超时
    if (ctx.lastMessageTime > 0) {
      const silentMs = Date.now() - ctx.lastMessageTime;
      const maxSilent = heartbeatMs * 3; // 3 倍心跳间隔无消息视为超时
      if (silentMs > maxSilent) {
        connectionLogger.warn(ctx.channel, sourceType, `消息超时 ${silentMs}ms，主动断开重连`);
        ctx.ws?.close(4000, 'Heartbeat timeout');
      }
    }
  }, heartbeatMs);
}

/** 停止心跳定时器 */
export function stopWsHeartbeat(ctx: WsChannelContext): void {
  if (ctx.heartbeatTimer) {
    clearInterval(ctx.heartbeatTimer);
    ctx.heartbeatTimer = null;
  }
}

/** 断开并清理通道：停止心跳/重连定时器、摘除事件回调后关闭 socket */
export function teardownWsChannel(
  ctx: WsChannelContext,
  sourceType: DataSourceType,
  updateState: (ctx: WsChannelContext, state: WsConnectionState) => void
): void {
  stopWsHeartbeat(ctx);
  if (ctx.reconnectTimer) {
    clearTimeout(ctx.reconnectTimer);
    ctx.reconnectTimer = null;
  }
  if (ctx.ws) {
    updateState(ctx, 'closing');
    try {
      ctx.ws.onclose = null; // 阻止 onclose 触发重连
      ctx.ws.onerror = null;
      ctx.ws.onmessage = null;
      ctx.ws.onopen = null;
      ctx.ws.close(1000, 'Normal closure');
    } catch {
      // 忽略关闭错误
    }
    ctx.ws = null;
  }
  updateState(ctx, 'closed');
  connectionLogger.info(ctx.channel, sourceType, '已主动断开');
}
