/**
 * 拆分自 CountyAnalysisTab.tsx — 县级多维雷达对比（县区选择器 + 雷达图）
 */
import { Legend, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Check } from 'lucide-react';
import { TechCard, ChartTooltip, CHART_COLORS } from '../../UI';
import type { SelectableCountyItem } from '../../../types/county';

interface RadarCompareCardProps {
  selectableCounties: SelectableCountyItem[];
  selectedCounties: Set<string>;
  toggleCountySelect: (n: string) => void;
  radarCompareData: Record<string, unknown>[];
}

export function RadarCompareCard({ selectableCounties, selectedCounties, toggleCountySelect, radarCompareData }: RadarCompareCardProps) {
  return (
    <>
    {/* 县级多维雷达图对比 */}
    <TechCard title="县级多维对比(选择2-6个县区)" className="scan-line" badge={`${selectedCounties.size}/6`}>
      <div className="mb-3 p-2 bg-gw-surface/50 rounded-lg max-h-32 overflow-y-auto">
        <p className="text-[10px] text-gw-muted mb-1.5">点击选择县区进行雷达图对比:</p>
        <div className="flex flex-wrap gap-1">
          {selectableCounties.map(c => {
            const isSelected = selectedCounties.has(c.name);
            return (
              <button key={c.name} onClick={() => toggleCountySelect(c.name)}
                className={`px-1.5 py-0.5 rounded text-[9px] transition-all border ${
                  isSelected
                    ? 'bg-gw-blue/20 border-gw-blue/40 text-gw-highlight'
                    : 'border-gw-border/20 text-gw-muted hover:text-gw-text hover:border-gw-border/40'
                }`}>
                {c.name}
                {isSelected && <Check size={8} className="inline ml-0.5" />}
              </button>
            );
          })}
        </div>
      </div>
      {radarCompareData.length > 0 ? (
        <ResponsiveContainer width="100%" height={320}>
          <RadarChart data={radarCompareData}>
            <PolarGrid stroke="#1e293b" />
            <PolarAngleAxis dataKey="dimension" tick={{ fill: '#94a3b8', fontSize: 10 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 8 }} />
            {Array.from(selectedCounties).map((name: string, i) => (
              <Radar key={name} name={name} dataKey={name}
                stroke={CHART_COLORS[i % CHART_COLORS.length]}
                fill={CHART_COLORS[i % CHART_COLORS.length]}
                fillOpacity={0.15} strokeWidth={2} />
            ))}
            <Legend wrapperStyle={{ fontSize: 10 }} />
            <Tooltip content={<ChartTooltip title="多维对比" />} />
          </RadarChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex items-center justify-center h-40 text-gw-muted/50 text-xs">
          {selectedCounties.size < 2 ? '请至少选择2个县区' : selectedCounties.size > 6 ? '最多选择6个县区' : '加载中...'}
        </div>
      )}
    </TechCard>
    </>
  );
}
