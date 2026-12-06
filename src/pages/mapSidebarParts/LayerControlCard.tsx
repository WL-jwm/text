/**
 * 拆分自 MapSidebar.tsx — 统一图层控制卡片
 */
import { Layers, Eye, EyeOff, Database, Droplets, AlertTriangle, MapPin } from 'lucide-react';
import { TechCard } from '../../components/UI';
import { mapLayerConfigs } from '../../data/mapData';
import { overdraftLegend } from '../../data/mapDataEnhanced';
import { LAYER_ICONS } from '../mapConstants';

interface LayerControlCardProps {
  activeLayers: Set<string>;
  visibleLayers: Set<string>;
  onToggleMarkerCategory: (cat: string) => void;
  showZones: boolean;
  onToggleZones: () => void;
  showCountyCoverage: boolean;
  onToggleCountyCoverage: () => void;
  showBoundary: boolean;
  onToggleBoundary: () => void;
  showCityBoundary: boolean;
  onToggleCityBoundary: () => void;
  showOverdraft: boolean;
  onToggleOverdraft: () => void;
  overdraftFilter: Set<string>;
  onToggleOverdraftType: (type: string) => void;
}

export function LayerControlCard({
  activeLayers, visibleLayers, onToggleMarkerCategory,
  showZones, onToggleZones, showCountyCoverage, onToggleCountyCoverage,
  showBoundary, onToggleBoundary, showCityBoundary, onToggleCityBoundary,
  showOverdraft, onToggleOverdraft, overdraftFilter, onToggleOverdraftType,
}: LayerControlCardProps) {
  return (
  <TechCard title="图层控制">
    <div className="space-y-1.5">
      {/* 标注子图层 */}
      {activeLayers.has('markers') && (
        <>
          {mapLayerConfigs.map(layer => {
            const IconComp = LAYER_ICONS[layer.icon] || Layers;
            const isVisible = visibleLayers.has(layer.categories[0]);
            return (
              <button key={layer.key} onClick={() => onToggleMarkerCategory(layer.categories[0])}
                className={'w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-all border ' +
                  (isVisible ? 'border-opacity-30 bg-opacity-10' : 'border-gw-border/30 text-gw-muted hover:text-gw-text')
                }
                style={isVisible ? {
                  borderColor: layer.color + '30',
                  backgroundColor: layer.color + '10',
                  color: '#e5e7eb',
                } : {}}
              >
                <span className="flex items-center gap-2">
                  <IconComp size={13} style={isVisible ? { color: layer.color } : {}} />
                  {layer.label}
                </span>
                {isVisible ? <Eye size={13} style={{ color: layer.color }} /> : <EyeOff size={13} />}
              </button>
            );
          })}
          <div className="border-t border-gw-border/30 pt-1.5 mt-1.5 space-y-1.5">
            <button onClick={() => onToggleZones()}
              className={'w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-all border ' +
                (showZones ? 'border-blue-500/30 bg-blue-500/10 text-gw-text' : 'border-gw-border/30 text-gw-muted hover:text-gw-text')
              }>
              <span className="flex items-center gap-2">
                <Layers size={13} style={showZones ? { color: '#3b82f6' } : {}} />
                系统区划面
              </span>
              {showZones ? <Eye size={13} className="text-blue-400" /> : <EyeOff size={13} />}
            </button>
            <button onClick={() => onToggleCountyCoverage()}
              className={'w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-all border ' +
                (showCountyCoverage ? 'border-emerald-500/30 bg-emerald-500/10 text-gw-text' : 'border-gw-border/30 text-gw-muted hover:text-gw-text')
              }>
              <span className="flex items-center gap-2">
                <Database size={13} style={showCountyCoverage ? { color: '#10b981' } : {}} />
                县级数据覆盖
              </span>
              {showCountyCoverage ? <Eye size={13} className="text-emerald-400" /> : <EyeOff size={13} />}
            </button>
          </div>
        </>
      )}
      {/* 资源量子图层 */}
      {activeLayers.has('resource') && (
        <div className={activeLayers.has('markers') ? 'border-t border-gw-border/30 pt-1.5 mt-1.5' : ''}>
          <button onClick={() => onToggleCityBoundary()}
            className={'w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-all border ' +
              (showCityBoundary ? 'border-cyan-500/30 bg-cyan-500/10 text-gw-text' : 'border-gw-border/30 text-gw-muted hover:text-gw-text')
            }>
            <span className="flex items-center gap-2">
              <Droplets size={13} style={showCityBoundary ? { color: '#06b6d4' } : {}} />
              市界分级着色
            </span>
            {showCityBoundary ? <Eye size={13} className="text-cyan-400" /> : <EyeOff size={13} />}
          </button>
        </div>
      )}
      {/* 超采区子图层 */}
      {activeLayers.has('overdraft') && (
        <div className={(activeLayers.has('markers') || activeLayers.has('resource')) ? 'border-t border-gw-border/30 pt-1.5 mt-1.5' : ''}>
          <button onClick={() => onToggleOverdraft()}
            className={'w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-all border mb-1.5 ' +
              (showOverdraft ? 'border-red-500/30 bg-red-500/10 text-gw-text' : 'border-gw-border/30 text-gw-muted hover:text-gw-text')
            }>
            <span className="flex items-center gap-2">
              <AlertTriangle size={13} style={showOverdraft ? { color: '#ef4444' } : {}} />
              超采区范围
            </span>
            {showOverdraft ? <Eye size={13} className="text-red-400" /> : <EyeOff size={13} />}
          </button>
          {overdraftLegend.map(item => (
            <button key={item.type} onClick={() => onToggleOverdraftType(item.type)}
              className={'w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-all border mb-1 ' +
                (overdraftFilter.has(item.type) ? 'opacity-100' : 'opacity-40 border-gw-border/30')
              }
              style={overdraftFilter.has(item.type) ? { borderColor: item.color + '30', backgroundColor: item.fill } : {}}>
              <span className="flex items-center gap-2 text-gw-text">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ background: item.color }} />
                {item.label}
              </span>
              {overdraftFilter.has(item.type) ? <Eye size={13} style={{ color: item.color }} /> : <EyeOff size={13} />}
            </button>
          ))}
        </div>
      )}
      {/* 省界边界 — 始终可用 */}
      <div className={activeLayers.size > 0 ? 'border-t border-gw-border/30 pt-1.5 mt-1.5' : ''}>
        <button onClick={() => onToggleBoundary()}
          className={'w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-all border ' +
            (showBoundary ? 'border-blue-500/30 bg-blue-500/10 text-gw-text' : 'border-gw-border/30 text-gw-muted hover:text-gw-text')
          }>
          <span className="flex items-center gap-2">
            <MapPin size={13} style={showBoundary ? { color: '#3b82f6' } : {}} />
            省界边界
          </span>
          {showBoundary ? <Eye size={13} className="text-blue-400" /> : <EyeOff size={13} />}
        </button>
      </div>
    </div>
  </TechCard>
  );
}
