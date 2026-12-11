/**
 * 拆分自 useOverviewData.ts — 总览图表派生数据构建函数
 */

import {
  cityWaterSupply2024,
  cityGroundwaterDynamic2024,
  cityBulletin2024,
} from '../../data/resources';

/** 各市水位回升数据（按浅层回升幅度降序） */
export function buildCityWaterLevelData() {
  return cityGroundwaterDynamic2024
    .filter(c => c.city !== '全省' && c.shallowChange != null)
    .sort((a, b) => (b.shallowChange || 0) - (a.shallowChange || 0))
    .map(c => ({ ...c, shallowChange: Number(c.shallowChange) }));
}

/** D-14: 降水-水位回升散点图数据 */
export function buildPrecipWaterLevelScatter() {
  const gwDynamicMap = new Map(
    cityGroundwaterDynamic2024.filter(c => c.shallowChange != null).map(c => [c.city, c])
  );
  return cityBulletin2024
    .map(c => ({
      city: c.city.replace('市', ''),
      precipitation: c.precipitation,
      shallowChange: gwDynamicMap.get(c.city)?.shallowChange ?? null,
      totalSupply: c.totalSupply,
      gwSupply: c.groundSupply,
      gwRatio: c.totalSupply > 0 ? Math.round(c.groundSupply / c.totalSupply * 100) : 0,
    }))
    .filter(d => d.shallowChange != null && d.precipitation > 0)
    .map(d => ({
      name: d.city,
      precipitation: Math.round(d.precipitation),
      shallowChange: Number(d.shallowChange),
      gwRatio: d.gwRatio,
      totalSupply: d.totalSupply,
    }));
}

/** D-15: 各市多维水资源雷达图数据 */
export function buildCityRadarData() {
  const gwDynamicMap = new Map(
    cityGroundwaterDynamic2024.filter(c => c.shallowChange != null).map(c => [c.city, c])
  );
  const radarCities = ['石家庄', '邢台', '保定', '承德', '邯郸'];
  const dims = ['供水保障', '水质安全', '水位回升', '用水效率', '生态用水'];
  return dims.map(dim => {
    const entry: Record<string, unknown> = { dimension: dim };
    radarCities.forEach(city => {
      const bulletin = cityBulletin2024.find(c => c.city === city);
      const gwD = gwDynamicMap.get(city);
      if (!bulletin) return;
      let val = 0;
      if (dim === '供水保障') {
        val = Math.min(100, Math.round(bulletin.totalSupply / 35 * 100));
      } else if (dim === '水质安全') {
        val = 95;
      } else if (dim === '水位回升') {
        val = gwD ? Math.min(100, Math.round((gwD.shallowChange || 0) / 3 * 100)) : 60;
      } else if (dim === '用水效率') {
        val = (bulletin.gdpWaterUse ?? 0) > 0 ? Math.max(20, Math.round(100 - (bulletin.gdpWaterUse ?? 0) / 80 * 100)) : 50;
      } else if (dim === '生态用水') {
        val = bulletin.totalSupply > 0 ? Math.min(100, Math.round(bulletin.ecoUse / bulletin.totalSupply * 100 * 3)) : 0;
      }
      entry[city] = val;
    });
    return entry;
  });
}

/** 供水结构饼图 */
export function buildSupplyStructure() {
  const gw = cityWaterSupply2024.reduce((s, c) => s + c.gwSupply, 0);
  const total = cityWaterSupply2024.reduce((s, c) => s + c.totalSupply, 0);
  const surface = Math.round((total - gw) * 100) / 100;
  return [
    { name: '地下水', value: Math.round(gw * 100) / 100, color: '#3b82f6' },
    { name: '地表水+其他', value: surface, color: '#10b981' },
  ];
}
