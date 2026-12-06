/**
 * 拆分自 SalineWater.tsx — 咸水分布面板（各市面积柱状 / 类型特征 / 水化学参数）
 */

import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TechCard, TechTable, ChartTooltip } from '../../components/UI';
import { salineDistribution, salineFeatures, salineHydroParams } from '../../data/salineWater';
import { LazyChartCard } from '../../components/LazyChartCard';
import { FilterableTechTable } from '../../components/FilterableTechTable';
import { ChartExport } from '../../components/ChartExport';

export function DistributionTabPanel() {
  const distBarData = useMemo(() => salineDistribution.filter(d => d.salineArea > 0).map(d => ({
    name: d.region, shallow: d.shallowSaline, deep: d.deepSaline, total: d.salineArea,
  })).sort((a, b) => b.total - a.total), []);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <LazyChartCard title="各市咸水面积对比(浅层+深层)" className="scan-line" height={280}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={distBarData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4d" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
              <YAxis stroke="#64748b" fontSize={10} label={{ value: 'km²', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#64748b' }} />
              <Tooltip content={<ChartTooltip unit="km²" title="面积数据" />} />
              <Legend wrapperStyle={{ fontSize: 10 }} />
              <Bar dataKey="shallow" name="浅层咸水" fill="#f59e0b" radius={[2, 2, 0, 0]} stackId="a" />
              <Bar dataKey="deep" name="深层咸水" fill="#ef4444" radius={[2, 2, 0, 0]} stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </LazyChartCard>
        <TechCard title="咸水分布特征" badge="水文地质">
          <div className="space-y-2">
            {salineFeatures.map((f, i) => (
              <div key={i} className="p-3 bg-gw-surface/50 rounded-lg border border-gw-border/30">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-gw-text">{f.feature}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${f.importance === '极高' ? 'bg-red-500/15 text-red-400' : 'bg-amber-500/15 text-amber-400'}`}>重要性: {f.importance}</span>
                </div>
                <p className="text-[10px] text-gw-muted mt-1">{f.description}</p>
              </div>
            ))}
          </div>
        </TechCard>
      </div>

      <TechCard title="各市咸水分布详细数据">
          <div className="mb-3 flex justify-end">
            <ChartExport data={salineDistribution} filename="saline-distribution" sheetName="咸水分布" formats={['xlsx','csv','json']} label="导出数据" />
          </div>
        <FilterableTechTable headers={['地市', '总面积(km²)', '咸水面积', '淡水面积', '淡水占比', '浅层咸水', '深层咸水']}
          rows={salineDistribution.map(d => [d.region, String(d.totalArea), String(d.salineArea), String(d.freshArea), d.freshRatio, String(d.shallowSaline), String(d.deepSaline)])}
      
                          filterPlaceholder="搜索..."
          />
      </TechCard>

      <TechCard title="咸水区水文地质参数" badge="参数特征">
        <TechTable headers={['分区', '矿化度', '含水层类型', '含水层厚度', 'K(m/d)', '涌水量', '深度']}
          rows={salineHydroParams.map(p => [p.zone, p.mineralization, p.aquiferType, p.aquiferThickness, p.K, p.yield, p.depth])}
      />
      </TechCard>
    </div>
  );
}
