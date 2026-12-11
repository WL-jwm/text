/**
 * 拆分自 HydroZoneDisplayTab.tsx — 渗透系数 Kh/Kv 面板（对比图 / Kh-Kv 双柱 / 过滤表 / 导出）
 */

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from 'recharts';
import { Gauge, Layers } from 'lucide-react';
import { TechCard, ExportButton, CollapsiblePanel, TagFilter, ChartTooltip } from '../../UI';
import { FilterableTechTable } from '../../FilterableTechTable';
import { ChartExport } from '../../ChartExport';
import { exportDataCSV } from '../../../utils/exportUtils';
import { useToast } from '../../Toast';
import type { PermBarItem } from '../../../types/hydroParams';

interface PermeabilityPanelProps {
  allPerm: string[];
  permFilter: string;
  setPermFilter: (v: string) => void;
  filteredPerm: { lithology: string; Kh: string; Kv: string; ratio: string; source: string }[];
  permBarData: PermBarItem[];
}

export function PermeabilityPanel({ allPerm, permFilter, setPermFilter, filteredPerm, permBarData }: PermeabilityPanelProps) {
  const { success } = useToast();

  return (
    <>
    {/* ── 渗透系数 ── */}
    <CollapsiblePanel title="渗透系数Kh/Kv" defaultOpen>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <TechCard title="渗透系数Kh对比" icon={Gauge}>
          <div className="mb-2 flex justify-end">
            <ChartExport data={permBarData} filename="渗透系数Kh对比" sheetName="渗透系数" formats={['xlsx','csv','json']} label="导出数据" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={permBarData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--gw-border, #1a2d4d)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--gw-muted, #64748b)', fontSize: 9 }} />
              <YAxis tick={{ fill: 'var(--gw-muted, #64748b)', fontSize: 9 }} />
              <ChartTooltip unit="m/d" />
              <Bar dataKey="Kh" fill="var(--gw-cyan, #06b6d4)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </TechCard>

        <TechCard title="Kh/Kv对比" icon={Layers}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={permBarData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--gw-border, #1a2d4d)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--gw-muted, #64748b)', fontSize: 9 }} />
              <YAxis tick={{ fill: 'var(--gw-muted, #64748b)', fontSize: 9 }} />
              <ChartTooltip unit="m/d" />
              <Bar dataKey="Kh" fill="var(--gw-cyan, #06b6d4)" name="Kh" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Kv" fill="var(--gw-blue, #3b82f6)" name="Kv" radius={[4, 4, 0, 0]} />
              <Legend wrapperStyle={{ fontSize: 9, color: 'var(--gw-muted, #64748b)' }} />
            </BarChart>
          </ResponsiveContainer>
        </TechCard>
      </div>

      <div className="mb-3 flex flex-wrap gap-2 items-center">
        <TagFilter tags={['全部', ...allPerm]} activeTag={permFilter} onTagChange={setPermFilter} />
        <div className="flex-1" />
        <ExportButton onClick={() => { exportDataCSV(filteredPerm as Record<string, unknown>[], 'permeability'); success('数据已导出'); }} label="导出" />
      </div>
      <FilterableTechTable
        filterPlaceholder="搜索渗透系数..."
        headers={['岩性', 'Kh(m/d)', 'Kv(m/d)', 'Kh/Kv', '来源']}
        rows={filteredPerm.map((d: { lithology: string; Kh: string; Kv: string; ratio: string; source: string }) => [d.lithology, d.Kh, d.Kv, d.ratio, d.source])}
        pageSize={10}
      />
    </CollapsiblePanel>
    </>
  );
}
