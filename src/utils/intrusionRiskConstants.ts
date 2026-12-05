/**
 * 拆分自 intrusionRiskCalculator.ts — 风险配色/密度阈值常量与预设监测井数据
 */
import type { RiskLevel, ChlorideInput } from './intrusionRiskTypes';

// ═══════════════════════════════════════════════════════
// 常量
// ═══════════════════════════════════════════════════════

export const RISK_LEVELS: Record<RiskLevel, { color: string; bgColor: string }> = {
  '低风险': { color: '#10b981', bgColor: 'bg-emerald-500/15' },
  '中风险': { color: '#f59e0b', bgColor: 'bg-amber-500/15' },
  '高风险': { color: '#f97316', bgColor: 'bg-orange-500/15' },
  '严重': { color: '#ef4444', bgColor: 'bg-red-500/15' },
};

/** 海水密度 (kg/m³) */
export const SEAWATER_DENSITY = 1025;
/** 淡水密度 (kg/m³) */
export const FRESHWATER_DENSITY = 1000;
/** Cl⁻ III类标准限值 (mg/L) */
export const CL_STANDARD_III = 250;
/** Cl⁻ 海水入侵预警值 (mg/L) */
export const CL_ALERT = 100;
/** Cl⁻ 严重入侵阈值 (mg/L) */
export const CL_SEVERE = 500;

// ═══════════════════════════════════════════════════════
// 预设数据
// ═══════════════════════════════════════════════════════

export const PRESET_MONITORING_WELLS: ChlorideInput[] = [
  { wellName: '沧州-沿海-01', initialCl: 85, currentCl: 320, years: 5, waterType: '孔隙水', distanceToCoast: 5 },
  { wellName: '沧州-沿海-02', initialCl: 120, currentCl: 480, years: 5, waterType: '孔隙水', distanceToCoast: 8 },
  { wellName: '唐山-丰南-01', initialCl: 60, currentCl: 145, years: 3, waterType: '孔隙水', distanceToCoast: 12 },
  { wellName: '唐山-丰南-02', initialCl: 45, currentCl: 95, years: 3, waterType: '孔隙水', distanceToCoast: 18 },
  { wellName: '沧州-黄骅-01', initialCl: 200, currentCl: 680, years: 5, waterType: '孔隙水', distanceToCoast: 3 },
  { wellName: '沧州-黄骅-02', initialCl: 150, currentCl: 350, years: 4, waterType: '孔隙水', distanceToCoast: 6 },
  { wellName: '衡水-阜城-01', initialCl: 35, currentCl: 68, years: 5, waterType: '孔隙水', distanceToCoast: 35 },
  { wellName: '邢台-临西-01', initialCl: 28, currentCl: 52, years: 3, waterType: '孔隙水', distanceToCoast: 45 },
];
