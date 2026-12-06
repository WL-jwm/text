/**
 * 拆分自 MapSidebar.tsx — 标注搜索卡片
 */
import { Search } from 'lucide-react';
import { TechCard } from '../../components/UI';
import { CATEGORY_COLORS } from '../mapConstants';
import type { MapMarker } from '../../data/mapData';

interface SearchCardProps {
  searchText: string;
  onSearchTextChange: (v: string) => void;
  filteredMarkers: MapMarker[];
  onFlyToMarker: (m: MapMarker) => void;
}

export function SearchCard({ searchText, onSearchTextChange, filteredMarkers, onFlyToMarker }: SearchCardProps) {
  return (
  <TechCard title="标注搜索">
    <div className="relative">
      <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gw-muted" />
      <input
        type="text"
        value={searchText}
        onChange={e => onSearchTextChange(e.target.value)}
        placeholder="搜索泉域、地热田、水源地..."
        className="w-full pl-8 pr-3 py-2 rounded-lg text-xs bg-gw-bg border border-gw-border/40 text-gw-text placeholder-gw-muted focus:outline-none focus:border-gw-blue/50"
      />
    </div>
    {searchText.length > 0 && (
      <div className="mt-2 max-h-40 overflow-y-auto space-y-1 scrollbar-none">
        {filteredMarkers.slice(0, 15).map(m => (
          <button key={m.id} onClick={() => onFlyToMarker(m)}
            className="w-full text-left px-2 py-1.5 rounded text-xs hover:bg-gw-surface/50 transition-colors flex items-center gap-2">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: CATEGORY_COLORS[m.category] }} />
            <div className="truncate">
              <span className="text-gw-text">{m.name}</span>
              <span className="text-gw-muted ml-1">{m.type}</span>
            </div>
          </button>
        ))}
        {filteredMarkers.length === 0 && (
          <div className="text-[10px] text-gw-muted text-center py-2">未找到匹配结果</div>
        )}
      </div>
    )}
  </TechCard>
  );
}
