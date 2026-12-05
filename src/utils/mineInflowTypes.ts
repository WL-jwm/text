/**
 * 拆分自 mineInflowCalculator.ts — 输入/结果类型定义
 */

// ═══════════════════════════════════════════════════════
// 类型定义
// ═══════════════════════════════════════════════════════

export interface MineInflowInput {
  /** 矿区名称 */
  name: string;
  /** 含水层类型 */
  aquiferType: '潜水' | '承压水' | '承压转无压';
  /** 渗透系数 K (m/d) */
  K: number;
  /** 含水层厚度 M (m) */
  M: number;
  /** 矿坑系统等效半径 r0 (m) — 大井法 */
  equivalentRadius: number;
  /** 设计降深 s0 (m) */
  drawdown: number;
  /** 静止水位至含水层底板距离 H (m) — 潜水用 */
  waterTableHeight: number;
  /** 影响半径 R (m) — 可计算或输入 */
  influenceRadius: number;
}

export interface MineInflowResult {
  name: string;
  /** 大井法涌水量 Q (m³/d) */
  bigWellQ: number;
  /** 大井法涌水量 (m³/h) */
  bigWellQh: number;
  /** 影响半径 (m) */
  influenceRadius: number;
  /** 矿坑系统面积引用 (m²) */
  systemArea: number;
  /** 单位降深涌水量 (m³/d·m) */
  specificInflow: number;
  /** 涌水量等级 */
  inflowGrade: '极小' | '小' | '中等' | '大' | '极大';
  /** 采用的公式 */
  formula: string;
}

export interface DewateringInput {
  /** 矿区名称 */
  name: string;
  /** 渗透系数 K (m/d) */
  K: number;
  /** 含水层厚度 M (m) */
  M: number;
  /** 储水系数 S（承压水）或给水度 μ（潜水） */
  storageCoeff: number;
  /** 矿坑等效半径 r0 (m) */
  equivalentRadius: number;
  /** 目标降深 s0 (m) */
  targetDrawdown: number;
  /** 疏干时间 */
  dewateringTime: number;
  /** 疏干阶段数 */
  stages: number;
}

export interface DewateringResult {
  name: string;
  /** 初始涌水量 Q0 (m³/d) */
  initialQ: number;
  /** 最终涌水量 Qt (m³/d) */
  finalQ: number;
  /** 平均涌水量 (m³/d) */
  averageQ: number;
  /** 总排水量 (m³) */
  totalVolume: number;
  /** 疏干时间评价 */
  timeEvaluation: string;
  /** 时间-涌水量曲线数据 */
  curve: Array<{ time: number; 涌水量: number; 累计量: number }>;
}

export interface RadiusInput {
  /** 渗透系数 K (m/d) */
  K: number;
  /** 降深 s (m) */
  drawdown: number;
  /** 矿坑等效半径 r0 (m) */
  equivalentRadius: number;
  /** 方法选择 */
  method: 'kusakin' | 'sichardt' | 'kusakin_modified';
}

export interface RadiusResult {
  /** 影响半径 R (m) */
  R: number;
  /** 采用公式 */
  formula: string;
  /** 方法说明 */
  description: string;
}
