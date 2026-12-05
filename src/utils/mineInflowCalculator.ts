/**
 * B-18 矿坑涌水量预测计算引擎
 *
 * 功能：
 *  1. 大井法 — 完整井/非完整井稳定流涌水量预测
 *  2. 疏干排水 — 非稳定流Theis修正法
 *  3. 影响半径估算 — Kusakin/Sichardt经验公式
 *  4. 矿坑涌水量分级预警
 *  5. 预设矿区数据（河北典型矿区6个）
 */

import type {
  MineInflowInput,
  MineInflowResult,
  DewateringInput,
  DewateringResult,
  RadiusInput,
  RadiusResult,
} from './mineInflowTypes';
import { PRESET_MINES } from './mineInflowPresets';

export type {
  MineInflowInput,
  MineInflowResult,
  DewateringInput,
  DewateringResult,
  RadiusInput,
  RadiusResult,
} from './mineInflowTypes';
export type { MinePreset, RadiusMethodRef, InflowGradeRef } from './mineInflowPresets';
export { PRESET_MINES, RADIUS_METHODS, INFLOW_GRADES } from './mineInflowPresets';

// ═══════════════════════════════════════════════════════
// 核心计算函数
// ═══════════════════════════════════════════════════════

/**
 * 计算影响半径
 */
export function calcInfluenceRadius(input: RadiusInput): RadiusResult {
  let R: number;
  let formula: string;
  let description: string;

  if (input.method === 'kusakin') {
    R = 2 * input.drawdown * Math.sqrt(input.K * input.drawdown);
    formula = 'R = 2s√(K·H)';
    description = '库萨金公式（H≈s简化）';
  } else if (input.method === 'sichardt') {
    R = 10 * input.drawdown * Math.sqrt(input.K);
    formula = 'R = 10s√K';
    description = '席哈尔公式';
  } else {
    R = input.equivalentRadius + 2 * input.drawdown * Math.sqrt(input.K * input.drawdown);
    formula = 'R = r0 + 2s√(K·H)';
    description = '修正库萨金公式（含矿坑半径）';
  }

  return {
    R: Math.round(R),
    formula,
    description,
  };
}

/**
 * 大井法矿坑涌水量计算
 *
 * 潜水完整井: Q = 1.366 K (2H - s) s / (lgR - lgr0)
 * 承压水完整井: Q = 2.73 K M s / (lgR - lgr0)
 * 承压转无压: Q = 1.366 K (2H·M - M² - h²) / (lgR - lgr0)
 *   其中 h = H - s
 */
export function calcMineInflow(input: MineInflowInput): MineInflowResult {
  const { K, M, equivalentRadius: r0, drawdown: s, influenceRadius: R, aquiferType } = input;
  const lgR_r0 = Math.log10(R / r0);

  let Q: number;
  let formula: string;

  if (aquiferType === '潜水') {
    const H = input.waterTableHeight;
    Q = 1.366 * K * (2 * H - s) * s / lgR_r0;
    formula = 'Q = 1.366 K(2H-s)s / (lgR-lgr0)  [潜水完整井]';
  } else if (aquiferType === '承压水') {
    Q = 2.73 * K * M * s / lgR_r0;
    formula = 'Q = 2.73 KMs / (lgR-lgr0)  [承压水完整井]';
  } else {
    // 承压转无压
    const H = input.waterTableHeight;
    const h = H - s;
    Q = 1.366 * K * (2 * H * M - M * M - h * h) / lgR_r0;
    formula = 'Q = 1.366 K(2HM-M²-h²) / (lgR-lgr0)  [承压转无压]';
  }

  const Qh = Q / 24;
  const systemArea = Math.PI * r0 * r0;
  const specificInflow = s > 0 ? Q / s : 0;

  let grade: MineInflowResult['inflowGrade'];
  if (Qh < 100) grade = '极小';
  else if (Qh < 500) grade = '小';
  else if (Qh < 1000) grade = '中等';
  else if (Qh < 2000) grade = '大';
  else grade = '极大';

  return {
    name: input.name,
    bigWellQ: Math.round(Q),
    bigWellQh: Math.round(Qh),
    influenceRadius: R,
    systemArea: Math.round(systemArea),
    specificInflow: Math.round(specificInflow),
    inflowGrade: grade,
    formula,
  };
}

