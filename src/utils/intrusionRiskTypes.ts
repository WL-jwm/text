/**
 * 拆分自 intrusionRiskCalculator.ts — 海水入侵评价类型定义
 */

// ═══════════════════════════════════════════════════════
// 类型定义
// ═══════════════════════════════════════════════════════

export type IntrusionType = '成片入侵' | '舌状入侵' | '越流入侵' | '潜水入侵' | '正常';

export type RiskLevel = '低风险' | '中风险' | '高风险' | '严重';

export interface ChlorideInput {
  /** 监测井名称 */
  wellName: string;
  /** 初始Cl⁻浓度 (mg/L) */
  initialCl: number;
  /** 当前Cl⁻浓度 (mg/L) */
  currentCl: number;
  /** 间隔年数 */
  years: number;
  /** 地下水类型 */
  waterType: '孔隙水' | '岩溶水' | '裂隙水';
  /** 距离海岸线 (km) */
  distanceToCoast: number;
}

export interface ChlorideResult {
  wellName: string;
  initialCl: number;
  currentCl: number;
  /** Cl⁻变化量 (mg/L) */
  deltaCl: number;
  /** Cl⁻变化率 (mg/L/a) */
  rateCl: number;
  /** Cl⁻变化幅度 (%) */
  changePercent: number;
  /** Cl⁻超标倍数 (相对250mg/L III类标准) */
  exceedRatio: number | null;
  riskLevel: RiskLevel;
  intrusionType: IntrusionType;
  /** 距海岸距离 (km) */
  distanceToCoast: number;
  description: string;
  color: string;
}

export interface InterfaceInput {
  /** 初始界面深度 (m) */
  initialDepth: number;
  /** 当前界面深度 (m) */
  currentDepth: number;
  /** 间隔年数 */
  years: number;
  /** 含水层类型 */
  aquiferType: '浅层' | '中深层' | '深层';
  /** 含水层渗透系数 (m/d) */
  K: number;
  /** 含水层有效孔隙度 */
  ne: number;
  /** 淡水位标高 (m) */
  freshwaterHead: number;
  /** 海水密度 (kg/m³) */
  seawaterDensity: number;
  /** 淡水密度 (kg/m³) */
  freshwaterDensity: number;
}

export interface InterfaceResult {
  /** 初始界面深度 (m) */
  initialDepth: number;
  /** 当前界面深度 (m) */
  currentDepth: number;
  /** 界面变化量 (m) — 正值=下移, 负值=上升 */
  deltaDepth: number;
  /** 界面变化速率 (m/a) */
  rateDepth: number;
  /** 界面深度理论值 (Ghyben-Herzberg) (m) */
  ghDepth: number;
  /** 咸水楔坡度 (m/m) */
  wedgeSlope: number;
  riskLevel: RiskLevel;
  description: string;
  color: string;
}

export interface RiskEvaluation {
  /** 综合风险评分 (0-100) */
  totalScore: number;
  riskLevel: RiskLevel;
  intrusionType: IntrusionType;
  /** 各维度评分 */
  dimensions: Array<{
    name: string;
    score: number;
    weight: number;
    description: string;
  }>;
  /** 建议措施 */
  suggestions: string[];
  color: string;
}

/** 预测数据点 */
export interface PredictPoint {
  year: number;
  clValue: number;
  isPredicted: boolean;
}
