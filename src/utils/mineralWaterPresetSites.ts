/**
 * 拆分自 mineralWaterCalculator.ts — 预设水源地数据（河北14个矿泉水产地）
 */

import type { MineralWaterInput } from './mineralWaterTypes';

export const PRESET_SITES: MineralWaterInput[] = [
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
