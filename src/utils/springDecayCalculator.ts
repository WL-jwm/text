/**
 * B-19 岩溶泉流量衰减分析引擎
 *
 * 功能：
 *  1. Maillet指数衰减模型 Qt = Q0·e^(-αt)
 *  2. 降水-泉流量滞后相关分析
 *  3. 衰减系数α与储水特征关联
 *  4. 系统调蓄功能评价（衰减期/补给期对比）
 *  5. 预设泉域数据（河北岩溶大泉6个）
 */
import type {
  DecayInput,
  DecayResult,
  CorrelationInput,
  CorrelationResult,
  RegulationInput,
  RegulationResult,
} from './springDecayTypes';
import { PRESET_SPRINGS } from './springDecayPresets';

export type {
  DecayInput,
  DecayResult,
  CorrelationInput,
  CorrelationResult,
  RegulationInput,
  RegulationResult,
} from './springDecayTypes';
export type { SpringPreset, AlphaRef } from './springDecayPresets';
export { PRESET_SPRINGS, ALPHA_REF_TABLE } from './springDecayPresets';

// ═══════════════════════════════════════════════════════
// 核心计算函数
// ═══════════════════════════════════════════════════════

function getRegulationLevel(alpha: number): DecayResult['regulation'] {
  if (alpha < 0.005) return '极强';
  if (alpha < 0.010) return '强';
  if (alpha < 0.020) return '中等';
  return '弱';
}

/**
 * Maillet指数衰减模型
 * Qt = Q0 · e^(-αt)
 * 总排泄量 W = ∫₀ᵗ Q0·e^(-αt) dt = Q0/α · (1 - e^(-αt))
 */
export function calcDecay(input: DecayInput): DecayResult {
  const { Q0, alpha, duration } = input;
  const Qt = Q0 * Math.exp(-alpha * duration);
  const decayRate = ((Q0 - Qt) / Q0) * 100;
  const halfLife = alpha > 0 ? Math.LN2 / alpha : Infinity;
  // 总排泄量 W = Q0/α · (1 - e^(-α·T))，单位 m³ → 万m³
  const totalDischarge = (Q0 / alpha) * (1 - Math.exp(-alpha * duration)) * 86400 / 1e4;
  // 储水量估算 V ≈ Q0/α × 86400 (m³) → 万m³
  const storageEstimate = (Q0 / alpha) * 86400 / 1e4;

  // 衰减曲线
  const steps = 30;
  const curve: Array<{ day: number; 流量: number; 累计量: number }> = [];
  let cumulative = 0;
  for (let i = 0; i <= steps; i++) {
    const t = (duration / steps) * i;
    const Q = Q0 * Math.exp(-alpha * t);
    if (i > 0) {
      const tPrev = (duration / steps) * (i - 1);
      const Qprev = Q0 * Math.exp(-alpha * tPrev);
      const dt = duration / steps;
      // 梯形积分
      cumulative += (Q + Qprev) / 2 * dt * 86400 / 1e4;
    }
    curve.push({
      day: Math.round(t * 10) / 10,
      流量: Math.round(Q * 1000) / 1000,
      累计量: Math.round(cumulative * 10) / 10,
    });
  }

  return {
    name: input.name,
    Qt: Math.round(Qt * 1000) / 1000,
    totalDischarge: Math.round(totalDischarge * 10) / 10,
    decayRate: Math.round(decayRate * 10) / 10,
    halfLife: Math.round(halfLife * 10) / 10,
    alpha,
    storageEstimate: Math.round(storageEstimate * 10) / 10,
    regulation: getRegulationLevel(alpha),
    curve,
  };
}

/**
 * 降水-泉流量滞后相关分析
 * 计算不同滞后期下降水量与泉流量的Pearson相关系数
 */
export function calcCorrelation(input: CorrelationInput): CorrelationResult {
  const { data, maxLag } = input;
  const n = data.length;
  const rainfalls = data.map(d => d.rainfall);
  const discharges = data.map(d => d.discharge);

  const lagResults: Array<{ lag: number; r: number }> = [];

  for (let lag = 0; lag <= maxLag; lag++) {
    const pairs: Array<[number, number]> = [];
    for (let i = lag; i < n; i++) {
      pairs.push([rainfalls[i - lag], discharges[i]]);
    }
    const r = pearsonR(pairs);
    lagResults.push({ lag, r: Math.round(r * 1000) / 1000 });
  }

  const best = lagResults.reduce((max, cur) => Math.abs(cur.r) > Math.abs(max.r) ? cur : max);
  let correlation: CorrelationResult['correlation'];
  const absR = Math.abs(best.r);
  if (absR < 0.3) correlation = '弱';
  else if (absR < 0.6) correlation = '中等';
  else if (absR < 0.8) correlation = '强';
  else correlation = '极强';

  let note: string;
  if (best.lag === 0) {
    note = '泉流量对降水响应迅速，无明显滞后，岩溶管道流占主导';
  } else if (best.lag <= 2) {
    note = `滞后${best.lag}个月，岩溶裂隙-管道混合系统，有一定调蓄能力`;
  } else {
    note = `滞后${best.lag}个月，岩溶裂隙发育，调蓄能力强，响应缓慢`;
  }

  return {
    name: input.name,
    bestLag: best.lag,
    bestR: best.r,
    correlation,
    lagResults,
    note,
  };
}

