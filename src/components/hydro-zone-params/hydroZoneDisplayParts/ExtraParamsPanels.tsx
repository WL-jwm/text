/**
 * 拆分自 HydroZoneDisplayTab.tsx — 释水系数 / 弥散度 / 岩溶水 / 裂隙水参数面板
 */

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';
import { CollapsiblePanel, ChartTooltip, CHART_COLORS } from '../../UI';
import { FilterableTechTable } from '../../FilterableTechTable';
import { storageCoeff, dispersivity, karstParams, fractureParams } from '../../../data/hydroParams';
import type { StorageCoeff, KarstParam, FractureParam, DispersivityScatterItem } from '../../../types/hydroParams';

interface ExtraParamsPanelsProps {
  dispersivityScatter: DispersivityScatterItem[];
}

export function ExtraParamsPanels({ dispersivityScatter }: ExtraParamsPanelsProps) {
  return (
    <>
    {/* ── 释水系数 + 弥散度 ── */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <CollapsiblePanel title="承压含水层释水系数">
        <FilterableTechTable
          filterPlaceholder="搜索释水系数..."
          headers={['时代', '岩性', '弹性释水系数ue', '备注']}
          rows={storageCoeff.map((d: StorageCoeff) => [d.era, d.lithology, d.mu_e, d.note])}
        />
      </CollapsiblePanel>
      <CollapsiblePanel title="弥散度经验值">
        {dispersivityScatter.length > 0 && (
          <div className="mb-3">
            <ResponsiveContainer width="100%" height={180}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--gw-border, #1a2d4d)" />
                <XAxis dataKey="aL" name="aL(m)" tick={{ fill: 'var(--gw-muted, #64748b)', fontSize: 9 }} />
                <YAxis dataKey="aT" name="aT(m)" tick={{ fill: 'var(--gw-muted, #64748b)', fontSize: 9 }} />
                <ChartTooltip unit="m" />
                <Scatter data={dispersivityScatter} name="弥散度">
                  {dispersivityScatter.map((_: DispersivityScatterItem, i: number) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        )}
        <FilterableTechTable
          filterPlaceholder="搜索弥散度..."
          headers={['介质', '纵向弥散度aL(m)', '横向弥散度aT(m)', '备注']}
          rows={dispersivity.map((d: { medium: string; aL: string; aT: string; note: string }) => [d.medium, d.aL, d.aT, d.note])}
        />
      </CollapsiblePanel>
    </div>

    {/* ── 岩溶 + 裂隙 ── */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <CollapsiblePanel title="岩溶水参数">
        <FilterableTechTable
          filterPlaceholder="搜索岩溶参数..."
          headers={['类型', 'K(m/d)', 'T(m2/d)', 'mu', '分布', '备注']}
          rows={karstParams.map((d: KarstParam) => [d.type, d.K, d.T, d.mu, d.area, d.note])}
        />
      </CollapsiblePanel>
      <CollapsiblePanel title="裂隙水参数">
        <FilterableTechTable
          filterPlaceholder="搜索裂隙参数..."
          headers={['类型', '岩性', 'K(m/d)', '泉流量(L/s)', '径流模数']}
          rows={fractureParams.map((d: FractureParam) => [d.type, d.lithology, d.K, d.springFlow, d.modulus])}
        />
      </CollapsiblePanel>
    </div>
    </>
  );
}
