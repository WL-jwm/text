/**
 * 拆分自 springDecayCalculator.ts — 预设泉域数据（河北岩溶大泉）与衰减系数参考表
 */

// ═══════════════════════════════════════════════════════
// 预设泉域数据（河北岩溶大泉）
// ═══════════════════════════════════════════════════════

export interface SpringPreset {
  name: string;
  location: string;
  Q0: number;
  alpha: number;
  decayDays: number;
  rechargeQ: number;
  amplitudeRatio: number;
  status: string;
  note: string;
}

export const PRESET_SPRINGS: SpringPreset[] = [
  { name: '威州泉', location: '石家庄井陉', Q0: 8.5, alpha: 0.008, decayDays: 180, rechargeQ: 12.0, amplitudeRatio: 2.1, status: '出流', note: '太行山前岩溶大泉，补给面积1200km²' },
  { name: '黑龙江洞泉', location: '邯郸峰峰', Q0: 7.2, alpha: 0.010, decayDays: 200, rechargeQ: 11.5, amplitudeRatio: 2.5, status: '已复涌', note: '峰峰矿区重要泉源，2021年复涌' },
  { name: '百泉', location: '邢台', Q0: 6.8, alpha: 0.012, decayDays: 210, rechargeQ: 10.5, amplitudeRatio: 2.8, status: '已复涌', note: '邢台历史水源地，2021年复涌结束40年干涸' },
  { name: '石鼓泉', location: '邢台临城', Q0: 3.5, alpha: 0.015, decayDays: 150, rechargeQ: 5.0, amplitudeRatio: 3.0, status: '季节性出流', note: '临城岩溶水系统，季节性变化大' },
  { name: '暖泉', location: '张家口怀来', Q0: 1.2, alpha: 0.020, decayDays: 120, rechargeQ: 2.0, amplitudeRatio: 4.5, status: '出流', note: '张家口山间盆地岩溶泉，流量较小' },
  { name: '洹泉', location: '邯郸涉县', Q0: 4.8, alpha: 0.009, decayDays: 190, rechargeQ: 7.0, amplitudeRatio: 2.3, status: '出流', note: '涉县岩溶水系统，补给面积800km²' },
];

// ═══════════════════════════════════════════════════════
// 衰减系数参考表
// ═══════════════════════════════════════════════════════

export interface AlphaRef {
  range: string;
  min: number;
  max: number;
  regulation: string;
  storageType: string;
  description: string;
}

export const ALPHA_REF_TABLE: AlphaRef[] = [
  { range: '<0.005', min: 0, max: 0.005, regulation: '极强', storageType: '巨大储水型', description: '岩溶管道-裂隙系统发育，储水量极大，流量极稳定' },
  { range: '0.005~0.010', min: 0.005, max: 0.010, regulation: '强', storageType: '大储水型', description: '岩溶裂隙发育，储水量大，流量稳定' },
  { range: '0.010~0.020', min: 0.010, max: 0.020, regulation: '中等', storageType: '中等储水型', description: '岩溶中等发育，有一定调蓄能力' },
  { range: '0.020~0.050', min: 0.020, max: 0.050, regulation: '弱', storageType: '小储水型', description: '岩溶发育较差，调蓄能力弱，流量变幅大' },
  { range: '≥0.050', min: 0.050, max: Infinity, regulation: '极弱', storageType: '极小储水型', description: '以管道流为主，快速响应降水，流量极不稳定' },
];
