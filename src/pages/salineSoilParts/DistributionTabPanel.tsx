/**
 * 拆分自 SalineSoil.tsx — 盐碱地分布面板（分区柱状 / 麦区概况 / 导出）
 */

import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ComposedChart, Line,
} from 'recharts';
import { TechCard, ChartTooltip } from '../../components/UI';
import { salineSoilDistribution, salineWheatData } from '../../data/salineSoil';
import { LazyChartCard } from '../../components/LazyChartCard';
import { FilterableTechTable } from '../../components/FilterableTechTable';
import { ChartExport } from '../../components/ChartExport';

export function DistributionTabPanel() {
  const distBarData = useMemo(() => salineSoilDistribution
    .map(d => ({ name: d.region, saline: d.saline, alkaline: d.alkaline, total: d.totalSalineAlkali, reclamation: d.reclamationRate }))
    .sort((a, b) => b.total - a.total), []);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <LazyChartCard title="各市盐碱地面积分布" className="scan-line" height={280}>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={distBarData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4d" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} angle={-30} textAnchor="end" height={40} />
              <YAxis stroke="#64748b" fontSize={10} label={{ value: '万亩', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#64748b' }} />
              <Tooltip content={<ChartTooltip title="各市盐碱地面积分布" />} />
              <Legend wrapperStyle={{ fontSize: 10 }} />
              <Bar dataKey="saline" name="盐土(万亩)" fill="#f59e0b" radius={[2, 2, 0, 0]} stackId="a" />
              <Bar dataKey="alkaline" name="碱土(万亩)" fill="#ef4444" radius={[2, 2, 0, 0]} stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </LazyChartCard>
        <LazyChartCard title="治理率与盐土占比对比" className="scan-line" height={280}>
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={distBarData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4d" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} angle={-30} textAnchor="end" height={40} />
              <YAxis stroke="#64748b" fontSize={10} label={{ value: '%', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#64748b' }} />
              <Tooltip content={<ChartTooltip unit="%" title="" />} />
              <Legend wrapperStyle={{ fontSize: 10 }} />
              <Bar dataKey="reclamation" name="治理率(%)" fill="#10b981" radius={[2, 2, 0, 0]} />
              <Line type="monotone" dataKey="salineRatio" name="盐土占比(%)" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </LazyChartCard>
      </div>

      <TechCard title="各市盐碱地详细数据">
          <div className="mb-3 flex justify-end">
            <ChartExport data={salineSoilDistribution} filename="saline-soil-distribution" sheetName="盐碱地分布" formats={['xlsx','csv','json']} label="导出数据" />
          </div>
        <FilterableTechTable headers={['地市', '总面积(万亩)', '盐土', '碱土', '变化趋势', '盐土占比(%)', '治理率(%)']}
          rows={salineSoilDistribution.map(d => [d.region, String(d.totalSalineAlkali), String(d.saline), String(d.alkaline), d.change, String(d.salineRatio), String(d.reclamationRate)])}
      
                          filterPlaceholder="搜索..."
          />
      </TechCard>

      <TechCard title="旱碱麦推广概况" badge="特色农业">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div className="p-3 bg-gw-surface/50 rounded-lg border border-gw-border/30 text-center">
            <div className="text-[10px] text-gw-muted">种植面积</div>
            <div className="text-lg font-mono text-gw-highlight">{salineWheatData.plantingArea}万亩</div>
          </div>
          <div className="p-3 bg-gw-surface/50 rounded-lg border border-gw-border/30 text-center">
            <div className="text-[10px] text-gw-muted">产量范围</div>
            <div className="text-lg font-mono text-gw-cyan">{salineWheatData.yieldRange}</div>
          </div>
          <div className="p-3 bg-gw-surface/50 rounded-lg border border-gw-border/30 text-center">
            <div className="text-[10px] text-gw-muted">品牌</div>
            <div className="text-sm font-semibold text-gw-text mt-1">{salineWheatData.brand}</div>
          </div>
        </div>
        <div className="mt-3 space-y-1">
          <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">主要区域：</span>{salineWheatData.mainRegions}</p>
          <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">主要品种：</span>{salineWheatData.mainVarieties}</p>
          <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">营养特征：</span>{salineWheatData.nutritionalFeatures}</p>
        </div>
      </TechCard>
    </div>
  );
}
