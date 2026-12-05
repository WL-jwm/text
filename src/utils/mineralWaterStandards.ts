/**
 * 拆分自 mineralWaterCalculator.ts — GB 8537-2018 界限/限量指标与 GB/T 14848 地下水标准
 */

import type { MineralWaterInput } from './mineralWaterTypes';


// ═══════════════════════════════════════════════════════
// GB 8537-2018 界限指标标准（至少一项达标）
// ═══════════════════════════════════════════════════════

export interface LimitIndicatorStandard {
  name: string;
  key: keyof MineralWaterInput;
  threshold: number;
  unit: string;
  compareOp: '>=' | '<=';
}

export const LIMIT_INDICATOR_STANDARDS: LimitIndicatorStandard[] = [
  { name: '偏硅酸(SiO₂)', key: 'sio2', threshold: 25.0, unit: 'mg/L', compareOp: '>=' },
  { name: '锶(Sr)', key: 'strontium', threshold: 0.20, unit: 'mg/L', compareOp: '>=' },
  { name: '锂(Li)', key: 'lithium', threshold: 0.20, unit: 'mg/L', compareOp: '>=' },
  { name: '硒(Se)', key: 'selenium', threshold: 0.01, unit: 'mg/L', compareOp: '>=' },
  { name: '锌(Zn)', key: 'zinc', threshold: 0.20, unit: 'mg/L', compareOp: '>=' },
  { name: '游离CO₂', key: 'freeCO2', threshold: 250, unit: 'mg/L', compareOp: '>=' },
  { name: '矿化度', key: 'mineralization', threshold: 250, unit: 'mg/L', compareOp: '>=' },
  { name: '水温', key: 'temperature', threshold: 25, unit: '°C', compareOp: '>=' },
];

// ═══════════════════════════════════════════════════════
// GB 8537-2018 限量指标标准
// ═══════════════════════════════════════════════════════

export interface ContaminantStandard {
  name: string;
  key: keyof MineralWaterInput;
  limit: number;
  unit: string;
}

export const CONTAMINANT_STANDARDS: ContaminantStandard[] = [
  { name: '砷(As)', key: 'arsenic', limit: 0.01, unit: 'mg/L' },
  { name: '镉(Cd)', key: 'cadmium', limit: 0.003, unit: 'mg/L' },
  { name: '铬(Cr⁶⁺)', key: 'chromium', limit: 0.05, unit: 'mg/L' },
  { name: '铅(Pb)', key: 'lead', limit: 0.01, unit: 'mg/L' },
  { name: '汞(Hg)', key: 'mercury', limit: 0.001, unit: 'mg/L' },
  { name: '氟化物(F⁻)', key: 'fluoride', limit: 1.5, unit: 'mg/L' },
  { name: '硝酸盐(NO₃⁻)', key: 'nitrate', limit: 45, unit: 'mg/L' },
  { name: '氰化物', key: 'cyanide', limit: 0.01, unit: 'mg/L' },
];

// ═══════════════════════════════════════════════════════
// GB/T 14848-2017 地下水质量标准对比（III类）
// ═══════════════════════════════════════════════════════

export interface GroundwaterStandard {
  name: string;
  class3: string;
  class2: string;
  unit: string;
}

export const GROUNDWATER_STANDARDS: GroundwaterStandard[] = [
  { name: '砷(As)', class3: '≤0.01', class2: '≤0.005', unit: 'mg/L' },
  { name: '镉(Cd)', class3: '≤0.005', class2: '≤0.001', unit: 'mg/L' },
  { name: '铬(Cr⁶⁺)', class3: '≤0.05', class2: '≤0.01', unit: 'mg/L' },
  { name: '铅(Pb)', class3: '≤0.01', class2: '≤0.005', unit: 'mg/L' },
  { name: '汞(Hg)', class3: '≤0.001', class2: '≤0.0002', unit: 'mg/L' },
  { name: '氟化物(F⁻)', class3: '≤1.0', class2: '≤0.3', unit: 'mg/L' },
  { name: '硝酸盐(NO₃⁻)', class3: '≤30', class2: '≤5.0', unit: 'mg/L' },
  { name: 'pH', class3: '6.5~8.5', class2: '6.5~8.5', unit: '' },
];

// ═══════════════════════════════════════════════════════
// 预设水源地数据（河北14个矿泉水产地）
// ═══════════════════════════════════════════════════════