/**
 * Pearson相关系数
 */
function pearsonR(pairs: Array<[number, number]>): number {
  const n = pairs.length;
  if (n < 2) return 0;
  const sumX = pairs.reduce((s, p) => s + p[0], 0);
  const sumY = pairs.reduce((s, p) => s + p[1], 0);
  const sumXY = pairs.reduce((s, p) => s + p[0] * p[1], 0);
  const sumX2 = pairs.reduce((s, p) => s + p[0] * p[0], 0);
  const sumY2 = pairs.reduce((s, p) => s + p[1] * p[1], 0);
  const num = n * sumXY - sumX * sumY;
  const den = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
  return den === 0 ? 0 : num / den;
}

/**
 * 系统调蓄功能评价
 */
export function calcRegulation(input: RegulationInput): RegulationResult {
  const { alpha, rechargeQ, decayQ, rechargeDays, amplitudeRatio } = input;
  const regulationCoeff = rechargeQ > 0 ? decayQ / rechargeQ : 0;
  // 年调节量 = (补给期均值 - 衰减期均值) × 补给期天数 × 86400 / 1e4
  const annualRegulation = Math.abs(rechargeQ - decayQ) * rechargeDays * 86400 / 1e4;

  let amplitudeGrade: RegulationResult['amplitudeGrade'];
  if (amplitudeRatio < 2) amplitudeGrade = '稳定';
  else if (amplitudeRatio < 3) amplitudeGrade = '较稳定';
  else if (amplitudeRatio < 5) amplitudeGrade = '变幅较大';
  else amplitudeGrade = '极不稳定';

  const regulation = getRegulationLevel(alpha);

  let storageDesc: string;
  if (alpha < 0.005) storageDesc = '储水空间巨大，以溶洞-大裂隙为主，多年调节型';
  else if (alpha < 0.010) storageDesc = '储水空间大，以裂隙-溶孔为主，年内-多年调节型';
  else if (alpha < 0.020) storageDesc = '储水空间中等，以裂隙-溶孔为主，年内调节型';
  else storageDesc = '储水空间小，以管道流为主，短期调节型';

  const conclusion = `${input.name}：衰减系数α=${alpha}/d，${regulation}调蓄能力，` +
    `流量变幅比${amplitudeRatio}（${amplitudeGrade}），` +
    `调蓄系数K=${Math.round(regulationCoeff * 100) / 100}。${storageDesc}。`;

  return {
    name: input.name,
    alpha,
    regulationCoeff: Math.round(regulationCoeff * 100) / 100,
    annualRegulation: Math.round(annualRegulation * 10) / 10,
    amplitudeGrade,
    regulation,
    storageDesc,
    conclusion,
  };
}

/**
 * 批量计算预设泉域衰减
 */
export function calcAllPresetSprings(): DecayResult[] {
  return PRESET_SPRINGS.map(s => calcDecay({
    name: s.name,
    Q0: s.Q0,
    alpha: s.alpha,
    duration: s.decayDays,
    startDay: 120, // 默认从5月开始衰减
  }));
}

/**
 * 汇总统计
 */
export function calcSpringSummary() {
  const results = calcAllPresetSprings();
  const regulations = PRESET_SPRINGS.map(s => calcRegulation({
    name: s.name,
    alpha: s.alpha,
    rechargeQ: s.rechargeQ,
    decayQ: s.Q0 * Math.exp(-s.alpha * s.decayDays),
    decayDays: s.decayDays,
    rechargeDays: 365 - s.decayDays,
    amplitudeRatio: s.amplitudeRatio,
  }));

  const totalDischarge = results.reduce((s, r) => s + r.totalDischarge, 0);
  const avgAlpha = PRESET_SPRINGS.reduce((s, sp) => s + sp.alpha, 0) / PRESET_SPRINGS.length;
  const strongRegulation = regulations.filter(r => r.regulation === '强' || r.regulation === '极强').length;
  const maxAmplitude = Math.max(...PRESET_SPRINGS.map(s => s.amplitudeRatio));
  const minAmplitude = Math.min(...PRESET_SPRINGS.map(s => s.amplitudeRatio));

  return {
    springCount: PRESET_SPRINGS.length,
    totalDischarge: Math.round(totalDischarge * 10) / 10,
    avgAlpha: Math.round(avgAlpha * 10000) / 10000,
    strongRegulation,
    maxAmplitude,
    minAmplitude,
    results,
    regulations,
  };
}
