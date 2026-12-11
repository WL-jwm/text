/**
 * 拆分自 useOverviewData.ts — 县级公报统计 / 导出数据集 / 历史对比与超采治理数据
 */

import {
  historicalComparison,
  cityWaterSupply2024,
  cityGroundwaterDynamic2024,
  cityBulletin2024,
} from '../../data/resources';
import { shallowTotal2024 } from '../../data/environment';
import { systemZones } from '../../data/systemZoning';
import { cityOverExploitDetail } from '../../data/exploitation';
import type { CountyDataItem } from '../../types/county';

export interface OverviewSummaryInputs {
  totalMineDrainage: number;
  avgMineUtilization: number;
  salineSoilTotal: number;
}

/** ── 县级水资源公报数据统计 ── */
export function buildCountyDataStats() {
  const cities = cityBulletin2024.filter(c => c.counties && c.counties.length > 0);
  const withData = cities.filter(c => (c.counties as CountyDataItem[]).some((ct: CountyDataItem) => ct.precip != null));
  const totalCounties = cities.reduce((s: number, c) => s + (c.counties?.length ?? 0), 0);
  const dataCounties = withData.reduce((s: number, c) => s + ((c.counties as CountyDataItem[]).filter((ct: CountyDataItem) => ct.precip != null).length ?? 0), 0);
  // 降水排名
  const allPrecip: { name: string; city: string; precip: number }[] = [];
  cities.forEach((c) => {
    (c.counties as CountyDataItem[]).forEach((ct: CountyDataItem) => {
      if (ct.precip != null) {
        allPrecip.push({ name: ct.name, city: c.city.replace('市', ''), precip: ct.precip });
      }
    });
  });
  allPrecip.sort((a, b) => b.precip - a.precip);
  return {
    cities: cities.length, withData: withData.length, totalCounties, dataCounties,
    skelCounties: totalCounties - dataCounties,
    topPrecip: allPrecip.slice(0, 5), bottomPrecip: allPrecip.slice(-5).reverse(),
    avgPrecip: allPrecip.length > 0 ? Math.round(allPrecip.reduce((s, c) => s + c.precip, 0) / allPrecip.length) : 0,
  };
}

/** 总览指标汇总表 */
export function buildOverviewSummaryData({ totalMineDrainage, avgMineUtilization, salineSoilTotal }: OverviewSummaryInputs) {
  return [
    { 指标: '水资源总量(亿m³)', 数值: '247.92', 年份: '2024', 备注: '包含地下水+地表水' },
    { 指标: '地下水供水量(亿m³)', 数值: '73.18', 年份: '2024', 备注: '占总供水量' },
    { 指标: '饮水源达标率(%)', 数值: '100', 年份: '2024', 备注: '27个水源地全部达标' },
    { 指标: '严重超采区缩减(%)', 数值: '99', 年份: '2024', 备注: '历史突破' },
    { 指标: '浅层水位回升(m)', 数值: '0.70', 年份: '2024', 备注: '同比回升' },
    { 指标: '深层水位回升(m)', 数值: '1.91', 年份: '2024', 备注: '同比回升' },
    { 指标: '蓄水变量(亿m³)', 数值: '+33.33', 年份: '2024', 备注: '地下水储存量增加' },
    { 指标: '浅层漏斗面积(km²)', 数值: String(shallowTotal2024.totalArea), 年份: '2024', 备注: '较上年减少734km²' },
    { 指标: '深层漏斗面积(km²)', 数值: '0', 年份: '2024', 备注: '3个深层漏斗全部消散' },
    { 指标: '矿坑排水利用(亿m³/a)', 数值: totalMineDrainage.toFixed(2), 年份: '近期', 备注: `平均利用率${avgMineUtilization}%` },
    { 指标: '开采许可证(个)', 数值: '72334', 年份: '2024', 备注: '全省有效许可' },
    { 指标: '盐碱土面积(万亩)', 数值: salineSoilTotal.toFixed(1), 年份: '调查数据', 备注: '含轻度+中度+重度' },
  ];
}

/** 各市水位变化导出数据 */
export function buildCityWaterLevelExportData() {
  return cityGroundwaterDynamic2024.map(c => {
    const ws = cityWaterSupply2024.find(w => c.city.startsWith(w.city.slice(0, 2)));
    return {
      城市: c.city,
      浅层水位变化: c.shallowChange,
      深层水位变化: c.deepChange,
      供水总量: ws?.totalSupply || '-',
      地下水供水量: ws?.gwSupply || '-',
    };
  });
}

/** 分区导出数据 */
export function buildSystemZoneExportData() {
  return systemZones.map(z => ({
    分区名称: z.name,
    面积: z.area,
    补给量: z.recharge,
    排泄量: z.discharge,
    水质: z.waterQuality,
  }));
}

/** 历史对比面板计算数据 */
export function buildHistoricalCompData() {
  return [
    { name: '地下水资源量', period1980s: historicalComparison.period1980s.totalResource, year2024: historicalComparison.year2024.totalResource, unit: '亿m3', change: (historicalComparison.year2024.totalResource - historicalComparison.period1980s.totalResource).toFixed(1) },
    { name: '开采量(2014)', value2014: 155.3, value2024: 94.5, unit: '亿m3', change: (94.5 - 155.3).toFixed(1) },
    { name: '浅层漏斗面积', value2014: 8700, value2024: 3200, unit: 'km2', change: (3200 - 8700) },
    { name: '浅层漏斗数量', value2014: 15, value2024: 7, unit: '个', change: 7 - 15 },
  ];
}

/** 超采治理里程碑数据 */
export function buildOverExploitCityData() {
  return cityOverExploitDetail.map(c => ({
    name: c.city,
    超采面积: c.overexploitArea,
    治理面积: c.controlArea,
    压采量: c.reductionVolume,
    水位变化: c.waterLevelChange,
    状态: c.status,
  }));
}
