/**
 * 拆分自 CrossAnalysis.tsx — 裂隙水类型与富水性 / 咸水与盐碱土分布
 */

import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TechCard } from '../../UI';
import { fractureWaterTypes } from '../../../data/fractureWater';
import { salineDistribution } from '../../../data/salineWater';
import type { SalineDistributionItem } from '../../../types/mineHydrogeology';

interface FractureSalineCardsProps {
  navigate: ReturnType<typeof useNavigate>;
}

export function FractureSalineCards({ navigate }: FractureSalineCardsProps) {
  return (
    <>
    <TechCard title="裂隙水类型与富水性" badge="裂隙水">
      <div className="grid grid-cols-3 gap-2 mt-2">
        {fractureWaterTypes?.slice(0, 6).map((fw, i) => (
          <div key={i} className="text-center p-1.5 bg-gw-surface/50 rounded border border-gw-border/20">
            <p className="text-[10px] text-gw-muted">{fw.type}</p>
            <p className="text-xs font-mono font-bold text-gw-cyan">{fw.yield || '-'}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[10px] text-gw-cyan/60 hover:text-gw-cyan flex items-center gap-1 transition-colors cursor-pointer" onClick={() => navigate('/fracture-water')}>
        <ArrowRight size={10} /> 查看裂隙水数据
      </p>
    </TechCard>
  
    <TechCard title="咸水与盐碱土分布" badge="咸水/盐碱土">
      <div className="grid grid-cols-3 gap-2 mt-2">
        <div className="text-center p-1.5 bg-gw-surface/50 rounded border border-gw-border/20">
          <p className="text-[10px] text-gw-muted">分布面积</p>
          <p className="text-xs font-mono font-bold text-gw-cyan">{(salineDistribution as SalineDistributionItem[])[0]?.totalArea || '-'}km²</p>
        </div>
        <div className="text-center p-1.5 bg-gw-surface/50 rounded border border-gw-border/20">
          <p className="text-[10px] text-gw-muted">天然资源</p>
          <p className="text-xs font-mono font-bold text-gw-cyan">-亿m³</p>
        </div>
        <div className="text-center p-1.5 bg-gw-surface/50 rounded border border-gw-border/20">
          <p className="text-[10px] text-gw-muted">开采率</p>
          <p className="text-xs font-mono font-bold text-gw-cyan">-%</p>
        </div>
      </div>
      <p className="mt-2 text-[10px] text-gw-cyan/60 hover:text-gw-cyan flex items-center gap-1 transition-colors cursor-pointer" onClick={() => navigate('/saline-water')}>
        <ArrowRight size={10} /> 查看咸水分布
      </p>
    </TechCard>
    </>
  );
}
