/**
 * 拆分自 HydroZoneDisplayTab.tsx — 给水度 mu 与降水入渗系数 alpha 面板
 */

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer, ComposedChart, Line } from 'recharts';
import { Gauge, Layers } from 'lucide-react';
import { TechCard, ExportButton, CollapsiblePanel, TagFilter, ChartTooltip } from '../../UI';
import { FilterableTechTable } from '../../FilterableTechTable';
import { ChartExport } from '../../ChartExport';
import { exportDataCSV } from '../../../utils/exportUtils';
import { useToast } from '../../Toast';
import { infiltrationCoeff } from '../../../data/hydroParams';
import type { MuBarItem, InfiltrationBarItem } from '../../../types/hydroParams';

interface YieldInfiltrationPanelProps {
  allLith: string[];
  lithFilter: string;
  setLithFilter: (v: string) => void;
  filteredLith: { category: string; lithology: string; mu: string; K: string; ne: string; source: string }[];
  muBarData: MuBarItem[];
  infiltrationBarData: InfiltrationBarItem[];
}

export function YieldInfiltrationPanel({ allLith, lithFilter, setLithFilter, filteredLith, muBarData, infiltrationBarData }: YieldInfiltrationPanelProps) {
  const { success } = useToast();

  return (
    <>
    {/* ── 给水度 ── */}
    <CollapsiblePanel title="给水度mu值">
      <div className="mb-4">
        <TechCard title="给水度mu与K关系" icon={Gauge}>
          <div className="mb-2 flex justify-end">
            <ChartExport data={muBarData} filename="给水度mu与K关系" sheetName="给水度" formats={['xlsx','csv','json']} label="导出数据" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <ComposedChart data={muBarData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--gw-border, #1a2d4d)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--gw-muted, #64748b)', fontSize: 9 }} />
              <YAxis yAxisId="left" tick={{ fill: 'var(--gw-muted, #64748b)', fontSize: 9 }} />
              <YAxis yAxisId="right" orientation="right" tick={{ fill: 'var(--gw-muted, #64748b)', fontSize: 9 }} />
              <ChartTooltip />
              <Bar yAxisId="left" dataKey="mu" fill="var(--gw-green, #10b981)" name="mu" radius={[4, 4, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="K" stroke="var(--gw-cyan, #06b6d4)" name="K(m/d)" strokeWidth={2} dot={{ r: 3 }} />
              <Legend wrapperStyle={{ fontSize: 9, color: 'var(--gw-muted, #64748b)' }} />
            </ComposedChart>
          </ResponsiveContainer>
        </TechCard>
      </div>

      <div className="mb-3 flex flex-wrap gap-2 items-center">
        <TagFilter tags={['全部', ...allLith]} activeTag={lithFilter} onTagChange={setLithFilter} />
        <div className="flex-1" />
        <ExportButton onClick={() => { exportDataCSV(filteredLith as Record<string, unknown>[], 'lithology-mu'); success('数据已导出'); }} label="导出" />
      </div>
      <FilterableTechTable
        filterPlaceholder="搜索给水度..."
        headers={['类别', '岩性', 'mu', 'K(m/d)', 'ne', '来源']}
        rows={filteredLith.map((d: { category: string; lithology: string; mu: string; K: string; ne: string; source: string }) => [d.category, d.lithology, d.mu, d.K, d.ne, d.source])}
        pageSize={10}
      />
    </CollapsiblePanel>

    {/* ── 降水入渗系数 ── */}
    <CollapsiblePanel title="降水入渗系数alpha">
      <div className="mb-4">
        <TechCard title="入渗系数对比" icon={Layers}>
          <div className="mb-2 flex justify-end">
            <ChartExport data={infiltrationBarData} filename="入渗系数对比" sheetName="入渗系数" formats={['xlsx','csv','json']} label="导出数据" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={infiltrationBarData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--gw-border, #1a2d4d)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--gw-muted, #64748b)', fontSize: 9 }} />
              <YAxis tick={{ fill: 'var(--gw-muted, #64748b)', fontSize: 9 }} unit="%" />
              <ChartTooltip unit="%" />
              <Bar dataKey="平原区" fill="var(--gw-blue, #3b82f6)" name="平原区" radius={[4, 4, 0, 0]} />
              <Bar dataKey="山区" fill="var(--gw-green, #10b981)" name="山区" radius={[4, 4, 0, 0]} />
              <Legend wrapperStyle={{ fontSize: 9, color: 'var(--gw-muted, #64748b)' }} />
            </BarChart>
          </ResponsiveContainer>
        </TechCard>
      </div>

      <FilterableTechTable
        filterPlaceholder="搜索入渗系数..."
        headers={['岩性', '平原区', '山间盆地', '山区', '最佳埋深(m)', '备注']}
        rows={infiltrationCoeff.map((d: { lithology: string; plain: string; basin: string; mountain: string; optDepth: string; note: string }) => [d.lithology, d.plain, d.basin, d.mountain, d.optDepth, d.note])}
        pageSize={10}
      />
    </CollapsiblePanel>
    </>
  );
}
