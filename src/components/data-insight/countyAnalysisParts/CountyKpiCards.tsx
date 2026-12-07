/**
 * 拆分自 CountyAnalysisTab.tsx — 县级分析 KPI 卡片与用水总量 Top20 堆叠柱状图
 */
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Activity, AlertTriangle, Droplets, TrendingDown, Users } from 'lucide-react';
import { StatCard, TechCard, ChartTooltip } from '../../UI';
import type { CountyAnalysisData } from '../../../types/county';

interface CountyKpiCardsProps {
  countyAnalysisData: CountyAnalysisData;
  exportCountyData: () => void;
  setActiveKey: (k: string | null) => void;
}

export function CountyKpiCards({ countyAnalysisData, exportCountyData, setActiveKey }: CountyKpiCardsProps) {
  return (
    <>
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
      <StatCard title="分析县区" value={countyAnalysisData.stats.total} unit="个" subtitle={`${countyAnalysisData.stats.cities}个市`} icon={Users} accent="blue" />
      <StatCard title="县级总用水" value={countyAnalysisData.stats.totalUse} unit="亿m³" subtitle="2024年" icon={Droplets} accent="cyan" />
      <StatCard title="平均地下水占比" value={countyAnalysisData.stats.avgGwRatio} unit="%" subtitle="县级口径" icon={Activity} accent="amber" />
      <StatCard title="地下水开采" value={countyAnalysisData.stats.totalGwUse} unit="亿m³" subtitle="5市县级合计" icon={TrendingDown} accent="red" />
      <StatCard title="最高依赖度" value={countyAnalysisData.gwDepRank[0]?.gwRatio || 0} unit="%" subtitle={countyAnalysisData.gwDepRank[0]?.name || ''} icon={AlertTriangle} accent="red" />
    </div>

    {/* 用水量Top20 */}
    <TechCard title="县级用水总量排名(Top20)" className="scan-line">
      <div className="flex justify-end mb-3">
        <button onClick={exportCountyData} className="text-[10px] text-gw-cyan/60 hover:text-gw-cyan flex items-center gap-1 transition-colors">
          导出全部县级数据 <span className="ml-1 opacity-60">&darr;</span>
        </button>
      </div>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={countyAnalysisData.topByUse} layout="vertical" margin={{ left: 80 }}
          onClick={(data) => { if (data?.activePayload?.[0]) setActiveKey(data.activePayload[0].payload.name); }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 10 }} unit="亿m³" />
          <YAxis type="category" dataKey="name" tick={{ fill: '#94a3b8', fontSize: 9 }} width={75} />
          <Tooltip content={<ChartTooltip title="县级用水总量" />} />
          <Bar dataKey="agri" name="农业" stackId="a" fill="#f59e0b" />
          <Bar dataKey="industry" name="工业" stackId="a" fill="#8b5cf6" />
          <Bar dataKey="domestic" name="生活" stackId="a" fill="#3b82f6" />
          <Bar dataKey="eco" name="生态" stackId="a" fill="#10b981" />
        </BarChart>
      </ResponsiveContainer>
    </TechCard>
    </>
  );
}
