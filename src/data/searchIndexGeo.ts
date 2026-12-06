/**
 * 地质与水体检索索引（聚合出口）
 * 条目按类别拆分至 searchIndexGeoParts/
 */
export type { SearchResult } from './searchIndexGeoTypes';
export { searchIndexGeoGeology } from './searchIndexGeoParts/searchIndexGeoGeology';
export { searchIndexGeoWater } from './searchIndexGeoParts/searchIndexGeoWater';
export { searchIndexGeoNav } from './searchIndexGeoParts/searchIndexGeoNav';

import { searchIndexGeoGeology } from './searchIndexGeoParts/searchIndexGeoGeology';
import { searchIndexGeoWater } from './searchIndexGeoParts/searchIndexGeoWater';
import { searchIndexGeoNav } from './searchIndexGeoParts/searchIndexGeoNav';
import type { SearchResult } from './searchIndexGeoTypes';

/** 全量地质与水体检索索引 */
export const searchIndexGeo: SearchResult[] = [
  ...searchIndexGeoGeology,
  ...searchIndexGeoWater,
  ...searchIndexGeoNav,
];
