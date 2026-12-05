/**
 * B-20 海水入侵风险评价 — 聚合出口
 *  类型定义见 intrusionRiskTypes，常量与预设数据见 intrusionRiskConstants，核心算法见 intrusionRiskCore
 */

export type {
  IntrusionType,
  RiskLevel,
  ChlorideInput,
  ChlorideResult,
  InterfaceInput,
  InterfaceResult,
  RiskEvaluation,
  PredictPoint,
} from './intrusionRiskTypes';
export {
  RISK_LEVELS,
  SEAWATER_DENSITY,
  FRESHWATER_DENSITY,
  CL_STANDARD_III,
  CL_ALERT,
  CL_SEVERE,
  PRESET_MONITORING_WELLS,
} from './intrusionRiskConstants';
export {
  calcChlorideChange,
  calcInterfaceAnalysis,
  calcRiskEvaluation,
  predictChloride,
} from './intrusionRiskCore';
