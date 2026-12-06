/**
 * 拆分自 CrossAnalysis.tsx — 地热开发利用结构 / 矿坑水综合利用
 */

import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowRight } from 'lucide-react';
import { TechCard } from '../../UI';
import { geothermalUtilization } from '../../../data/geothermal';
import { mineWaterUtilization, mineHydrogeologyData } from '../../../data/mineHydrogeology';
import type { MineWaterUtilizationItem } from '../../../types/mineHydrogeology';

interface GeoMineCardsProps {
  navigate: ReturnType<typeof useNavigate>;
}

export function GeoMineCards({ navigate }: GeoMineCardsProps) {
  return (
    <>
    <TechCard title="地热开发利用结构" badge="地热资源">
      <div className="flex items-center gap-4">
        <div className="flex-1 space-y-2">
          <div className="text-center p-2 bg-amber-500/10 rounded-lg border border-amber-500/15">
            <p className="text-[10px] text-gw-muted">地热供暖面积</p>
            <p className="text-lg font-mono font-bold text-amber-400">~4500万m²</p>
          </div>
          <div className="text-center p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/15">
            <p className="text-[10px] text-gw-muted">可替代标煤</p>
            <p className="text-lg font-mono font-bold text-emerald-400">~5.0×10⁶ t/a</p>
          </div>
          <div className="text-center p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/15">
            <p className="text-[10px] text-gw-muted">回灌率(雄县)</p>
            <p className="text-lg font-mono font-bold text-gw-cyan">95%</p>
          </div>
        </div>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={geothermalUtilization?.slice(0, 5) || []} layout="vertical" margin={{ left: 0, right: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4d" />
              <XAxis type="number" stroke="#64748b" fontSize={9} />
              <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={9} width={50} />
              <Tooltip />
              <Bar dataKey="value" fill="#06b6d4" radius={[0, 2, 2, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <p className="mt-2 text-[10px] text-gw-cyan/60 hover:text-gw-cyan flex items-center gap-1 transition-colors cursor-pointer" onClick={() => navigate('/geothermal', { state: { tab: '地热利用' } })}>
        <ArrowRight size={10} /> 查看地热资源详情
      </p>
    </TechCard>
  
    <TechCard title="矿坑水综合利用" badge="矿山水文地质">
      <div className="grid grid-cols-3 gap-2 mt-2">
        <div className="text-center p-1.5 bg-gw-surface/50 rounded border border-gw-border/20">
          <p className="text-[10px] text-gw-muted">年排水总量</p>
          <p className="text-xs font-mono font-bold text-gw-cyan">{(mineWaterUtilization as MineWaterUtilizationItem[]).reduce((s: number, m: MineWaterUtilizationItem) => s + (parseFloat(m.annualDrainage) || 0), 0).toFixed(1)}亿m³/a</p>
        </div>
        <div className="text-center p-1.5 bg-gw-surface/50 rounded border border-gw-border/20">
          <p className="text-[10px] text-gw-muted">平均利用率</p>
          <p className="text-xs font-mono font-bold text-gw-cyan">{((mineWaterUtilization as MineWaterUtilizationItem[]).reduce((s: number, m: MineWaterUtilizationItem) => s + (parseFloat(m.utilizationRate) || 0), 0) / Math.max((mineWaterUtilization as MineWaterUtilizationItem[]).length, 1)).toFixed(1)}%</p>
        </div>
        <div className="text-center p-1.5 bg-gw-surface/50 rounded border border-gw-border/20">
          <p className="text-[10px] text-gw-muted">矿区数量</p>
          <p className="text-xs font-mono font-bold text-gw-cyan">{mineHydrogeologyData?.length || 0}个</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={120}>
        <BarChart data={(mineWaterUtilization as MineWaterUtilizationItem[]).slice(0, 8)} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4d" />
          <XAxis dataKey="name" stroke="#64748b" fontSize={8} angle={-30} textAnchor="end" height={40} />
          <YAxis stroke="#64748b" fontSize={9} />
          <Tooltip />
          <Bar dataKey="yield" fill="#3b82f6" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <p className="mt-2 text-[10px] text-gw-cyan/60 hover:text-gw-cyan flex items-center gap-1 transition-colors cursor-pointer" onClick={() => navigate('/mine-hydrogeology', { state: { tab: '利用率' } })}>
        <ArrowRight size={10} /> 查看矿山水文地质详情
      </p>
    </TechCard>
    </>
  );
}
