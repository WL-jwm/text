/**
 * 拆分自 EnhancedMap.tsx — 城市点击详情浮层
 */

import { EyeOff } from 'lucide-react';
import type { MapPointDetail } from './enhancedMapConstants';

interface DetailPanelProps {
  point: MapPointDetail;
  onClose: () => void;
}

export function DetailPanel({ point, onClose }: DetailPanelProps) {
  return (
    <div className="absolute bottom-3 left-3 bg-gw-card/95 backdrop-blur border border-gw-border/30 rounded-lg p-3 shadow-lg z-[1000] min-w-[200px]">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-gw-text">{point.city}</span>
        <button onClick={onClose} className="text-gw-muted/50 hover:text-gw-text">
          <EyeOff size={10} />
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 text-[10px]">
        <div className="text-center">
          <div className="text-gw-muted">水位埋深</div>
          <div className="text-gw-text font-mono">{point.waterLevel}m</div>
        </div>
        <div className="text-center">
          <div className="text-gw-muted">水质等级</div>
          <div className="text-gw-text font-mono">{point.waterQuality}</div>
        </div>
        <div className="text-center">
          <div className="text-gw-muted">地温梯度</div>
          <div className="text-gw-text font-mono">{point.geothermal}</div>
        </div>
      </div>
    </div>
  );
}
