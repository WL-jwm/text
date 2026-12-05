/**
 * 拆分自 SalineSoil.tsx — 分类成因面板（类型饼图 / 成因 / 水土关系）
 */

import { useMemo } from 'react';
import {
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import { TechCard, TechTable, ChartTooltip, CHART_COLORS } from '../../components/UI';
import { salineSoilTypes, salineSoilGenesis, salineWaterSoilRelation } from '../../data/salineSoil';
import { LazyChartCard } from '../../components/LazyChartCard';
import { FilterableTechTable } from '../../components/FilterableTechTable';

export function TypesTabPanel() {
  const typePie = useMemo(() => salineSoilTypes.map((t, i) => ({
    name: t.type, value: parseFloat(t.area) || 50, color: CHART_COLORS[i],
  })), []);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <LazyChartCard title="盐碱土类型面积分布" className="scan-line" height={280}>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={typePie} cx="50%" cy="50%" innerRadius={40} outerRadius={80} paddingAngle={2} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {typePie.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip content={<ChartTooltip unit="km²" title="面积数据" />} />
            </PieChart>
          </ResponsiveContainer>
        </LazyChartCard>
        <TechCard title="盐碱土成因分析" badge="形成条件">
          <div className="space-y-2">
            {salineSoilGenesis.map((g, i) => (
              <div key={i} className="p-2 bg-gw-surface/50 rounded-lg border border-gw-border/30">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-gw-text">{g.factor}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${g.contribution === '极高' ? 'bg-red-500/15 text-red-400' : g.contribution === '高' ? 'bg-amber-500/15 text-amber-400' : 'bg-blue-500/15 text-blue-400'}`}>贡献度: {g.contribution}</span>
                </div>
                <p className="text-[10px] text-gw-muted mt-1">{g.description}</p>
              </div>
            ))}
          </div>
        </TechCard>
      </div>

      <TechCard title="盐碱土分类特征">
        <FilterableTechTable headers={['类型', '面积(万亩)', 'pH范围', '分布', '程度', '地下水类型', '治理难度']}
          rows={salineSoilTypes.map(t => [t.type, t.area, t.phRange, t.distribution, t.degree, t.groundwaterType, t.treatmentDifficulty])}
      
                          filterPlaceholder="搜索..."
          />
      </TechCard>

      <TechCard title="咸水-盐碱土垂向关联性" badge="水土关系">
        <TechTable headers={['深度', '平均含盐量', 'pH', '主要盐类', '地下水矿化度']}
          rows={salineWaterSoilRelation.map(r => [r.depth, r.avgSalinity, r.pH, r.mainSaltType, r.groundwaterMineralization])}
      />
      </TechCard>
    </div>
  );
}
