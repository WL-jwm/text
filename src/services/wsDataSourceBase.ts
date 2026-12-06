/**
 * WebSocket 实时数据源 — 抽象基类
 *  连接管理 / 消息解析 / 心跳保活 / 断线重连 / 状态维护（自 wsDataSource.ts 继承拆分）
 */

import { connectionLogger } from './realtimeLogger';
import type { WsSourceConfig, WsConnectionState, DataSourceType } from './realtimeTypes';
import type { DataChannel, RealtimeReading, ChannelConfig } from './realtimeDataService';
import { parseWsReadings } from './wsMessageParser';
import { openWsChannel } from './wsLifecycle';
import type { WsChannelContext } from './wsChannelTypes';
import {
  buildWsMetrics, startWsHeartbeat, stopWsHeartbeat, teardownWsChannel,
  type WsMetrics,
} from './wsChannelOps';

export abstract class WebSocketDataSourceBase {
  readonly type: DataSourceType = 'ws';
  readonly isPush = true;
  protected contexts = new Map<DataChannel, WsChannelContext>();
  protected stateListeners = new Set<(channel: DataChannel, state: WsConnectionState) => void>();

  onStateChange(callback: (channel: DataChannel, state: WsConnectionState) => void): () => void {

    this.stateListeners.add(callback);

    return () => this.stateListeners.delete(callback);

  }

  getState(channel: DataChannel): WsConnectionState {

    return this.contexts.get(channel)?.state ?? 'idle';

  }

  getMetrics(channel: DataChannel): WsMetrics {
    return buildWsMetrics(this.contexts.get(channel));
  }

  connect(

    channel: DataChannel,

    config: ChannelConfig,

    onReading: (readings: RealtimeReading[]) => void,

    onError: (error: Error) => void,

  ): () => void {

    const wsConfig = (config as ChannelConfig & { wsConfig?: WsSourceConfig }).wsConfig;



    if (!wsConfig) {

      const err = new Error(`通道 ${channel} 未配置 WebSocket 数据源参数`);

      connectionLogger.error(channel, this.type, err.message);

      onError(err);

      return () => {};

    }



    // 如果已有连接，先关闭

    this.disconnectChannel(channel);



    const ctx: WsChannelContext = {

      channel,

      config,

      wsConfig,

      onReading,

      onError,

      ws: null,

      state: 'idle',

      reconnectCount: 0,

      heartbeatTimer: null,

      reconnectTimer: null,

      lastMessageTime: 0,

      messagesReceived: 0,

      bytesReceived: 0,

      errors: 0,

    };



    this.contexts.set(channel, ctx);

    this.connectWs(ctx);



    return () => {

      this.disconnectChannel(channel);

    };

  }

  private connectWs(ctx: WsChannelContext): void {
    openWsChannel(ctx, {
      updateState: (c, s) => this.updateState(c, s),
      startHeartbeat: c => this.startHeartbeat(c),
      stopHeartbeat: c => this.stopHeartbeat(c),
      handleMessage: (c, d) => this.parseWsMessage(c, d),
      scheduleReconnect: c => this.scheduleReconnect(c),
    });
  }

  private parseWsMessage(ctx: WsChannelContext, data: string): void {
    const { channel } = ctx;
    const readings = parseWsReadings(ctx, data);
    if (readings && readings.length > 0) {
      ctx.onReading(readings);
      connectionLogger.debug(channel, this.type, `收到 ${readings.length} 条读数`);
    }
  }

  private startHeartbeat(ctx: WsChannelContext): void {
    startWsHeartbeat(ctx, this.type);
  }

  private stopHeartbeat(ctx: WsChannelContext): void {
    stopWsHeartbeat(ctx);
  }

  private scheduleReconnect(ctx: WsChannelContext): void {

    const reconnectDelayMs = ctx.wsConfig.reconnectDelayMs ?? 3000;

    ctx.reconnectCount++;



    connectionLogger.info(ctx.channel, this.type, `${reconnectDelayMs}ms 后重连 (${ctx.reconnectCount})`);



    ctx.reconnectTimer = setTimeout(() => {

      this.connectWs(ctx);

    }, reconnectDelayMs);

  }

  private disconnectChannel(channel: DataChannel): void {
    const ctx = this.contexts.get(channel);
    if (!ctx) return;
    teardownWsChannel(ctx, this.type, (c, s) => this.updateState(c, s));
    this.contexts.delete(channel);
  }

  private updateState(ctx: WsChannelContext, state: WsConnectionState): void {

    ctx.state = state;

    this.stateListeners.forEach(cb => cb(ctx.channel, state));

  }
}
