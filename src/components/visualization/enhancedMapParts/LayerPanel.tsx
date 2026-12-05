/**
 * 拆分自 EnhancedMap.tsx — 图层控制面板浮层（含水位图例）
 */

import { Layers, Eye, EyeOff } from 'lucide-react';
import { COLOR_SCHEMES } from '../../../utils/idwInterpolation';
import { colorToCss, type LayerConfig } from './enhancedMapConstants';

interface LayerPanelProps {
  layers: LayerConfig[];
  onToggleLayer: (key: string) => void;
  onSetOpacity: (key: string, opacity: number) => void;
  onHide: () => void;
}

export function LayerPanel({ layers, onToggleLayer, onSetOpacity, onHide }: LayerPanelProps) {
  return (
    <div className="absolute top-3 right-3 bg-gw-card/95 backdrop-blur border border-gw-border/30 rounded-lg p-3 shadow-lg z-[1000] min-w-[180px]">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-medium text-gw-text flex items-center gap-1">
          <Layers size={10} />
          图层控制
        </span>
        <button onClick={onHide} className="text-gw-muted/50 hover:text-gw-text">
          <EyeOff size={10} />
        </button>
      </div>
      <div className="space-y-1.5">
        {layers.map(l => (
          <div key={l.key} className="flex items-center gap-2">
            <button
              onClick={() => onToggleLayer(l.key)}
              className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                l.visible ? 'bg-gw-blue/20 border-gw-blue/40' : 'border-gw-border/30'
              }`}
            >
              {l.visible && <Eye size={8} className="text-gw-highlight" />}
            </button>
            <span className="text-[10px] text-gw-muted flex-1">{l.label}</span>
            {l.visible && l.key !== 'base' && l.key !== 'markers' && (
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.1"
                value={l.opacity}
                onChange={e => onSetOpacity(l.key, parseFloat(e.target.value))}
                className="w-12 h-1"
              />
            )}
          </div>
        ))}
      </div>
      {/* 图例 */}
      <div className="mt-2 pt-2 border-t border-gw-border/20">
        <div className="text-[9px] text-gw-muted mb-1">水位图例 (m)</div>
        <div className="flex h-3 rounded overflow-hidden">
          {COLOR_SCHEMES.waterLevel.map((c, i) => (
            <div key={i} className="flex-1" style={{ background: colorToCss(c) }} title={`${Math.round((i / (COLOR_SCHEMES.waterLevel.length - 1)) * 80)}m`} />
          ))}
        </div>
        <div className="flex justify-between text-[8px] text-gw-muted/50 mt-0.5">
          <span>0m</span><span>40m</span><span>80m</span>
        </div>
      </div>
    </div>
  );
}
