/**
 * 拆分自 MapSidebar.tsx — 选中城市水文概况与标注详情卡片
 */
import { TechCard } from '../../components/UI';
import { cityBulletin2024 } from '../../data/resources';
import { CATEGORY_COLORS } from '../mapConstants';
import type { MapMarker } from '../../data/mapData';
import type { CountyDataItem } from '../../types/county';
import type { MapSidebarProps } from '../MapSidebar';

interface InfoCardsProps {
  activeCenter: MapSidebarProps['activeCenter'];
  selectedMarker: MapMarker | null;
}

export function InfoCards({ activeCenter, selectedMarker }: InfoCardsProps) {
  return (
    <>
      {activeCenter && (() => {
        const bulletin = cityBulletin2024.find(function(b) { return b.city === activeCenter.name + '市' || b.city === activeCenter.name; });
        if (!bulletin) return null;
        const bulletinCounties = bulletin.counties as CountyDataItem[] | undefined;
        const hasCounties = !!bulletinCounties && bulletinCounties.length > 0;
        const dataCounties = hasCounties ? bulletinCounties!.filter(function(c: CountyDataItem) { return c.precip != null; }).length : 0;
        return (
          <TechCard title={bulletin.city + ' 水文概况'} badge="2024年公报">
            <div className="space-y-2 text-[10px]">
              <div className="grid grid-cols-2 gap-1.5">
                <div className="p-1.5 rounded bg-blue-500/5 border border-blue-500/10">
                  <p className="text-gw-muted">降水量</p>
                  <p className="font-mono text-blue-400 text-xs font-bold">{bulletin.precipTotal ?? '-'}</p>
                </div>
                <div className="p-1.5 rounded bg-emerald-500/5 border border-emerald-500/10">
                  <p className="text-gw-muted">水资源总量</p>
                  <p className="font-mono text-emerald-400 text-xs font-bold">{bulletin.totalWater?.toFixed(2) ?? '-'} <span className="text-gw-muted font-normal">亿m³</span></p>
                </div>
                <div className="p-1.5 rounded bg-cyan-500/5 border border-cyan-500/10">
                  <p className="text-gw-muted">总供水量</p>
                  <p className="font-mono text-cyan-400 text-xs font-bold">{bulletin.totalSupply?.toFixed(2) ?? '-'}</p>
                </div>
                <div className="p-1.5 rounded bg-purple-500/5 border border-purple-500/10">
                  <p className="text-gw-muted">地下水占比</p>
                  <p className="font-mono text-purple-400 text-xs font-bold">{bulletin.totalSupply > 0 ? (bulletin.groundSupply / bulletin.totalSupply * 100).toFixed(1) + '%' : '-'}</p>
                </div>
              </div>
              {hasCounties && (
                <div className="pt-1 border-t border-gw-border/20">
                  <div className="flex items-center justify-between">
                    <span className="text-gw-muted">县级数据覆盖</span>
                    <span className="text-gw-text">{dataCounties}/{bulletinCounties!.length}</span>
                  </div>
                  <div className="w-full h-1.5 mt-1 rounded-full bg-gw-bg/80 overflow-hidden">
                    <div className="h-full rounded-full" style={{
                      width: (bulletinCounties!.length > 0 ? Math.round(dataCounties / bulletinCounties!.length * 100) : 0) + '%',
                      backgroundColor: dataCounties === bulletinCounties!.length ? '#10b981' : dataCounties > 0 ? '#f59e0b' : '#6b7280'
                    }} />
                  </div>
                </div>
              )}
            </div>
          </TechCard>
        );
      })()}
      {/* 选中标注详情 */}
      {selectedMarker && (
        <TechCard title="标注详情" badge={selectedMarker.type}>
          <div className="space-y-2">
            <div>
              <h3 className="text-sm font-medium text-gw-text">{selectedMarker.name}</h3>
              <p className="text-[10px] text-gw-muted mt-0.5">{selectedMarker.description}</p>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-gw-muted">
              <span className="px-1.5 py-0.5 rounded" style={{
                backgroundColor: (CATEGORY_COLORS[selectedMarker.category] || '#3b82f6') + '20',
                color: CATEGORY_COLORS[selectedMarker.category] || '#3b82f6',
              }}>
                {selectedMarker.category}
              </span>
              <span>{selectedMarker.lat.toFixed(2)}°N, {selectedMarker.lng.toFixed(2)}°E</span>
            </div>
            {selectedMarker.detail && Object.keys(selectedMarker.detail).length > 0 && (
              <div className="space-y-1 pt-1 border-t border-gw-border/30">
                {Object.entries(selectedMarker.detail).map(function(entry) {
                  return (
                    <div key={entry[0]} className="flex justify-between text-[10px]">
                      <span className="text-gw-muted">{entry[0]}</span>
                      <span className="text-gw-text">{entry[1]}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </TechCard>
      )}
    </>
  );
}
