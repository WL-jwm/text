/**
 * 拆分自 SalineSoil.tsx — 治理成效面板（历史面积趋势 / 减少统计）
 */

import { useMemo } from 'react';
import {
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area,
} from 'recharts';
import { Sprout, MapPin, AlertTriangle, TrendingDown } from 'lucide-react';
import { TechCard, StatCard, ChartTooltip } from '../../components/UI';
import { salineSoilHistory } from '../../data/salineSoil';
import { LazyChartCard } from '../../components/LazyChartCard';
import { FilterableTechTable } from '../../components/FilterableTechTable';

export function HistoryTabPanel() {
  const historyLineData = useMemo(() => salineSoilHistory.map(h => ({
    name: h.period,
    area: parseFloat(h.totalArea.replace('~', '')) || 700,
  })), []);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard title="1950s总面积" value="1800" unit="万亩" icon={AlertTriangle} accent="red" />
        <StatCard title="2024年面积" value="707" unit="万亩" icon={MapPin} accent="amber" />
        <StatCard title="累计减少" value="1093" unit="万亩" icon={TrendingDown} accent="emerald" />
        <StatCard title="减少比例" value="60.7" unit="%" icon={Sprout} accent="blue" />
      </div>

      <LazyChartCard title="盐碱地面积变化趋势" className="scan-line" height={280}>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={historyLineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4d" />
            <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
            <YAxis stroke="#64748b" fontSize={10} label={{ value: '万亩', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#64748b' }} domain={[0, 2000]} />
            <Tooltip content={<ChartTooltip unit="km²" title="面积数据" />} />
            <Area type="monotone" dataKey="area" name="盐碱地面积(万亩)" stroke="#ef4444" fill="#ef4444" fillOpacity={0.15} strokeWidth={2} dot={{ fill: '#ef4444', r: 4 }} />
          </AreaChart>
        </ResponsiveContainer>
      </LazyChartCard>

      <TechCard title="盐碱地治理历史进程">
        <FilterableTechTable headers={['时期', '面积(万亩)', '主要措施', '阶段减少', '累计减少']}
          rows={salineSoilHistory.map(h => [h.period, h.totalArea, h.majorMeasure, h.reduction, h.cumulativeReduction])}
      
                          filterPlaceholder="搜索..."
          />
      </TechCard>

      <TechCard title="治理成效综合评价" badge="战略意义">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">面积变化：</span>河北省盐碱地面积从1950年代约1800万亩减少至2024年约707万亩，累计治理1093万亩，减少比例60.7%。特别是2015年以来南水北调通水后，治理速度明显加快。</p>
            <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">产能提升：</span>沧州黄骅旱碱麦亩产从不足100kg提高到450kg，"黄骅旱碱麦"获批国家地理标志产品，形成完整的种植-加工-销售产业链。</p>
          </div>
          <div className="space-y-2">
            <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">生态改善：</span>滨海盐碱地植被覆盖率显著提高（曹妃甸从10%增至85%），土壤有机质含量增加0.3~0.8%，生物多样性明显恢复。</p>
            <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">战略意义：</span>盐碱地综合利用是国家粮食安全战略的重要组成部分。习近平总书记2023年考察沧州时强调"开展盐碱地综合利用，是一个战略问题"。</p>
          </div>
        </div>
      </TechCard>
    </div>
  );
}
