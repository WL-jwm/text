/**
 * 拆分自 DataSourcePanel.tsx — 通道 WebSocket 数据源详细配置表单
 */

import type { ChannelSourceConfig } from '../../../config/realtimeConfig';
import type { DataChannel } from '../../../services/realtimeDataService';

interface ChannelWsConfigProps {
  channel: DataChannel;
  wsConfig: NonNullable<ChannelSourceConfig['wsConfig']>;
  onWsChange: (channel: DataChannel, field: string, value: string | number) => void;
}

export function ChannelWsConfig({ channel, wsConfig, onWsChange }: ChannelWsConfigProps) {
  return (
    <div className="mt-3 space-y-2 pl-8 border-l-2 border-slate-700">
      <div className="grid grid-cols-2 gap-2">
        <label className="text-xs text-slate-400">
          WebSocket URL
          <input type="text" value={wsConfig.url}
            onChange={e => onWsChange(channel, 'url', e.target.value)}
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700" />
        </label>
        <label className="text-xs text-slate-400">
          心跳间隔(ms)
          <input type="number" value={wsConfig.heartbeatMs ?? 30000}
            onChange={e => onWsChange(channel, 'heartbeatMs', parseInt(e.target.value) || 30000)}
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700" />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <label className="text-xs text-slate-400">
          重连间隔(ms)
          <input type="number" value={wsConfig.reconnectDelayMs ?? 3000}
            onChange={e => onWsChange(channel, 'reconnectDelayMs', parseInt(e.target.value) || 3000)}
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700" />
        </label>
        <label className="text-xs text-slate-400">
          最大重连次数
          <input type="number" value={wsConfig.maxReconnects ?? 5}
            onChange={e => onWsChange(channel, 'maxReconnects', parseInt(e.target.value) || 5)}
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700" />
        </label>
      </div>
    </div>
  );
}
