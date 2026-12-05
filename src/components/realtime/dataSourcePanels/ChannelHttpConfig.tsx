/**
 * 拆分自 DataSourcePanel.tsx — 通道 HTTP 数据源详细配置表单
 */

import type { ChannelSourceConfig } from '../../../config/realtimeConfig';
import type { DataChannel } from '../../../services/realtimeDataService';

interface ChannelHttpConfigProps {
  channel: DataChannel;
  httpConfig: NonNullable<ChannelSourceConfig['httpConfig']>;
  onFieldChange: (channel: DataChannel, field: string, value: string | number) => void;
  onMappingChange: (channel: DataChannel, field: string, value: string | boolean) => void;
}

export function ChannelHttpConfig({ channel, httpConfig, onFieldChange, onMappingChange }: ChannelHttpConfigProps) {
  return (
    <div className="mt-3 space-y-2 pl-8 border-l-2 border-slate-700">
      <div className="grid grid-cols-2 gap-2">
        <label className="text-xs text-slate-400">
          API 端点
          <input
            type="text"
            value={httpConfig.endpoint}
            onChange={e => onFieldChange(channel, 'endpoint', e.target.value)}
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700"
          />
        </label>
        <label className="text-xs text-slate-400">
          请求方法
          <select
            value={httpConfig.method ?? 'GET'}
            onChange={e => onFieldChange(channel, 'method', e.target.value)}
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
          </select>
        </label>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <label className="text-xs text-slate-400">
          超时(ms)
          <input
            type="number"
            value={httpConfig.timeoutMs ?? 10000}
            onChange={e => onFieldChange(channel, 'timeoutMs', parseInt(e.target.value) || 10000)}
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700"
          />
        </label>
        <label className="text-xs text-slate-400">
          重试次数
          <input
            type="number"
            value={httpConfig.maxRetries ?? 3}
            onChange={e => onFieldChange(channel, 'maxRetries', parseInt(e.target.value) || 3)}
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700"
          />
        </label>
        <label className="text-xs text-slate-400">
          重试间隔(ms)
          <input
            type="number"
            value={httpConfig.retryDelayMs ?? 2000}
            onChange={e => onFieldChange(channel, 'retryDelayMs', parseInt(e.target.value) || 2000)}
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700"
          />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <label className="text-xs text-slate-400">
          Auth Token
          <input
            type="password"
            value={httpConfig.authToken ?? ''}
            onChange={e => onFieldChange(channel, 'authToken', e.target.value)}
            placeholder="Bearer token (可选)"
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700"
          />
        </label>
        <label className="text-xs text-slate-400">
          数据路径
          <input
            type="text"
            value={httpConfig.responseMapping.dataPath ?? ''}
            onChange={e => onMappingChange(channel, 'dataPath', e.target.value)}
            placeholder="如 data.stations"
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700"
          />
        </label>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <label className="text-xs text-slate-400">
          站点ID字段
          <input
            type="text"
            value={httpConfig.responseMapping.stationIdPath}
            onChange={e => onMappingChange(channel, 'stationIdPath', e.target.value)}
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700"
          />
        </label>
        <label className="text-xs text-slate-400">
          数值字段
          <input
            type="text"
            value={httpConfig.responseMapping.valuePath}
            onChange={e => onMappingChange(channel, 'valuePath', e.target.value)}
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700"
          />
        </label>
        <label className="text-xs text-slate-400">
          时间戳字段
          <input
            type="text"
            value={httpConfig.responseMapping.timestampPath ?? ''}
            onChange={e => onMappingChange(channel, 'timestampPath', e.target.value)}
            className="block w-full mt-1 text-xs bg-slate-900 text-slate-200 rounded px-2 py-1 border border-slate-700"
          />
        </label>
      </div>
    </div>
  );
}
