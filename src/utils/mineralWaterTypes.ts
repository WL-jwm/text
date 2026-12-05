/**
 * 拆分自 mineralWaterCalculator.ts — 输入与评价结果类型定义
 */

export interface MineralWaterInput {
  /** 水源地名称 */
  name: string;
  /** 偏硅酸 SiO2 (mg/L) */
  sio2: number;
  /** 锶 Sr (mg/L) */
  strontium: number;
  /** 锂 Li (mg/L) */
  lithium: number;
  /** 硒 Se (mg/L) */
  selenium: number;
  /** 锌 Zn (mg/L) */
  zinc: number;
  /** 游离CO2 (mg/L) */
  freeCO2: number;
  /** 矿化度 (mg/L) */
  mineralization: number;
  /** 水温 (°C) */
  temperature: number;
  /** pH */
  ph: number;
  // 限量指标
  /** 砷 As (mg/L) */
  arsenic: number;
  /** 镉 Cd (mg/L) */
  cadmium: number;
  /** 铬 Cr6+ (mg/L) */
  chromium: number;
  /** 铅 Pb (mg/L) */
  lead: number;
  /** 汞 Hg (mg/L) */
  mercury: number;
  /** 氟化物 F- (mg/L) */
  fluoride: number;
  /** 硝酸盐 NO3- (mg/L) */
  nitrate: number;
  /** 氰化物 (mg/L) */
  cyanide: number;
}

export interface LimitIndicatorResult {
  /** 指标名称 */
  name: string;
  /** 实测值 */
  value: number;
  /** 单位 */
  unit: string;
  /** 界限值 */
  threshold: number;
  /** 是否达标 */
  passed: boolean;
  /** 达标程度 (%) */
  achievement: number;
  /** 是否为界限指标 */
  isLimit: boolean;
}

export interface ContaminantResult {
  /** 污染物名称 */
  name: string;
  /** 实测值 */
  value: number;
  /** 单位 */
  unit: string;
  /** 限值 */
  limit: number;
  /** 是否合格 */
  passed: boolean;
  /** 超标倍数（<1为合格） */
  excessRatio: number;
}

export interface MineralWaterResult {
  name: string;
  /** 界限指标评价结果 */
  limitIndicators: LimitIndicatorResult[];
  /** 限量指标评价结果 */
  contaminants: ContaminantResult[];
  /** 达标界限指标数 */
  passedLimitCount: number;
  /** 界限指标总数 */
  totalLimitCount: number;
  /** 限量指标合格数 */
  passedContaminantCount: number;
  /** 限量指标总数 */
  totalContaminantCount: number;
  /** 矿泉水类型判定 */
  waterType: string;
  /** 综合水质等级 */
  grade: '合格' | '界限达标' | '不合格';
  /** 类型说明 */
  typeNote: string;
  /** 评价结论 */
  conclusion: string;
}
