// 地图侧边栏组件
// 提取自 MapView.tsx Phase 6b 拆分

import {
  type MapMarker,
} from '../data/mapData';
import { SearchCard } from './mapSidebarParts/SearchCard';
import { LayerControlCard } from './mapSidebarParts/LayerControlCard';
import { CityLocationCard } from './mapSidebarParts/CityLocationCard';
import { InfoCards } from './mapSidebarParts/InfoCards';

export interface MapSidebarProps {
  searchText: string;
  onSearchTextChange: (v: string) => void;
  filteredMarkers: MapMarker[];
  onFlyToMarker: (m: MapMarker) => void;
  activeLayers: Set<string>;
  visibleLayers: Set<string>;
  onToggleMarkerCategory: (cat: string) => void;
  showZones: boolean;
  onToggleZones: () => void;
  showCountyCoverage: boolean;
  onToggleCountyCoverage: () => void;
  showBoundary: boolean;
  onToggleBoundary: () => void;
  showCityBoundary: boolean;
  onToggleCityBoundary: () => void;
  showOverdraft: boolean;
  onToggleOverdraft: () => void;
  overdraftFilter: Set<string>;
  onToggleOverdraftType: (type: string) => void;
  activeCenter: { name: string; lat: number; lng: number; zoom: number };
  onSetActiveCenter: (c: { name: string; lat: number; lng: number; zoom: number }) => void;
  cityDetailPanel: string | null;
  onFlyToCity: (name: string) => void;
  cityGrades: Array<{ city: string; grade: number; groundResource: number }>;
  selectedMarker: MapMarker | null;
}

export function MapSidebar({
  searchText,
  onSearchTextChange,
  filteredMarkers,
  onFlyToMarker,
  activeLayers,
  visibleLayers,
  onToggleMarkerCategory,
  showZones,
  onToggleZones,
  showCountyCoverage,
  onToggleCountyCoverage,
  showBoundary,
  onToggleBoundary,
  showCityBoundary,
  onToggleCityBoundary,
  showOverdraft,
  onToggleOverdraft,
  overdraftFilter,
  onToggleOverdraftType,
  activeCenter,
  onSetActiveCenter,
  cityDetailPanel,
  onFlyToCity,
  cityGrades,
  selectedMarker,
}: MapSidebarProps) {
  return (
    <div className="space-y-3">
      {/* 搜索 */}
      {/* 搜索 */}
      <SearchCard
        searchText={searchText} onSearchTextChange={onSearchTextChange}
        filteredMarkers={filteredMarkers} onFlyToMarker={onFlyToMarker}
      />

      {/* ═══════ v4.3.0: 统一图层控制面板 ═══════ */}
      {/* ═══════ v4.3.0: 统一图层控制面板 ═══════ */}
      <LayerControlCard
        activeLayers={activeLayers} visibleLayers={visibleLayers} onToggleMarkerCategory={onToggleMarkerCategory}
        showZones={showZones} onToggleZones={onToggleZones} showCountyCoverage={showCountyCoverage} onToggleCountyCoverage={onToggleCountyCoverage}
        showBoundary={showBoundary} onToggleBoundary={onToggleBoundary} showCityBoundary={showCityBoundary} onToggleCityBoundary={onToggleCityBoundary}
        showOverdraft={showOverdraft} onToggleOverdraft={onToggleOverdraft} overdraftFilter={overdraftFilter} onToggleOverdraftType={onToggleOverdraftType}
      />

      {/* 城市定位 */}
      {/* 城市定位 / 快速定位 */}
      <CityLocationCard
        activeLayers={activeLayers} cityDetailPanel={cityDetailPanel} onFlyToCity={onFlyToCity}
        cityGrades={cityGrades} activeCenter={activeCenter} onSetActiveCenter={onSetActiveCenter}
      />

      {/* 选中城市水文概况摘要 */}
      {/* 选中城市水文概况 / 标注详情 */}
      <InfoCards activeCenter={activeCenter} selectedMarker={selectedMarker} />
    </div>
  );
}
