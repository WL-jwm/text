/**
 * 拆分自 CountyAnalysisTab.tsx — 灌溉需水强度排名表 / 县级用水总量-地下水占比散点图
 */

import { CartesianGrid, ComposedChart, Legend, ReferenceLine, ResponsiveContainer, Scatter, Tooltip, XAxis, YAxis } from 'recharts';
import {
  CITY_SCATTER_COLORS, buildCountyScatterData, groupScatterByCity,
} from './countyScatterData';
import { TechCard, ChartTooltip, DataSourceNote } from '../../UI';
import type { CountyAnalysisData, IrrigationEfficiencyItem } from '../../../types/county';

interface IrrigationScatterPanelsProps {
  countyAnalysisData: CountyAnalysisData;
  irrigationEfficiency: IrrigationEfficiencyItem[];
}

export function IrrigationScatterPanels({ countyAnalysisData, irrigationEfficiency }: IrrigationScatterPanelsProps) {
  // 散点数据构建（下沉至 countyScatterData，原两处重复 IIFE 复用同一结果）
  const scatterData = buildCountyScatterData();
  const cityGroups = groupScatterByCity(scatterData);

  return (
    <>
      {/* 灌溉效率与降水关联 */}
      {irrigationEfficiency.length > 0 && (
        <TechCard title="灌溉需水强度排名" className="scan-line" badge={`${irrigationEfficiency.length}县`}>
          <p className="text-[10px] text-gw-muted mb-2">
            灌溉需水强度 = 农业用水量 / 年降水量，反映单位降水补给下的灌溉需求。
            高值县区需重点关注节水灌溉和种植结构调整。
          </p>
          <div className="max-h-[350px] overflow-y-auto">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-gw-card">
                <tr className="text-gw-muted border-b border-gw-border/30">
                  <th className="py-1.5 px-2 text-left">排名</th>
                  <th className="py-1.5 px-2 text-left">县区</th>
                  <th className="py-1.5 px-2 text-left">城市</th>
                  <th className="py-1.5 px-2 text-right">降水(mm)</th>
                  <th className="py-1.5 px-2 text-right">农业用水(亿m³)</th>
                  <th className="py-1.5 px-2 text-right">农业占比</th>
                  <th className="py-1.5 px-2 text-right">灌溉强度</th>
                </tr>
              </thead>
              <tbody>
                {irrigationEfficiency.slice(0, 30).map((c: IrrigationEfficiencyItem, i: number) => (
                  <tr key={c.name} className="border-b border-gw-border/10 hover:bg-gw-surface/30">
                    <td className="py-1.5 px-2 font-mono text-gw-muted">{i + 1}</td>
                    <td className="py-1.5 px-2 text-gw-text">{c.name}</td>
                    <td className="py-1.5 px-2 text-gw-muted">{c.city}</td>
                    <td className="py-1.5 px-2 text-right font-mono">{c.precip}</td>
                    <td className="py-1.5 px-2 text-right font-mono">{c.agriUse.toFixed(4)}</td>
                    <td className="py-1.5 px-2 text-right">
                      <span className={`font-mono ${c.agriRatio >= 70 ? 'text-red-400' : c.agriRatio >= 50 ? 'text-amber-400' : 'text-emerald-400'}`}>
                        {c.agriRatio}%
                      </span>
                    </td>
                    <td className="py-1.5 px-2 text-right font-mono text-gw-cyan">{c.irrigPerMm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TechCard>
      )}

      {/* D-18: 县级用水总量 vs 地下水占比散点图 */}
      {countyAnalysisData.precipUseCorr.length > 0 && (
        <TechCard title="县级用水总量 vs 地下水占比" badge={`${countyAnalysisData.precipUseCorr.length}县`} className="scan-line">
          <div className="flex items-center gap-3 mb-2 text-[10px] text-gw-muted">
            <span>X轴: 总用水量(亿m³)</span>
            <span>Y轴: 地下水占比(%)</span>
            <span>颜色=城市</span>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={scatterData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis type="number" dataKey="totalUse" tick={{ fill: '#94a3b8', fontSize: 10 }} unit="亿m³" name="总用水量" />
              <YAxis type="number" dataKey="gwRatio" tick={{ fill: '#94a3b8', fontSize: 10 }} unit="%" name="地下水占比" domain={[0, 100]} />
              <Tooltip content={<ChartTooltip title="用水总量 vs 地下水占比" />} />
              <Legend wrapperStyle={{ fontSize: 10 }} />
              {cityGroups.map(({ city, points }) => (
                <Scatter key={city} name={city} data={points} fill={CITY_SCATTER_COLORS[city] || '#64748b'} fillOpacity={0.7} />
              ))}
              <ReferenceLine y={70} stroke="#ef4444" strokeDasharray="5 3" strokeOpacity={0.3} />
              <ReferenceLine y={50} stroke="#f59e0b" strokeDasharray="5 3" strokeOpacity={0.3} />
            </ComposedChart>
          </ResponsiveContainer>
          <DataSourceNote source="各色点代表不同城市的县区 | 红线=70%高依赖 | 黄线=50%中依赖 | 左下角为低用水低依赖县区" />
        </TechCard>
      )}
    </>
  );
}
