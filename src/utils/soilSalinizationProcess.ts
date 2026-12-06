/**
 * 拆分自 soilSalinizationAlgorithms.ts — 淋洗需水 / 改良年限 / 临界深度
 */
import type { SalinizationInput, LeachingResult, ReclamationResult, CriticalDepthResult } from './soilSalinizationTypes';
import { getTextureParam } from './soilSalinizationPresets';

/**
 * 淋洗需水量计算（FAO方法）
 * LR = EC_dw / (EC_e × 5)
 * 总灌水量 = ET / (1 - LR)
 * 淋洗需水量 = LR × 总灌水量
 */

export function calcLeaching(input: SalinizationInput): LeachingResult {
  const { ecE, irrigationEC: ecDw, cropThreshold: ecT } = input;

  // FAO 淋洗需水量比例
  const lr = ecDw > 0 && ecE > 0 ? ecDw / (ecE * 5) : 0;
  const lrClamped = Math.min(0.7, Math.max(0, lr));

  // 总灌水量系数（1/(1-LR)），假设净需水量为 600mm
  const netWater = 600; // mm/季
  const totalIrrigationFactor = lrClamped < 1 ? 1 / (1 - lrClamped) : 1;
  const totalIrrigation = netWater * totalIrrigationFactor; // mm
  const leachingVolume = Math.round(totalIrrigation * lrClamped * 10); // m³/ha (1mm = 10 m³/ha)

  // 排盐量估算: 排水中盐分 = 淋洗水量 × 排水EC × 0.64 (转换系数)
  const drainageEC = ecE * 5; // 排水EC ≈ 5 × EC_e (稳态)
  const saltRemoval = Math.round(leachingVolume * drainageEC * 0.064 * 10) / 10; // t/ha

  // 淋洗后预期 EC_e
  const projectedEC = ecT > 0 ? Math.max(0, ecT * 0.8) : ecE * 0.7;

  let suggestion: string;
  if (lrClamped < 0.1) {
    suggestion = '淋洗需水量低，常规灌溉即可维持盐分平衡。';
  } else if (lrClamped < 0.2) {
    suggestion = `淋洗需水量适中(LR=${(lrClamped * 100).toFixed(0)}%)，需在灌溉计划中增加${leachingVolume}m³/ha淋洗水量。`;
  } else if (lrClamped < 0.4) {
    suggestion = `淋洗需水量较高(LR=${(lrClamped * 100).toFixed(0)}%)，需配合排水系统，增加${leachingVolume}m³/ha淋洗水量。`;
  } else {
    suggestion = `淋洗需水量极高(LR=${(lrClamped * 100).toFixed(0)}%)，必须建设完善的排水系统，考虑种植耐盐作物过渡改良。`;
  }

  return {
    lr: Math.round(lrClamped * 1000) / 1000,
    totalIrrigationFactor: Math.round(totalIrrigationFactor * 100) / 100,
    leachingVolume,
    saltRemoval,
    projectedEC: Math.round(projectedEC * 100) / 100,
    suggestion,
  };
}

/**
 * 改良效果预测
 */

export function calcReclamation(input: SalinizationInput): ReclamationResult {
  const initialSalt = input.totalSalt;
  const targetSalt = 1.5; // 改良目标：降至轻度以下

  // 年脱盐率取决于质地和排水条件
  const texParam = getTextureParam(input.soilTexture);
  const baseRate = 0.15; // 基础年脱盐率15%
  const textureFactor = 1.5 / (texParam.capillaryRise); // 质地修正
  const gwFactor = input.gwDepth < 2 ? 0.5 : input.gwDepth < 3 ? 0.8 : 1.0; // 地下水埋深修正

  const annualRate = Math.min(0.5, baseRate * textureFactor * gwFactor);
  const annualDesalinationRate = Math.round(annualRate * 1000) / 10;

  // 改良年限计算（指数衰减模型）
  // S(t) = S0 × (1-r)^t → t = ln(target/S0) / ln(1-r)
  const ratio = targetSalt / initialSalt;
  let years: number;
  if (ratio >= 1) {
    years = 0;
  } else if (annualRate <= 0 || annualRate >= 1) {
    years = 99;
  } else {
    years = Math.ceil(Math.log(ratio) / Math.log(1 - annualRate));
  }
  years = Math.max(1, Math.min(20, years));

  // 年排盐量（假设耕作层0-40cm，容重1.4 g/cm³）
  const soilWeight = 0.4 * 10000 * 1.4; // t/ha (0.4m × 10000m² × 1.4t/m³)
  const annualSaltRemoval = Math.round(soilWeight * initialSalt * annualRate * 10) / 10; // t/ha
  const totalSaltRemoval = Math.round(soilWeight * (initialSalt - targetSalt) * 10) / 10;

  let difficulty: string;
  if (years <= 2) difficulty = '容易';
  else if (years <= 5) difficulty = '中等';
  else if (years <= 10) difficulty = '困难';
  else difficulty = '极困难';

  const suggestion = `预计${years}年可将全盐量从${initialSalt.toFixed(1)}g/kg降至${targetSalt.toFixed(1)}g/kg。`
    + ` 年均脱盐率${annualDesalinationRate}%，年排盐量${annualSaltRemoval}t/ha。`
    + (difficulty === '极困难' ? ' 建议采取工程+生物+化学综合改良措施。' : '');

  return {
    initialSalt,
    targetSalt,
    annualDesalinationRate,
    reclamationYears: years,
    annualSaltRemoval,
    totalSaltRemoval,
    difficulty,
    suggestion,
  };
}

/**
 * 地下水临界深度判断
 */

export function calcCriticalDepth(input: SalinizationInput): CriticalDepthResult {
  const texParam = getTextureParam(input.soilTexture);

  // 临界深度 = 毛细水强烈上升高度 + 安全超高
  const capillaryRise = texParam.capillaryRise;
  const criticalDepth = Math.round((capillaryRise + texParam.criticalExtra) * 100) / 100;
  const safeDepth = Math.round((criticalDepth + 0.5) * 100) / 100;

  const isSafe = input.gwDepth >= safeDepth;
  const inCritical = input.gwDepth >= criticalDepth && input.gwDepth < safeDepth;

  let riskLevel: string;
  let suggestion: string;

  if (isSafe) {
    riskLevel = '安全';
    suggestion = `地下水埋深${input.gwDepth}m ≥ 安全深度${safeDepth}m，盐渍化风险低。`;
  } else if (inCritical) {
    riskLevel = '临界';
    suggestion = `地下水埋深${input.gwDepth}m 处于临界区间[${criticalDepth}, ${safeDepth})m，需控制水位防止返盐。`;
  } else {
    riskLevel = '危险';
    suggestion = `地下水埋深${input.gwDepth}m < 临界深度${criticalDepth}m，毛细水可到达地表，盐渍化风险高，需排水降低水位。`;
  }

  return {
    gwDepth: input.gwDepth,
    criticalDepth,
    safeDepth,
    capillaryRise,
    isSafe,
    riskLevel,
    suggestion,
  };
}

