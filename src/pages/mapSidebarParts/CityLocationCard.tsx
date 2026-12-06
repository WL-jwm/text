/**
 * 拆分自 MapSidebar.tsx — 城市定位与快速定位卡片
 */
import { MapPin } from 'lucide-react';
import { TechCard } from '../../components/UI';
import { cityCenters } from '../../data/mapData';
import { gradeColors } from '../../data/mapDataEnhanced';
import type { MapSidebarProps } from '../MapSidebar';

type CenterArg = MapSidebarProps['activeCenter'];

interface CityLocationCardProps {
  activeLayers: Set<string>;
  cityDetailPanel: string | null;
  onFlyToCity: (name: string) => void;
  cityGrades: MapSidebarProps['cityGrades'];
  activeCenter: CenterArg;
  onSetActiveCenter: (c: CenterArg) => void;
}

export function CityLocationCard({
  activeLayers, cityDetailPanel, onFlyToCity, cityGrades, activeCenter, onSetActiveCenter,
}: CityLocationCardProps) {
  return (
    <>
      <TechCard title="城市定位">
        <div className="space-y-0.5 max-h-48 overflow-y-auto scrollbar-none">
          {cityCenters.filter(c => c.name !== '全省').map(c => {
            const isSelected = cityDetailPanel === c.name;
            return (
              <button key={c.name} onClick={() => onFlyToCity(c.name)}
                className={'w-full text-left px-2.5 py-1.5 rounded text-xs transition-all flex items-center gap-2 ' +
                  (isSelected ? 'bg-gw-blue/20 text-gw-highlight' : 'text-gw-muted hover:text-gw-text hover:bg-gw-surface/50')
                }>
                <MapPin size={12} />
                {c.name}
                {activeLayers.has('resource') && (() => {
                  const g = cityGrades.find(gr => gr.city === c.name);
                  if (!g) return null;
                  return (
                    <span className="ml-auto text-[10px] font-mono" style={{ color: gradeColors[g.grade] }}>
                      {g.groundResource.toFixed(1)}
                    </span>
                  );
                })()}
              </button>
            );
          })}
        </div>
      </TechCard>
      {/* 快速定位 */}
      <TechCard title="快速定位">
        <div className="space-y-0.5 max-h-48 overflow-y-auto scrollbar-none">
          {cityCenters.map(c => (
            <button key={c.name} onClick={() => onSetActiveCenter(c)}
              className={'w-full text-left px-2.5 py-1.5 rounded text-xs transition-all flex items-center gap-2 ' +
                (activeCenter.name === c.name ? 'bg-gw-blue/20 text-gw-highlight' : 'text-gw-muted hover:text-gw-text hover:bg-gw-surface/50')
              }>
              <MapPin size={12} />
              {c.name}
            </button>
          ))}
        </div>
      </TechCard>
    </>
  );
}
