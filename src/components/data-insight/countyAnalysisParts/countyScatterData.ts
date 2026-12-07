/**
 * 拆分自 CountyAnalysisTab.tsx — 县级散点图数据构建（城市配色 / 用水总量-地下水占比）
 */

import { cityBulletin2024 } from '../../../data/resources';

/** 各城市散点配色 */
export const CITY_SCATTER_COLORS: Record<string, string> = {
  '石家庄': '#06b6d4', '唐山': '#3b82f6', '秦皇岛': '#8b5cf6',
  '邯郸': '#ef4444', '邢台': '#f59e0b', '保定': '#10b981',
  '张家口': '#64748b', '承德': '#22c55e', '沧州': '#a855f7',
  '廊坊': '#eab308', '衡水': '#ec4899',
};

export interface CountyScatterPoint {
  name: string;
  totalUse: number;
  gwRatio: number;
  city: string;
  fill: string;
}

/** 从 2024 公报县级数据构建散点集（仅保留总用水量>0 的县区） */
export function buildCountyScatterData(): CountyScatterPoint[] {
  const allData: CountyScatterPoint[] = [];
  (cityBulletin2024 as Array<{ city: string; counties?: Array<{ name: string; totalUse?: number; gwUse?: number }> }>).forEach(b => {
    const shortCity = b.city.replace('市', '');
    (b.counties || []).forEach(c => {
      if ((c.totalUse ?? 0) > 0) {
        allData.push({
          name: c.name,
          totalUse: c.totalUse ?? 0,
          gwRatio: Math.round(((c.gwUse ?? 0) / (c.totalUse ?? 0)) * 100),
          city: shortCity,
          fill: CITY_SCATTER_COLORS[shortCity] || '#64748b',
        });
      }
    });
  });
  return allData;
}

/** 按城市分组，供逐城市渲染 Scatter 系列 */
export function groupScatterByCity(allData: CountyScatterPoint[]): Array<{ city: string; points: CountyScatterPoint[] }> {
  const cities = [...new Set(allData.map(d => d.city))];
  return cities.map(city => ({ city, points: allData.filter(d => d.city === city) }));
}
