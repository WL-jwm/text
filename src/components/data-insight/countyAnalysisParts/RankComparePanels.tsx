/**
 * 拆分自 CountyAnalysisTab.tsx — 地下水依赖度排名表 / 各市平均依赖度 / 降水-依赖度散点与农业占比 / 用水部门结构
 */
import { Bar, BarChart, CartesianGrid, Cell, ComposedChart, Legend, ResponsiveContainer, Scatter, Tooltip, XAxis, YAxis } from 'recharts';
import { TechCard, ChartTooltip } from '../../UI';
import type { CountyAnalysisData, CountyAnalysisItem } from '../../../types/county';

interface RankComparePanelsProps {
  countyAnalysisData: CountyAnalysisData;
  activeKey: string | null;
  setActiveKey: (k: string | null) => void;
}

export function RankComparePanels({ countyAnalysisData, activeKey, setActiveKey }: RankComparePanelsProps) {
  return (
    <>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* 地下水依赖度排名 */}
      <TechCard title="县级地下水依赖度排名" className="scan-line" badge={`${countyAnalysisData.gwDepRank.length}县`}>
        <div className="max-h-[400px] overflow-y-auto">
          <table className="w-full text-xs">
            <thead className="sticky top-0 bg-gw-card">
              <tr className="text-gw-muted border-b border-gw-border/30">
                <th className="py-1.5 px-2 text-left">排名</th>
                <th className="py-1.5 px-2 text-left">县区</th>
                <th className="py-1.5 px-2 text-left">城市</th>
                <th className="py-1.5 px-2 text-right">总用水(亿m³)</th>
                <th className="py-1.5 px-2 text-right">地下水占比</th>
                <th className="py-1.5 px-2 text-right">农业占比</th>
              </tr>
            </thead>
            <tbody>
              {countyAnalysisData.gwDepRank.slice(0, 30).map((c: CountyAnalysisItem, i: number) => (
                <tr key={c.name} className={`border-b border-gw-border/10 hover:bg-gw-surface/30 ${
                  activeKey === c.name ? 'bg-gw-blue/10' : ''
                }`} onClick={() => setActiveKey(c.name)}>
                  <td className="py-1.5 px-2 font-mono text-gw-muted">{i + 1}</td>
                  <td className="py-1.5 px-2 text-gw-text">{c.name}</td>
                  <td className="py-1.5 px-2 text-gw-muted">{c.city.replace('市', '')}</td>
                  <td className="py-1.5 px-2 text-right font-mono">{c.totalUse?.toFixed(4) || '--'}</td>
                  <td className="py-1.5 px-2 text-right">
                    <span className={`font-mono font-bold ${c.gwRatio >= 80 ? 'text-red-400' : c.gwRatio >= 60 ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {c.gwRatio}%
                    </span>
                  </td>
                  <td className="py-1.5 px-2 text-right font-mono">{c.agriRatio != null ? c.agriRatio + '%' : '--'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TechCard>

      {/* 各市县级平均地下水占比 */}
      <TechCard title="各市县级平均地下水依赖度" className="scan-line">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={countyAnalysisData.cityGwAvg} margin={{ left: 40 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} unit="%" />
            <Tooltip content={<ChartTooltip unit="%" title="各市县级平均" />} />
            <Bar dataKey="平均地下水占比" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-3 p-2 bg-gw-surface/50 rounded-lg">
          <p className="text-[10px] text-gw-muted">
            各市下辖县区地下水依赖度算术平均值。红圈({'>='}80%)为严重依赖地下水的城市，
            橙圈({'>='}60%)为较高依赖。治理重点应聚焦高依赖度城市的农业节水。
          </p>
        </div>
      </TechCard>
    </div>

    {/* 降水-用水关联散点 */}
    {countyAnalysisData.precipUseCorr.length > 0 && (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TechCard title="降水量与地下水依赖度关联" className="scan-line" badge={`${countyAnalysisData.precipUseCorr.length}县`}>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={countyAnalysisData.precipUseCorr} margin={{ left: 10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="降水" tick={{ fill: '#94a3b8', fontSize: 10 }} unit="mm" name="降水量" />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} unit="%" name="地下水占比" />
              <Tooltip content={<ChartTooltip unit="%" title="降水-依赖度" />} />
              <Scatter dataKey="地下水占比" fill="#3b82f6" />
            </ComposedChart>
          </ResponsiveContainer>
          <p className="text-[10px] text-gw-muted mt-2">
            降水量较少的县区往往地下水依赖度更高(山前平原农业区)，
            降水量丰富的山区县地下水依赖度普遍较低。
          </p>
        </TechCard>

        <TechCard title="农业用水占比排名(前15)" className="scan-line">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={countyAnalysisData.agriRank.slice(0, 15)} layout="vertical" margin={{ left: 70 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 10 }} unit="%" />
              <YAxis type="category" dataKey="name" tick={{ fill: '#94a3b8', fontSize: 9 }} width={65} />
              <Tooltip content={<ChartTooltip unit="%" title="农业用水占比" />} />
              <Bar dataKey="agriRatio" name="农业占比" fill="#f59e0b" radius={[0, 4, 4, 0]}>
                {countyAnalysisData.agriRank.slice(0, 15).map((entry: CountyAnalysisItem, index: number) => (
                  <Cell key={index} fill={entry.agriRatio >= 70 ? '#ef4444' : entry.agriRatio >= 50 ? '#f59e0b' : '#10b981'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p className="text-[10px] text-gw-muted mt-2">
            农业用水占比是地下水超采治理的核心指标。
            红色({'>='}70%)为高农业用水县，需重点推进节水灌溉和种植结构调整。
          </p>
        </TechCard>
      </div>
    )}

    {/* 用水部门结构对比 */}
    <TechCard title="各县用水部门结构(前20)" className="scan-line">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={countyAnalysisData.topByUse} margin={{ left: 40, bottom: 40 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 8 }} angle={-45} textAnchor="end" height={60} />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} unit="亿m³" />
          <Tooltip content={<ChartTooltip title="用水部门结构" />} />
          <Legend wrapperStyle={{ fontSize: 10 }} />
          <Bar dataKey="agri" name="农业" fill="#f59e0b" stackId="s" />
          <Bar dataKey="industry" name="工业" fill="#8b5cf6" stackId="s" />
          <Bar dataKey="domestic" name="生活" fill="#3b82f6" stackId="s" />
          <Bar dataKey="eco" name="生态" fill="#10b981" stackId="s" />
        </BarChart>
      </ResponsiveContainer>
    </TechCard>
    </>
  );
}
