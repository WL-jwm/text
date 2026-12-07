import { CrossLinkPanel } from '../CrossLink';
import type {
  CountyAnalysisData, IrrigationEfficiencyItem, SelectableCountyItem, GwDepRankItem,
} from '../../types/county';
import { CountyKpiCards } from './countyAnalysisParts/CountyKpiCards';
import { RankComparePanels } from './countyAnalysisParts/RankComparePanels';
import { RadarCompareCard } from './countyAnalysisParts/RadarCompareCard';
import { IrrigationScatterPanels } from './countyAnalysisParts/IrrigationScatterPanels';

interface CountyAnalysisTabProps {
  gwDepRank: GwDepRankItem[];
  countyAnalysisData: CountyAnalysisData;
  irrigationEfficiency: IrrigationEfficiencyItem[];
  radarCompareData: Record<string, unknown>[];
  selectableCounties: SelectableCountyItem[];
  selectedCounties: Set<string>;
  toggleCountySelect: (name: string) => void;
  exportCountyData: () => void;
  activeKey: string | null;
  setActiveKey: (key: string | null) => void;
  highlight: (key: string | null) => void;
}

export function CountyAnalysisTab({  countyAnalysisData, irrigationEfficiency, radarCompareData, selectableCounties, selectedCounties, toggleCountySelect, exportCountyData, activeKey, setActiveKey}: CountyAnalysisTabProps) {
  return (
    <>
      <div className="space-y-4">
        <CountyKpiCards
          countyAnalysisData={countyAnalysisData} exportCountyData={exportCountyData} setActiveKey={setActiveKey}
        />

        <RankComparePanels
          countyAnalysisData={countyAnalysisData} activeKey={activeKey} setActiveKey={setActiveKey}
        />

        <RadarCompareCard
          selectableCounties={selectableCounties} selectedCounties={selectedCounties}
          toggleCountySelect={toggleCountySelect} radarCompareData={radarCompareData}
        />

        <IrrigationScatterPanels countyAnalysisData={countyAnalysisData} irrigationEfficiency={irrigationEfficiency} />

        <CrossLinkPanel currentPath="/data-insight" />
      </div>
    </>
  );
}