export const PRESET_SITES: MineralWaterInput[] = [
  { name: '平山温塘', sio2: 45.2, strontium: 0.35, lithium: 0.05, selenium: 0.003, zinc: 0.02, freeCO2: 80, mineralization: 800, temperature: 68, ph: 7.2, arsenic: 0.002, cadmium: 0.0005, chromium: 0.01, lead: 0.003, mercury: 0.0002, fluoride: 0.8, nitrate: 5, cyanide: 0.001 },
  { name: '赤城汤泉', sio2: 38.6, strontium: 0.52, lithium: 0.08, selenium: 0.002, zinc: 0.03, freeCO2: 120, mineralization: 900, temperature: 58, ph: 7.4, arsenic: 0.003, cadmium: 0.0008, chromium: 0.015, lead: 0.005, mercury: 0.0003, fluoride: 1.2, nitrate: 8, cyanide: 0.002 },
  { name: '隆化七家', sio2: 28.3, strontium: 0.68, lithium: 0.03, selenium: 0.001, zinc: 0.01, freeCO2: 60, mineralization: 700, temperature: 42, ph: 7.1, arsenic: 0.001, cadmium: 0.0003, chromium: 0.008, lead: 0.002, mercury: 0.0001, fluoride: 0.5, nitrate: 3, cyanide: 0.001 },
  { name: '遵化清东陵', sio2: 41.5, strontium: 0.28, lithium: 0.04, selenium: 0.002, zinc: 0.02, freeCO2: 70, mineralization: 850, temperature: 52, ph: 7.3, arsenic: 0.002, cadmium: 0.0006, chromium: 0.012, lead: 0.004, mercury: 0.0002, fluoride: 0.9, nitrate: 6, cyanide: 0.001 },
  { name: '赞皇嶂石岩', sio2: 35.8, strontium: 0.22, lithium: 0.02, selenium: 0.001, zinc: 0.01, freeCO2: 50, mineralization: 600, temperature: 28, ph: 6.9, arsenic: 0.001, cadmium: 0.0004, chromium: 0.006, lead: 0.003, mercury: 0.0001, fluoride: 0.4, nitrate: 4, cyanide: 0.001 },
  { name: '迁西景忠山', sio2: 36.2, strontium: 0.45, lithium: 0.06, selenium: 0.002, zinc: 0.02, freeCO2: 90, mineralization: 750, temperature: 35, ph: 7.0, arsenic: 0.002, cadmium: 0.0007, chromium: 0.01, lead: 0.003, mercury: 0.0002, fluoride: 0.7, nitrate: 5, cyanide: 0.002 },
  { name: '阜平天生桥', sio2: 42.1, strontium: 0.18, lithium: 0.03, selenium: 0.001, zinc: 0.01, freeCO2: 55, mineralization: 650, temperature: 32, ph: 7.1, arsenic: 0.001, cadmium: 0.0003, chromium: 0.005, lead: 0.002, mercury: 0.0001, fluoride: 0.3, nitrate: 2, cyanide: 0.001 },
  { name: '涞水野三坡', sio2: 22.5, strontium: 0.72, lithium: 0.04, selenium: 0.001, zinc: 0.01, freeCO2: 40, mineralization: 700, temperature: 25, ph: 7.5, arsenic: 0.002, cadmium: 0.0005, chromium: 0.008, lead: 0.003, mercury: 0.0002, fluoride: 0.6, nitrate: 3, cyanide: 0.001 },
  { name: '兴隆雾灵山', sio2: 38.9, strontium: 0.15, lithium: 0.02, selenium: 0.001, zinc: 0.01, freeCO2: 45, mineralization: 550, temperature: 22, ph: 6.8, arsenic: 0.001, cadmium: 0.0002, chromium: 0.004, lead: 0.002, mercury: 0.0001, fluoride: 0.3, nitrate: 2, cyanide: 0.001 },
  { name: '蔚县小五台', sio2: 40.3, strontium: 0.38, lithium: 0.05, selenium: 0.002, zinc: 0.02, freeCO2: 85, mineralization: 720, temperature: 30, ph: 7.2, arsenic: 0.002, cadmium: 0.0006, chromium: 0.01, lead: 0.003, mercury: 0.0002, fluoride: 0.5, nitrate: 4, cyanide: 0.001 },
  { name: '武安京娘湖', sio2: 33.6, strontium: 0.20, lithium: 0.03, selenium: 0.001, zinc: 0.01, freeCO2: 50, mineralization: 580, temperature: 26, ph: 7.0, arsenic: 0.001, cadmium: 0.0004, chromium: 0.006, lead: 0.002, mercury: 0.0001, fluoride: 0.4, nitrate: 3, cyanide: 0.001 },
  { name: '涉县娲皇宫', sio2: 26.8, strontium: 0.65, lithium: 0.04, selenium: 0.001, zinc: 0.01, freeCO2: 65, mineralization: 820, temperature: 38, ph: 7.3, arsenic: 0.002, cadmium: 0.0005, chromium: 0.009, lead: 0.003, mercury: 0.0002, fluoride: 0.7, nitrate: 4, cyanide: 0.001 },
  { name: '围场塞罕坝', sio2: 36.5, strontium: 0.12, lithium: 0.02, selenium: 0.001, zinc: 0.01, freeCO2: 35, mineralization: 480, temperature: 18, ph: 6.7, arsenic: 0.001, cadmium: 0.0002, chromium: 0.003, lead: 0.001, mercury: 0.0001, fluoride: 0.2, nitrate: 1, cyanide: 0.001 },
  { name: '涿鹿桑干河', sio2: 39.2, strontium: 0.42, lithium: 0.06, selenium: 0.002, zinc: 0.02, freeCO2: 95, mineralization: 780, temperature: 44, ph: 7.2, arsenic: 0.002, cadmium: 0.0006, chromium: 0.011, lead: 0.004, mercury: 0.0002, fluoride: 0.8, nitrate: 5, cyanide: 0.002 },
];
