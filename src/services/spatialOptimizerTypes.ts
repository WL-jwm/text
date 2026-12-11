/**
 * 拆分自 spatialOptimizer.ts — 空间优化数据模型
 */

// ============ 数据模型 ============

/** 覆盖盲区类型 */
export type GapType = 'sparse' | 'missingAquifer' | 'missingIndicator' | 'edgeMonitoring' | 'redundant';

/** 覆盖盲区 */
export interface CoverageGap {
  /** 类型 */
  type: GapType;
  /** 严重度（1-5，越高越严重） */
  severity: number;
  /** 标题 */
  title: string;
  /** 描述 */
  description: string;
  /** 涉及城市 */
  cities: string[];
  /** 建议 */
  suggestion: string;
  /** 建议新增井数 */
  suggestedWells: number;
  /** 优先级 */
  priority: 'high' | 'medium' | 'low';
}

/** 城市覆盖密度 */
export interface CityCoverageDensity {
  city: string;
  wellCount: number;
  /** 面积（km²） */
  area: number;
  /** 井密度（口/1000km²） */
  density: number;
  /** 平均最近邻距离（km） */
  avgNearestDistance: number;
  /** 覆盖状态 */
  status: 'adequate' | 'moderate' | 'sparse' | 'critical';
  /** 建议井数 */
  recommendedWells: number;
  /** 缺口 */
  gap: number;
}

/** 井冗余度分析 */
export interface WellRedundancy {
  wellId: string;
  wellName: string;
  city: string;
  /** 最近邻距离（km） */
  nearestDistance: number;
  /** 冗余评分（0-100，越高越冗余） */
  redundancyScore: number;
  /** 是否建议移除 */
  suggestRemove: boolean;
  /** 原因 */
  reason: string;
}

/** 空间优化建议完整结果 */
export interface SpatialOptimizationResult {
  /** 覆盖盲区 */
  gaps: CoverageGap[];
  /** 城市覆盖密度 */
  cityDensities: CityCoverageDensity[];
  /** 井冗余度 */
  redundancies: WellRedundancy[];
  /** 优先建议 */
  topRecommendations: string[];
  /** 总体评分（0-100，越高越好） */
  overallScore: number;
  /** 是否有数据 */
  hasData: boolean;
}
