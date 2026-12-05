/**
 * 拆分自 EnhancedMap.tsx — 图层配置类型 / 默认图层 / 配色映射 / 城市详情与颜色工具
 */

import { waterLevelContour, waterQualityContour, geothermalContour } from '../../../data/contourData';
import { COLOR_SCHEMES } from '../../../utils/idwInterpolation';
import type { ColorStop } from '../../../utils/idwInterpolation';

export interface LayerConfig {
  key: string;
  label: string;
  visible: boolean;
  opacity: number;
}

export interface MapPointDetail {
  city: string;
  lng: number;
  lat: number;
  waterLevel: number;
  waterQuality: number;
  geothermal: number;
}

export const DEFAULT_LAYERS: LayerConfig[] = [
  { key: 'base', label: '基础地图', visible: true, opacity: 1 },
  { key: 'boundary', label: '省界', visible: true, opacity: 0.6 },
  { key: 'waterLevel', label: '水位等值线', visible: true, opacity: 0.7 },
  { key: 'waterQuality', label: '水质等值线', visible: false, opacity: 0.7 },
  { key: 'geothermal', label: '地温等值线', visible: false, opacity: 0.7 },
  { key: 'markers', label: '城市标注', visible: true, opacity: 1 },
];

export const COLOR_SCHEME_MAP: Record<string, keyof typeof COLOR_SCHEMES> = {
  waterLevel: 'waterLevel',
  waterQuality: 'waterQuality',
  geothermal: 'geothermal',
};

/** 获取城市详情（水位/水质/地温） */
export function getCityDetail(city: string): { waterLevel: number; waterQuality: number; geothermal: number } {
  const wl = waterLevelContour.points.find(p => p.city === city);
  const wq = waterQualityContour.points.find(p => p.city === city);
  const gt = geothermalContour.points.find(p => p.city === city);
  return {
    waterLevel: wl?.value ?? 0,
    waterQuality: wq?.value ?? 0,
    geothermal: gt?.value ?? 0,
  };
}

/** 将 ColorStop 数组转为 CSS 颜色字符串 */
export function colorToCss(c: ColorStop): string {
  return `rgb(${c.color[0]}, ${c.color[1]}, ${c.color[2]})`;
}
