/**
 * 拆分自 mineInflowCalculator.ts — 预设矿区 / 影响半径公式系数 / 涌水量分级标准
 */

// ═══════════════════════════════════════════════════════
// 预设矿区数据
// ═══════════════════════════════════════════════════════

export interface MinePreset {
  name: string;
  location: string;
  oreType: string;
  aquiferType: '潜水' | '承压水' | '承压转无压';
  K: number;
  M: number;
  equivalentRadius: number;
  drawdown: number;
  waterTableHeight: number;
  influenceRadius: number;
  actualInflow: string;
  note: string;
}

export const PRESET_MINES: MinePreset[] = [
  { name: '开滦矿区', location: '唐山', oreType: '煤矿', aquiferType: '承压转无压', K: 0.85, M: 180, equivalentRadius: 800, drawdown: 150, waterTableHeight: 180, influenceRadius: 3500, actualInflow: '1800~2400', note: '华北型煤田，多层含水层结构' },
  { name: '邯邢铁矿', location: '邯郸-邢台', oreType: '铁矿', aquiferType: '承压水', K: 1.20, M: 250, equivalentRadius: 600, drawdown: 200, waterTableHeight: 250, influenceRadius: 4200, actualInflow: '2200~3200', note: '奥陶系灰岩岩溶水，突水风险高' },
  { name: '峰峰矿区', location: '邯郸峰峰', oreType: '煤矿', aquiferType: '承压转无压', K: 0.65, M: 150, equivalentRadius: 700, drawdown: 120, waterTableHeight: 150, influenceRadius: 3000, actualInflow: '1200~1800', note: '已闭坑，泉域恢复' },
  { name: '兴隆矿区', location: '承德兴隆', oreType: '煤矿', aquiferType: '潜水', K: 0.35, M: 80, equivalentRadius: 400, drawdown: 60, waterTableHeight: 80, influenceRadius: 1800, actualInflow: '350~600', note: '山区煤矿，孔隙裂隙水' },
  { name: '石人沟铁矿', location: '唐山遵化', oreType: '铁矿', aquiferType: '承压水', K: 0.90, M: 200, equivalentRadius: 500, drawdown: 180, waterTableHeight: 200, influenceRadius: 3800, actualInflow: '1500~2200', note: '接触交代型铁矿，岩溶发育' },
  { name: '司家营铁矿', location: '唐山滦县', oreType: '铁矿', aquiferType: '潜水', K: 0.50, M: 120, equivalentRadius: 550, drawdown: 90, waterTableHeight: 120, influenceRadius: 2400, actualInflow: '800~1200', note: '前震旦纪变质铁矿，裂隙水' },
];

// ═══════════════════════════════════════════════════════
// 影响半径经验公式系数表
// ═══════════════════════════════════════════════════════

export interface RadiusMethodRef {
  method: string;
  formula: string;
  applicable: string;
  description: string;
}

export const RADIUS_METHODS: RadiusMethodRef[] = [
  { method: 'Kusakin', formula: 'R = 2s√(K·H)', applicable: '潜水/承压水', description: '库萨金公式，最常用的影响半径经验公式' },
  { method: 'Sichardt', formula: 'R = 10s√K', applicable: '承压水', description: '席哈尔公式，适用于承压含水层' },
  { method: 'Kusakin Modified', formula: 'R = r0 + 2s√(K·H)', applicable: '矿坑排水', description: '修正库萨金公式，考虑矿坑半径' },
];

// ═══════════════════════════════════════════════════════
// 涌水量分级标准
// ═══════════════════════════════════════════════════════

export interface InflowGradeRef {
  grade: string;
  range: string;
  min: number;
  max: number;
  measure: string;
}

export const INFLOW_GRADES: InflowGradeRef[] = [
  { grade: '极小', range: '<100', min: 0, max: 100, measure: '常规排水即可' },
  { grade: '小', range: '100~500', min: 100, max: 500, measure: '需排水系统' },
  { grade: '中等', range: '500~1000', min: 500, max: 1000, measure: '需专项排水设计' },
  { grade: '大', range: '1000~2000', min: 1000, max: 2000, measure: '需多级排水+监测预警' },
  { grade: '极大', range: '≥2000', min: 2000, max: Infinity, measure: '需综合防治+突水预警' },
];
