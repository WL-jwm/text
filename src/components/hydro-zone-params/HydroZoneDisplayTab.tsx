import { aquiferGroups } from '../../data/hydroParams';
import { CollapsiblePanel } from '../UI';
import { FilterableTechTable } from '../FilterableTechTable';
import { PermeabilityPanel } from './hydroZoneDisplayParts/PermeabilityPanel';
import { YieldInfiltrationPanel } from './hydroZoneDisplayParts/YieldInfiltrationPanel';
import { ExtraParamsPanels } from './hydroZoneDisplayParts/ExtraParamsPanels';
import { ParamQuickRefCard } from './hydroZoneDisplayParts/ParamQuickRefCard';
import type {
  AquiferGroup, PermBarItem, MuBarItem, InfiltrationBarItem, DispersivityScatterItem,
} from '../../types/hydroParams';

interface Props {
  lithFilter: string;
  setLithFilter: (v: string) => void;
  permFilter: string;
  setPermFilter: (v: string) => void;
  allLith: string[];
  allPerm: string[];
  filteredPerm: { lithology: string; Kh: string; Kv: string; ratio: string; source: string }[];
  filteredLith: { category: string; lithology: string; mu: string; K: string; ne: string; source: string }[];
  permBarData: PermBarItem[];
  muBarData: MuBarItem[];
  infiltrationBarData: InfiltrationBarItem[];
  dispersivityScatter: DispersivityScatterItem[];
}

export function HydroZoneDisplayTab({
  lithFilter, setLithFilter, permFilter, setPermFilter,
  allLith, allPerm, filteredPerm, filteredLith,
  permBarData, muBarData, infiltrationBarData, dispersivityScatter,
}: Props) {
  return (
    <div className="space-y-4 md:space-y-6">
      {/* ── 含水层组参数 ── */}
      <CollapsiblePanel title="含水层组参数" defaultOpen>
        <FilterableTechTable
          filterPlaceholder="搜索含水层组..."
          headers={['含水层组', '时代', '性质', '深度(m)', '岩性', 'K(m/d)', 'T(m2/d)', 'mu', '矿化度']}
          rows={aquiferGroups.map((d: AquiferGroup) => [d.group, d.era, d.property, d.depth, d.lithology, d.K, d.T, d.mu, d.salinity])}
          pageSize={10}
        />
      </CollapsiblePanel>

      {/* ── 渗透系数 ── */}
      <PermeabilityPanel
        allPerm={allPerm} permFilter={permFilter} setPermFilter={setPermFilter}
        filteredPerm={filteredPerm} permBarData={permBarData}
      />

      {/* ── 给水度 + 降水入渗系数 ── */}
      <YieldInfiltrationPanel
        allLith={allLith} lithFilter={lithFilter} setLithFilter={setLithFilter}
        filteredLith={filteredLith} muBarData={muBarData} infiltrationBarData={infiltrationBarData}
      />

      {/* ── 释水系数 / 弥散度 / 岩溶 / 裂隙 ── */}
      <ExtraParamsPanels dispersivityScatter={dispersivityScatter} />

      <ParamQuickRefCard />
    </div>
  );
}
