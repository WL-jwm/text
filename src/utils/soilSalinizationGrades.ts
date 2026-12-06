/**
 * 拆分自 soilSalinizationAlgorithms.ts — 盐分分级 / 综合分级 / 盐分类型判定
 */
import type { SalinizationInput, SaltGradeResult, SaltTypeResult } from './soilSalinizationTypes';
import { SALT_GRADE_STANDARDS, PH_GRADE_STANDARDS } from './soilSalinizationPresets';

export function evalSaltGrades(input: SalinizationInput): SaltGradeResult[] {
  const results: SaltGradeResult[] = [];

  // 全盐量分级
  const saltGrade = SALT_GRADE_STANDARDS.find(s => input.totalSalt <= s.saltMax) ?? SALT_GRADE_STANDARDS[SALT_GRADE_STANDARDS.length - 1];
  results.push({
    indicator: '全盐量',
    value: input.totalSalt,
    unit: 'g/kg',
    grade: saltGrade.grade,
    description: saltGrade.description,
    color: saltGrade.color,
  });

  // EC_e 分级
  const ecGrade = SALT_GRADE_STANDARDS.find(s => input.ecE <= s.ecMax) ?? SALT_GRADE_STANDARDS[SALT_GRADE_STANDARDS.length - 1];
  results.push({
    indicator: '电导率EC_e',
    value: input.ecE,
    unit: 'dS/m',
    grade: ecGrade.grade,
    description: ecGrade.description,
    color: ecGrade.color,
  });

  // pH 碱化分级
  const phGrade = PH_GRADE_STANDARDS.find(s => input.ph >= s.phMin && input.ph < s.phMax) ?? PH_GRADE_STANDARDS[PH_GRADE_STANDARDS.length - 1];
  results.push({
    indicator: 'pH碱化',
    value: input.ph,
    unit: '',
    grade: phGrade.grade,
    description: phGrade.description,
    color: phGrade.color,
  });

  return results;
}

/**
 * 综合盐渍化等级判定
 */

export function calcOverallGrade(grades: SaltGradeResult[]): string {
  const gradeOrder = ['无盐渍化', '轻度盐渍化', '中度盐渍化', '重度盐渍化', '极重度盐渍化'];
  const phOrder = ['非碱化', '轻度碱化', '中度碱化', '重度碱化'];

  let maxIdx = 0;
  for (const g of grades) {
    const saltIdx = gradeOrder.indexOf(g.grade);
    const phIdx = phOrder.indexOf(g.grade);
    const idx = Math.max(saltIdx >= 0 ? saltIdx : 0, phIdx >= 0 ? phIdx : 0);
    if (idx > maxIdx) maxIdx = idx;
  }
  // 综合等级取盐分和碱化的较高者
  if (maxIdx <= 0) return '无盐渍化';
  if (maxIdx === 1) return '轻度盐渍化';
  if (maxIdx === 2) return '中度盐渍化';
  if (maxIdx === 3) return '重度盐渍化';
  return '极重度盐渍化';
}

/**
 * 盐分类型判定（阴离子当量比法）
 */

export function evalSaltType(input: SalinizationInput): SaltTypeResult {
  const totalAnion = input.chloride + input.sulfate + input.bicarbonate + input.carbonate;
  const clSo4Ratio = input.sulfate > 0 ? input.chloride / input.sulfate : Infinity;
  const hco3Ratio = (input.chloride + input.sulfate) > 0 ? input.bicarbonate / (input.chloride + input.sulfate) : Infinity;

  // 钠吸附比 SAR = Na⁺ / sqrt((Ca²⁺ + Mg²⁺) / 2)
  const catSum = input.calcium + input.magnesium;
  const sar = catSum > 0 ? input.sodium / Math.sqrt(catSum / 2) : 0;

  // ESP 估算 (经验公式: ESP ≈ 100 × (-0.0126 + 0.01475 × SAR))
  const esp = Math.max(0, Math.min(100, Math.round(((-0.0126 + 0.01475 * sar) * 100) * 10) / 10));

  // 主要盐分类型判定
  let primaryType: string;
  let secondaryType: string;

  // 氯化物/硫酸盐型判定（Cl⁻/SO₄²⁻当量比）
  if (clSo4Ratio >= 4) {
    primaryType = '氯化物型';
    secondaryType = hco3Ratio > 1 ? '苏打-氯化物型' : '氯化物型';
  } else if (clSo4Ratio >= 1) {
    primaryType = '硫酸盐-氯化物型';
    secondaryType = hco3Ratio > 1 ? '苏打-硫酸盐-氯化物型' : '硫酸盐-氯化物型';
  } else if (clSo4Ratio >= 0.25) {
    primaryType = '氯化物-硫酸盐型';
    secondaryType = hco3Ratio > 1 ? '苏打-氯化物-硫酸盐型' : '氯化物-硫酸盐型';
  } else {
    primaryType = '硫酸盐型';
    secondaryType = hco3Ratio > 1 ? '苏打-硫酸盐型' : '硫酸盐型';
  }

  // 碱化修正
  if (input.ph >= 9.0 || hco3Ratio > 1) {
    primaryType = '苏打型';
    secondaryType = `pH=${input.ph.toFixed(1)}, HCO₃⁻/(Cl⁻+SO₄²⁻)=${hco3Ratio.toFixed(2)}`;
  }

  const note = `Cl⁻/SO₄²⁻=${clSo4Ratio.toFixed(2)}, SAR=${sar.toFixed(1)}, ESP≈${esp}%。`
    + ` 主要阴离子占比: Cl⁻${totalAnion > 0 ? Math.round(input.chloride / totalAnion * 100) : 0}%, `
    + `SO₄²⁻${totalAnion > 0 ? Math.round(input.sulfate / totalAnion * 100) : 0}%, `
    + `HCO₃⁻${totalAnion > 0 ? Math.round(input.bicarbonate / totalAnion * 100) : 0}%。`
    + (esp > 15 ? ' 碱化严重，需施用改良剂（石膏等）。' : esp > 5 ? ' 轻度碱化，注意监测。' : ' 无明显碱化。');

  return {
    primaryType,
    secondaryType,
    clSo4Ratio: Math.round(clSo4Ratio * 100) / 100,
    hco3Ratio: Math.round(hco3Ratio * 100) / 100,
    sar: Math.round(sar * 10) / 10,
    esp,
    note,
  };
}

