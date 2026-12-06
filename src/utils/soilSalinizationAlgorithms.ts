/**
 * 土壤盐渍化计算 — 核心算法
 *  盐分分级 / 盐分类型 / 淋洗需水 / 改良年限 / 临界深度 / 综合评价 / 预设区批量 / 汇总
 */

import type { SalinizationInput, SalinizationResult } from './soilSalinizationTypes';
import { PRESET_ZONES } from './soilSalinizationPresets';
import { evalSaltGrades, calcOverallGrade, evalSaltType } from './soilSalinizationGrades';
import { calcLeaching, calcReclamation, calcCriticalDepth } from './soilSalinizationProcess';

export {
  evalSaltGrades,
  calcOverallGrade,
  evalSaltType,
} from './soilSalinizationGrades';
export {
  calcLeaching,
  calcReclamation,
  calcCriticalDepth,
} from './soilSalinizationProcess';

/**
 * 综合评价
 */

export function calcSalinizationEvaluation(input: SalinizationInput): SalinizationResult {
  const saltGrades = evalSaltGrades(input);
  const overallGrade = calcOverallGrade(saltGrades);
  const saltType = evalSaltType(input);
  const leaching = calcLeaching(input);
  const reclamation = calcReclamation(input);
  const criticalDepth = calcCriticalDepth(input);

  const conclusion = `${input.name}综合评价：${overallGrade}，${saltType.primaryType}。`
    + ` 全盐量${input.totalSalt}g/kg，EC_e=${input.ecE}dS/m，pH=${input.ph}。`
    + ` 淋洗需水量比例LR=${(leaching.lr * 100).toFixed(0)}%，每公顷需淋洗${leaching.leachingVolume}m³。`
    + ` 改良难度${reclamation.difficulty}，预计${reclamation.reclamationYears}年。`
    + ` 地下水风险等级：${criticalDepth.riskLevel}。`;

  return {
    name: input.name,
    saltGrades,
    overallGrade,
    saltType,
    leaching,
    reclamation,
    criticalDepth,
    conclusion,
  };
}

/**
 * 批量计算预设分区
 */

export function calcAllPresetZones(): SalinizationResult[] {
  return PRESET_ZONES.map(z => calcSalinizationEvaluation(z));
}

/**
 * 汇总统计
 */

export function calcSalinizationSummary() {
  const results = calcAllPresetZones();
  const gradeCounts: Record<string, number> = {};
  results.forEach(r => {
    gradeCounts[r.overallGrade] = (gradeCounts[r.overallGrade] || 0) + 1;
  });

  const typeCounts: Record<string, number> = {};
  results.forEach(r => {
    typeCounts[r.saltType.primaryType] = (typeCounts[r.saltType.primaryType] || 0) + 1;
  });

  const avgSalt = PRESET_ZONES.reduce((s, z) => s + z.totalSalt, 0) / PRESET_ZONES.length;
  const avgEC = PRESET_ZONES.reduce((s, z) => s + z.ecE, 0) / PRESET_ZONES.length;
  const avgpH = PRESET_ZONES.reduce((s, z) => s + z.ph, 0) / PRESET_ZONES.length;
  const maxSalt = Math.max(...PRESET_ZONES.map(z => z.totalSalt));
  const avgLR = results.reduce((s, r) => s + r.leaching.lr, 0) / results.length;
  const avgYears = results.reduce((s, r) => s + r.reclamation.reclamationYears, 0) / results.length;

  return {
    zoneCount: PRESET_ZONES.length,
    gradeCounts,
    typeCounts,
    avgSalt: Math.round(avgSalt * 100) / 100,
    avgEC: Math.round(avgEC * 100) / 100,
    avgpH: Math.round(avgpH * 100) / 100,
    maxSalt,
    avgLR: Math.round(avgLR * 1000) / 1000,
    avgYears: Math.round(avgYears * 10) / 10,
    results,
  };
}
