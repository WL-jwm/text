/**
 * B-22 饮用天然矿泉水水质评价计算引擎
 *
 * 功能：
 *  1. GB 8537-2018 界限指标评价（9项）
 *  2. 限量指标评价（17项污染物）
 *  3. 矿泉水类型判定（偏硅酸型/锶型/碳酸型/复合型等）
 *  4. 综合水质等级（合格/界限达标/不合格）
 *  5. 与GB/T 14848地下水标准对比
 *  6. 预设水源地数据（河北14个矿泉水产地）
 */

import type {
  MineralWaterInput,
  LimitIndicatorResult,
  ContaminantResult,
  MineralWaterResult,
} from './mineralWaterTypes';
import { LIMIT_INDICATOR_STANDARDS, CONTAMINANT_STANDARDS } from './mineralWaterStandards';
import { PRESET_SITES } from './mineralWaterPresetSites';

export type {
  MineralWaterInput,
  LimitIndicatorResult,
  ContaminantResult,
  MineralWaterResult,
} from './mineralWaterTypes';
export type {
  LimitIndicatorStandard,
  ContaminantStandard,
  GroundwaterStandard,
} from './mineralWaterStandards';
export {
  LIMIT_INDICATOR_STANDARDS,
  CONTAMINANT_STANDARDS,
  GROUNDWATER_STANDARDS,
} from './mineralWaterStandards';
export { PRESET_SITES } from './mineralWaterPresetSites';

// ═══════════════════════════════════════════════════════
// 核心计算函数
// ═══════════════════════════════════════════════════════

/**
 * 界限指标评价
 */
export function evalLimitIndicators(input: MineralWaterInput): LimitIndicatorResult[] {
  return LIMIT_INDICATOR_STANDARDS.map(std => {
    const value = input[std.key] as number;
    const passed = std.compareOp === '>=' ? value >= std.threshold : value <= std.threshold;
    const achievement = std.threshold > 0 ? Math.round((value / std.threshold) * 1000) / 10 : 0;
    return {
      name: std.name,
      value,
      unit: std.unit,
      threshold: std.threshold,
      passed,
      achievement,
      isLimit: true,
    };
  });
}

/**
 * 限量指标评价
 */
export function evalContaminants(input: MineralWaterInput): ContaminantResult[] {
  return CONTAMINANT_STANDARDS.map(std => {
    const value = input[std.key] as number;
    const passed = value <= std.limit;
    const excessRatio = std.limit > 0 ? Math.round((value / std.limit) * 100) / 100 : 0;
    return {
      name: std.name,
      value,
      unit: std.unit,
      limit: std.limit,
      passed,
      excessRatio,
    };
  });
}

/**
 * 矿泉水类型判定
 */
export function determineWaterType(input: MineralWaterInput): { type: string; note: string } {
  const indicators: string[] = [];
  if (input.sio2 >= 25) indicators.push('偏硅酸');
  if (input.strontium >= 0.20) indicators.push('锶');
  if (input.lithium >= 0.20) indicators.push('锂');
  if (input.selenium >= 0.01) indicators.push('硒');
  if (input.zinc >= 0.20) indicators.push('锌');
  if (input.freeCO2 >= 250) indicators.push('碳酸');

  let type: string;
  let note: string;

  if (indicators.length === 0) {
    type = '未达标型';
    note = '无界限指标达到GB 8537-2018要求，不属于饮用天然矿泉水';
  } else if (indicators.length === 1) {
    type = `${indicators[0]}型`;
    note = `单一界限指标达标（${indicators[0]}），属于${indicators[0]}型矿泉水`;
  } else {
    type = `${indicators.slice(0, -1).join('') + indicators[indicators.length - 1]}复合型`;
    note = `${indicators.length}项界限指标达标（${indicators.join('、')}），属于复合型矿泉水`;
  }

  // 温度修正
  if (input.temperature >= 37) {
    note += `。水温${input.temperature}°C≥37°C，属温热矿泉水`;
  } else if (input.temperature >= 25) {
    note += `。水温${input.temperature}°C≥25°C，属温水型矿泉水`;
  }

  return { type, note };
}

/**
 * 综合评价
 */
export function calcMineralWaterEvaluation(input: MineralWaterInput): MineralWaterResult {
  const limitIndicators = evalLimitIndicators(input);
  const contaminants = evalContaminants(input);
  const { type: waterType, note: typeNote } = determineWaterType(input);

  const passedLimitCount = limitIndicators.filter(r => r.passed).length;
  const passedContaminantCount = contaminants.filter(r => r.passed).length;
  const allContaminantsPassed = passedContaminantCount === contaminants.length;

  let grade: MineralWaterResult['grade'];
  let conclusion: string;

  if (!allContaminantsPassed) {
    grade = '不合格';
    const failed = contaminants.filter(r => !r.passed);
    conclusion = `限量指标${failed.map(f => f.name).join('、')}超标，水质不合格，不可作为饮用天然矿泉水。`;
  } else if (passedLimitCount === 0) {
    grade = '不合格';
    conclusion = `所有界限指标均未达标，不符合GB 8537-2018饮用天然矿泉水标准。`;
  } else if (passedLimitCount >= 2) {
    grade = '合格';
    conclusion = `${passedLimitCount}项界限指标达标，${passedContaminantCount}项限量指标全部合格。判定为${waterType}，水质优良。`;
  } else {
    grade = '界限达标';
    conclusion = `仅1项界限指标达标，限量指标全部合格。判定为${waterType}，基本符合矿泉水标准。`;
  }

  return {
    name: input.name,
    limitIndicators,
    contaminants,
    passedLimitCount,
    totalLimitCount: limitIndicators.length,
    passedContaminantCount,
    totalContaminantCount: contaminants.length,
    waterType,
    grade,
    typeNote,
    conclusion,
  };
}

/**
 * 批量计算预设水源地
 */
export function calcAllPresetSites(): MineralWaterResult[] {
  return PRESET_SITES.map(s => calcMineralWaterEvaluation(s));
}

/**
 * 汇总统计
 */
export function calcMineralWaterSummary() {
  const results = calcAllPresetSites();
  const qualified = results.filter(r => r.grade === '合格').length;
  const borderline = results.filter(r => r.grade === '界限达标').length;
  const unqualified = results.filter(r => r.grade === '不合格').length;
  const typeCounts: Record<string, number> = {};
  results.forEach(r => {
    const baseType = r.waterType.replace('复合型', '').replace('型', '');
    typeCounts[baseType] = (typeCounts[baseType] || 0) + 1;
  });
  const avgSiO2 = PRESET_SITES.reduce((s, p) => s + p.sio2, 0) / PRESET_SITES.length;
  const avgSr = PRESET_SITES.reduce((s, p) => s + p.strontium, 0) / PRESET_SITES.length;
  const maxSiO2 = Math.max(...PRESET_SITES.map(p => p.sio2));
  const maxSr = Math.max(...PRESET_SITES.map(p => p.strontium));

  return {
    siteCount: PRESET_SITES.length,
    qualified,
    borderline,
    unqualified,
    typeCounts,
    avgSiO2: Math.round(avgSiO2 * 10) / 10,
    avgSr: Math.round(avgSr * 100) / 100,
    maxSiO2,
    maxSr,
    results,
  };
}
