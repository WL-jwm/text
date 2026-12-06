/**
 * 拆分自 CrossAnalysis.tsx — 含水层组参数对比 / 水源地构造类型分布
 */

import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ArrowRight } from 'lucide-react';
import { TechCard } from '../../UI';
import { quaternaryAquiferGroups } from '../../../data/geology';
import { waterSourceClassification } from '../../../data/waterSource';

interface AquiferSourceCardsProps {
  navigate: ReturnType<typeof useNavigate>;
}

export function AquiferSourceCards({ navigate }: AquiferSourceCardsProps) {
  return (
    <>
    <TechCard title="含水层组参数对比" className="scan-line" badge="基础地质 → 水文参数" >
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={quaternaryAquiferGroups.map(g => ({ name: g.group, K: g.K?.[0] || 0, yield: g.yield?.[0] || 0 }))} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4d" />
          <XAxis dataKey="name" stroke="#64748b" fontSize={9} />
          <YAxis yAxisId="left" stroke="#3b82f6" fontSize={9} label={{ value: 'K (m/d)', angle: -90, position: 'insideLeft', style: { fill: '#3b82f6', fontSize: 9 } }} />
          <YAxis yAxisId="right" orientation="right" stroke="#06b6d4" fontSize={9} label={{ value: '涌水量(m³/d)', angle: 90, position: 'insideRight', style: { fill: '#06b6d4', fontSize: 9 } }} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: 10 }} />
          <Bar yAxisId="left" dataKey="K" name="渗透系数K" fill="#3b82f6" radius={[2, 2, 0, 0]} />
          <Bar yAxisId="right" dataKey="yield" name="涌水量" fill="#06b6d4" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <p className="mt-2 text-[10px] text-gw-cyan/60 hover:text-gw-cyan flex items-center gap-1 transition-colors cursor-pointer" onClick={() => navigate('/hydro-params', { state: { tab: '含水层参数' } })}>
        <ArrowRight size={10} /> 查看基础地质详情
      </p>
    </TechCard>
  
    <TechCard title="水源地构造类型分布" badge="水源地" className="hud-corners">
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={Object.entries(waterSourceClassification || {}).map(([k, v]) => ({ name: k, value: Array.isArray(v) ? v.length : 0 }))} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4d" />
          <XAxis dataKey="name" stroke="#64748b" fontSize={9} />
          <YAxis stroke="#64748b" fontSize={9} />
          <Tooltip />
          <Bar dataKey="value" fill="#f59e0b" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <p className="mt-2 text-[10px] text-gw-cyan/60 hover:text-gw-cyan flex items-center gap-1 transition-colors cursor-pointer" onClick={() => navigate('/water-source', { state: { tab: '类型分布' } })}>
        <ArrowRight size={10} /> 查看水源地详情
      </p>
    </TechCard>
    </>
  );
}
