/**
 * Overview 页面数据层 hook
 * 集中管理总览页全部派生数据：统计指标、动画数值、各图表 useMemo 数据、导出数据
 */

import { useMemo } from 'react';
import { overExploitControl2024 } from '../data/resources';
import { salineSoilDistribution } from '../data/salineSoil';
import { mineWaterUtilization } from '../data/mineHydrogeology';
import { useCountUp } from './OverviewHelpers';
import {
  buildCityWaterLevelData, buildPrecipWaterLevelScatter, buildCityRadarData, buildSupplyStructure,
} from './overviewDataParts/overviewChartData';
import {
  buildCountyDataStats, buildOverviewSummaryData, buildCityWaterLevelExportData,
  buildSystemZoneExportData, buildHistoricalCompData, buildOverExploitCityData,
} from './overviewDataParts/overviewExportData';

export function useOverviewData() {
  // 统计

  const totalMineDrainage = mineWaterUtilization.reduce((s, m) => s + parseFloat(m.annualDrainage), 0);

  const avgMineUtilization = Math.round(mineWaterUtilization.reduce((s, m) => s + parseFloat(m.utilizationRate), 0) / mineWaterUtilization.length);

  const salineSoilTotal = salineSoilDistribution.reduce((s, d) => s + d.totalSalineAlkali, 0);

  // 动画数值

  const animResource = useCountUp(247.92, 1400, 2);

  const animSupply = useCountUp(73.18, 1400, 2);

  const animCompliance = useCountUp(100, 1000, 0);

  const animOverExploitReduction = useCountUp(99, 1200, 0);

  const animShallowRise = useCountUp(0.70, 1000, 2);

  const animDeepRise = useCountUp(1.91, 1000, 2);

  const animStorageChange = useCountUp(33.33, 1200, 2);

  const animRivers = useCountUp(90, 1000, 0);

  const animEcoVolume = useCountUp(52, 1000, 0);

  const animSpringCount = useCountUp(3, 800, 0);

  // 各市水位回升数据

  const cityWaterLevelData = useMemo(() => buildCityWaterLevelData(), []);

  // D-14: 降水-水位回升散点图数据

  const precipWaterLevelScatter = useMemo(() => buildPrecipWaterLevelScatter(), []);

  // D-15: 各市多维水资源雷达图数据

  const cityRadarData = useMemo(() => buildCityRadarData(), []);

  // 供水结构饼图

  const supplyStructure = useMemo(() => buildSupplyStructure(), []);

  // 泉域恢复数据

  const oe = overExploitControl2024;

  const springData = (oe.springRecovery || []).filter((s): s is { name: string; detail: string } => s != null).map((s) => ({
    name: s.name,
    status: 'active',
    detail: s.detail,
  }));

  // 含水层组雷达图数据

  // 矿坑水利用饼图

  // 咸水面积分布

  // ── 县级水资源公报数据统计 ──

  const countyDataStats = useMemo(() => buildCountyDataStats(), []);

  // 模块快速入口（扩展到16个，覆盖全部模块）

  // 数据库统计（动态计算）

  // ── 导出数据集 ──

  const overviewSummaryData = useMemo(() => buildOverviewSummaryData({ totalMineDrainage, avgMineUtilization, salineSoilTotal }), []);

  const cityWaterLevelExportData = useMemo(() => buildCityWaterLevelExportData(), []);

  const systemZoneExportData = useMemo(() => buildSystemZoneExportData(), []);

  // ── 历史对比面板计算数据 ──

  const historicalCompData = buildHistoricalCompData();

  // 超采治理里程碑数据

  const overExploitCityData = buildOverExploitCityData();

  return {
    totalMineDrainage,
    avgMineUtilization,
    salineSoilTotal,
    animResource,
    animSupply,
    animCompliance,
    animOverExploitReduction,
    animShallowRise,
    animDeepRise,
    animStorageChange,
    animRivers,
    animEcoVolume,
    animSpringCount,
    cityWaterLevelData,
    precipWaterLevelScatter,
    cityRadarData,
    supplyStructure,
    springData,
    countyDataStats,
    overviewSummaryData,
    cityWaterLevelExportData,
    systemZoneExportData,
    historicalCompData,
    overExploitCityData,
  };
}
