/**
 * 拆分自 springDecayCalculator.ts — 输入/结果类型定义
 */

// ═══════════════════════════════════════════════════════
// 类型定义
// ═══════════════════════════════════════════════════════

export interface DecayInput {
  /** 泉域名称 */
  name: string;
  /** 初始流量 Q0 (m³/s) */
  Q0: number;
  /** 衰减系数 α (1/d) */
  alpha: number;
  /** 衰减期持续天数 */
  duration: number;
  /** 衰减期起始日期（年内第几天） */
  startDay: number;
}

export interface DecayResult {
  name: string;
  /** 衰减期末流量 Qt (m³/s) */
  Qt: number;
  /** 衰减期总排泄量 (万m³) */
  totalDischarge: number;
  /** 流量衰减率 (%) */
  decayRate: number;
  /** 半衰期 — 流量减半所需天数 */
  halfLife: number;
  /** 衰减常数 α (1/d) */
  alpha: number;
  /** 储水量估算 (万m³) — Q0/α */
  storageEstimate: number;
  /** 调蓄能力评价 */
  regulation: '弱' | '中等' | '强' | '极强';
  /** 衰减曲线数据 */
  curve: Array<{ day: number; 流量: number; 累计量: number }>;
}

export interface CorrelationInput {
  /** 泉域名称 */
  name: string;
  /** 降水量序列 [{ month, rainfall, discharge }] */
  data: Array<{ month: string; rainfall: number; discharge: number }>;
  /** 最大滞后月数 */
  maxLag: number;
}

export interface CorrelationResult {
  name: string;
  /** 最佳滞后期（月） */
  bestLag: number;
  /** 最佳相关系数 */
  bestR: number;
  /** 相关性等级 */
  correlation: '弱' | '中等' | '强' | '极强';
  /** 各滞后期相关系数 */
  lagResults: Array<{ lag: number; r: number }>;
  /** 说明 */
  note: string;
}

export interface RegulationInput {
  /** 泉域名称 */
  name: string;
  /** 衰减系数 α (1/d) */
  alpha: number;
  /** 补给期平均流量 (m³/s) */
  rechargeQ: number;
  /** 衰减期平均流量 (m³/s) */
  decayQ: number;
  /** 衰减期天数 */
  decayDays: number;
  /** 补给期天数 */
  rechargeDays: number;
  /** 流量年变幅比 Qmax/Qmin */
  amplitudeRatio: number;
}

export interface RegulationResult {
  name: string;
  /** 衰减系数 α (1/d) */
  alpha: number;
  /** 调蓄系数 K = 衰减期均值/补给期均值 */
  regulationCoeff: number;
  /** 年调节量 (万m³) */
  annualRegulation: number;
  /** 流量变幅等级 */
  amplitudeGrade: '稳定' | '较稳定' | '变幅较大' | '极不稳定';
  /** 系统调蓄能力 */
  regulation: '弱' | '中等' | '强' | '极强';
  /** 储水特征描述 */
  storageDesc: string;
  /** 评价结论 */
  conclusion: string;
}
