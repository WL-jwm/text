/**
 * 拆分自 CrossAnalysis.tsx — 岩溶水化学特征 / 系统分区面积TOP5
 */

import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowRight } from 'lucide-react';
import { TechCard } from '../../UI';
import { karstWaterChemistry } from '../../../data/karstWater';
import { systemZones } from '../../../data/systemZoning';

interface KarstZoneCardsProps {
  navigate: ReturnType<typeof useNavigate>;
}

export function KarstZoneCards({ navigate }: KarstZoneCardsProps) {
  return (
    <>
    <TechCard title="岩溶水化学特征" badge="岩溶水">
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={karstWaterChemistry?.slice(0, 8) || []} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4d" />
          <XAxis dataKey="name" stroke="#64748b" fontSize={9} />
          <YAxis stroke="#64748b" fontSize={9} />
          <Tooltip />
          <Bar dataKey="tds" fill="#3b82f6" name="TDS" radius={[2, 2, 0, 0]} />
          <Bar dataKey="hardness" fill="#8b5cf6" name="总硬度" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <p className="mt-2 text-[10px] text-gw-cyan/60 hover:text-gw-cyan flex items-center gap-1 transition-colors cursor-pointer" onClick={() => navigate('/karst-water', { state: { tab: '水化学特征' } })}>
        <ArrowRight size={10} /> 查看岩溶泉域
      </p>
    </TechCard>
  
    <TechCard title="系统分区面积TOP5" badge="系统分区">
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={systemZones?.slice(0, 5).map(z => ({ name: z.name?.length > 10 ? z.name.slice(0, 10) + '...' : z.name, area: z.area })) || []} layout="vertical" margin={{ left: 0, right: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4d" />
          <XAxis type="number" stroke="#64748b" fontSize={9} />
          <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={9} width={70} />
          <Tooltip />
          <Bar dataKey="area" fill="#3b82f6" radius={[0, 2, 2, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <p className="mt-2 text-[10px] text-gw-cyan/60 hover:text-gw-cyan flex items-center gap-1 transition-colors cursor-pointer" onClick={() => navigate('/system-zoning')}>
        <ArrowRight size={10} /> 查看系统分区详情
      </p>
    </TechCard>
    </>
  );
}