/**
 * 疏干排水非稳定流计算
 * 基于Theis方程修正：Q(t) = 4πTs / W(u), u = r0²S / (4Tt)
 * 简化为：Q(t) ≈ Q0 / √(t/t0) 的衰减形式
 */
export function calcDewatering(input: DewateringInput): DewateringResult {
  const { K, M, storageCoeff: S, equivalentRadius: r0, targetDrawdown: s0, dewateringTime, stages } = input;

  const T = K * M; // 导水系数

  // 初始涌水量（t=1天时的涌水量）
  const u0 = (r0 * r0 * S) / (4 * T * 1);
  const W0 = -0.5772 - Math.log(u0) + u0; // Jacob近似 W(u) ≈ -0.5772 - ln(u)
  const initialQ = (4 * Math.PI * T * s0) / Math.max(0.1, W0);

  // 最终涌水量
  const uf = (r0 * r0 * S) / (4 * T * dewateringTime);
  const Wf = -0.5772 - Math.log(Math.max(1e-10, uf)) + Math.max(0, uf);
  const finalQ = (4 * Math.PI * T * s0) / Math.max(0.1, Wf);

  // 时间-涌水量曲线
  const curve: Array<{ time: number; 涌水量: number; 累计量: number }> = [];
  const steps = Math.max(stages * 5, 20);
  let cumulative = 0;
  for (let i = 1; i <= steps; i++) {
    const t = (dewateringTime / steps) * i;
    const u = (r0 * r0 * S) / (4 * T * t);
    const W = -0.5772 - Math.log(Math.max(1e-10, u)) + Math.max(0, u);
    const Q = (4 * Math.PI * T * s0) / Math.max(0.1, W);
    cumulative += Q * (dewateringTime / steps);
    curve.push({
      time: Math.round(t * 10) / 10,
      涌水量: Math.round(Q),
      累计量: Math.round(cumulative),
    });
  }

  const averageQ = (initialQ + finalQ) / 2;
  const totalVolume = averageQ * dewateringTime;

  let timeEvaluation: string;
  if (dewateringTime < 30) timeEvaluation = '快速疏干（<1月），涌水量大但持续时间短';
  else if (dewateringTime < 180) timeEvaluation = '中期疏干（1~6月），需持续排水';
  else if (dewateringTime < 365) timeEvaluation = '长期疏干（6~12月），需建立排水系统';
  else timeEvaluation = '超长期疏干（>1年），需永久排水设施';

  return {
    name: input.name,
    initialQ: Math.round(initialQ),
    finalQ: Math.round(finalQ),
    averageQ: Math.round(averageQ),
    totalVolume: Math.round(totalVolume),
    timeEvaluation,
    curve,
  };
}

/**
 * 批量计算预设矿区
 */
export function calcAllPresetMines(): MineInflowResult[] {
  return PRESET_MINES.map(m => calcMineInflow({
    name: m.name,
    aquiferType: m.aquiferType,
    K: m.K,
    M: m.M,
    equivalentRadius: m.equivalentRadius,
    drawdown: m.drawdown,
    waterTableHeight: m.waterTableHeight,
    influenceRadius: m.influenceRadius,
  }));
}

/**
 * 汇总统计
 */
export function calcMineSummary() {
  const results = calcAllPresetMines();
  const totalInflow = results.reduce((s, r) => s + r.bigWellQh, 0);
  const avgInflow = totalInflow / results.length;
  const maxInflow = Math.max(...results.map(r => r.bigWellQh));
  const minInflow = Math.min(...results.map(r => r.bigWellQh));
  const highRiskCount = results.filter(r => r.inflowGrade === '大' || r.inflowGrade === '极大').length;

  return {
    mineCount: results.length,
    totalInflow: Math.round(totalInflow),
    avgInflow: Math.round(avgInflow),
    maxInflow,
    minInflow,
    highRiskCount,
    results,
  };
}
