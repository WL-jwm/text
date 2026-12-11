/**
 * Q-02 空间优化建议
 * 基于最近邻/缓冲区分析，输出"监测覆盖盲区"建议与优化方案
 */
import type { Well, NearestNeighborResult, SpatialAnalysisReport } from './wellNetwork';
import type { CoverageGap, CityCoverageDensity, WellRedundancy, SpatialOptimizationResult } from './spatialOptimizerTypes';
import { calcCityCoverageDensity, identifyCoverageGaps } from './spatialOptimizerCoverage';

export * from './spatialOptimizerTypes';
export {
  CITY_AREAS,
  TARGET_DENSITY,
  calcCityCoverageDensity,
  identifyCoverageGaps,
} from './spatialOptimizerCoverage';

// ============ 核心分析引擎（冗余度 / 评分 / 编排） ============

/**
 * 分析井冗余度
 * 纯函数，可测试
 */
export function analyzeWellRedundancy(
  wells: Well[],
  neighbors: NearestNeighborResult[],
): WellRedundancy[] {
  const redundancies: WellRedundancy[] = [];

  for (const well of wells) {
    const neighbor = neighbors.find(n => n.wellId === well.id);
    if (!neighbor) continue;

    const dist = neighbor.nearestDistanceKm;
    let score = 0;
    let suggestRemove = false;
    let reason = '';

    if (dist < 0.3) {
      score = 90;
      suggestRemove = true;
      reason = `与 ${neighbor.nearestName} 间距仅 ${dist.toFixed(2)}km，高度冗余`;
    } else if (dist < 0.5) {
      score = 70;
      suggestRemove = true;
      reason = `与 ${neighbor.nearestName} 间距 ${dist.toFixed(2)}km，建议评估合并`;
    } else if (dist < 1.0) {
      score = 40;
      suggestRemove = false;
      reason = `与 ${neighbor.nearestName} 间距 ${dist.toFixed(2)}km，可接受`;
    } else {
      continue;
    }

    redundancies.push({
      wellId: well.id,
      wellName: well.name,
      city: well.city,
      nearestDistance: dist,
      redundancyScore: score,
      suggestRemove,
      reason,
    });
  }

  return redundancies.sort((a, b) => b.redundancyScore - a.redundancyScore);
}

/**
 * 计算总体评分
 * 纯函数，可测试
 */
export function calcOverallScore(
  gaps: CoverageGap[],
  densities: CityCoverageDensity[],
): number {
  if (gaps.length === 0 && densities.length === 0) return 100;

  // 基础分 100
  let score = 100;

  // 严重盲区扣分
  for (const gap of gaps) {
    score -= gap.severity * 5;
  }

  // 覆盖不足扣分
  const criticalCities = densities.filter(d => d.status === 'critical').length;
  const sparseCities = densities.filter(d => d.status === 'sparse').length;
  score -= criticalCities * 10;
  score -= sparseCities * 5;

  return Math.max(0, Math.min(100, score));
}

/**
 * 生成空间优化建议完整结果
 * 纯函数，可测试
 */
export function buildSpatialOptimization(
  wells: Well[],
  report: SpatialAnalysisReport,
  neighbors: NearestNeighborResult[],
): SpatialOptimizationResult {
  const cityDensities = calcCityCoverageDensity(report.cityGroups, neighbors);
  const gaps = identifyCoverageGaps(report, neighbors, cityDensities);
  const redundancies = analyzeWellRedundancy(wells, neighbors);
  const overallScore = calcOverallScore(gaps, cityDensities);

  // 生成优先建议
  const topRecommendations: string[] = [];
  for (const gap of gaps.filter(g => g.priority === 'high')) {
    topRecommendations.push(`[高优] ${gap.title}: ${gap.suggestion}`);
  }
  for (const gap of gaps.filter(g => g.priority === 'medium')) {
    topRecommendations.push(`[中优] ${gap.title}: ${gap.suggestion}`);
  }
  if (redundancies.filter(r => r.suggestRemove).length > 0) {
    topRecommendations.push(`[低优] 建议评估 ${redundancies.filter(r => r.suggestRemove).length} 口冗余井`);
  }

  return {
    gaps,
    cityDensities,
    redundancies,
    topRecommendations,
    overallScore,
    hasData: wells.length > 0,
  };
}
