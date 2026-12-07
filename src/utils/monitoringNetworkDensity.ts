/**
 * 拆分自 monitoringNetworkCore.ts — 监测井密度与空间覆盖度评估
 */
import type {
  MonitoringArea, MonitoringWell,
  DensityResult, CoverageResult,
} from './monitoringNetworkTypes';

export function calcMonitoringDensity(area: MonitoringArea): DensityResult {
  const { area: km2, aquiferType, wells } = area;

  // 推荐密度标准 (口/km²)
  const densityStandards: Record<string, { min: number; max: number; recommended: number }> = {
    shallow: { min: 1 / 100, max: 1 / 50, recommended: 1 / 75 },   // 平原潜水
    deep: { min: 1 / 200, max: 1 / 100, recommended: 1 / 150 },     // 平原承压水
    karst: { min: 1 / 80, max: 1 / 30, recommended: 1 / 50 },       // 岩溶区
  };

  const standard = densityStandards[aquiferType] ?? densityStandards.shallow;
  const requiredCount = Math.ceil(km2 * standard.recommended);
  const actualCount = wells.length;
  const actualDensity = actualCount / km2;
  const requiredDensity = standard.recommended;
  const coverageRatio = Math.min(100, (actualDensity / requiredDensity) * 100);
  const gap = Math.max(0, requiredCount - actualCount);

  let status: DensityResult['status'];
  let message: string;

  if (coverageRatio >= 120) {
    status = 'excellent';
    message = `监测密度充分，覆盖率达${coverageRatio.toFixed(0)}%，超出推荐标准`;
  } else if (coverageRatio >= 80) {
    status = 'adequate';
    message = `监测密度基本满足要求，覆盖率达${coverageRatio.toFixed(0)}%`;
  } else if (coverageRatio >= 50) {
    status = 'insufficient';
    message = `监测密度不足，覆盖率仅${coverageRatio.toFixed(0)}%，建议增补${gap}口监测井`;
  } else {
    status = 'severe';
    message = `监测密度严重不足，覆盖率仅${coverageRatio.toFixed(0)}%，急需增补${gap}口监测井`;
  }

  return {
    area: km2,
    wellCount: actualCount,
    requiredCount,
    actualDensity,
    requiredDensity,
    coverageRatio,
    gap,
    status,
    message,
  };
}

export function calcSpatialCoverage(area: MonitoringArea): CoverageResult {
  const { rows, cols, cellSize, wells } = area;
  const totalCells = rows * cols;
  const cellArea = (cellSize * cellSize) / 1_000_000; // km²

  // 每口井的控制面积
  const controlCounts = new Map<string, number>();
  wells.forEach(w => controlCounts.set(w.id, 0));

  const blankZones: { row: number; col: number; x: number; y: number; distance: number }[] = [];
  const maxAcceptableDistance = Math.max(rows, cols) * 0.3; // 最大可接受距离（网格单位）

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      let minDist = Infinity;
      let nearestWell: MonitoringWell | null = null;

      for (const well of wells) {
        const dist = Math.sqrt((i - well.row) ** 2 + (j - well.col) ** 2);
        if (dist < minDist) {
          minDist = dist;
          nearestWell = well;
        }
      }

      if (nearestWell) {
        const count = controlCounts.get(nearestWell.id) ?? 0;
        controlCounts.set(nearestWell.id, count + 1);

        // 如果距离过大，标记为覆盖空白
        if (minDist > maxAcceptableDistance) {
          blankZones.push({
            row: i,
            col: j,
            x: j * cellSize,
            y: i * cellSize,
            distance: minDist,
          });
        }
      }
    }
  }

  // 计算控制面积统计
  const controlAreas = wells.map(w => (controlCounts.get(w.id) ?? 0) * cellArea);
  const totalArea = totalCells * cellArea;
  const coveredArea = totalArea - blankZones.length * cellArea;
  const uncoveredArea = blankZones.length * cellArea;
  const coveragePercent = (coveredArea / totalArea) * 100;

  const validAreas = controlAreas.filter(a => a > 0);
  const avgControlArea = validAreas.length > 0
    ? validAreas.reduce((s, a) => s + a, 0) / validAreas.length
    : 0;
  const maxControlArea = validAreas.length > 0 ? Math.max(...validAreas) : 0;
  const minControlArea = validAreas.length > 0 ? Math.min(...validAreas) : 0;

  // 均匀度指数 (Gini系数的补)
  let uniformityIndex = 0;
  if (validAreas.length > 1) {
    const sorted = [...validAreas].sort((a, b) => a - b);
    const n = sorted.length;
    const sum = sorted.reduce((s, a) => s + a, 0);
    if (sum > 0) {
      let cumulativeSum = 0;
      for (let k = 0; k < n; k++) {
        cumulativeSum += (k + 1) * sorted[k];
      }
      const gini = (2 * cumulativeSum) / (n * sum) - (n + 1) / n;
      uniformityIndex = 1 - gini;
    }
  }

  return {
    totalArea,
    coveredArea,
    uncoveredArea,
    coveragePercent,
    avgControlArea,
    maxControlArea,
    minControlArea,
    blankZones: blankZones.slice(0, 50), // 限制返回数量
    uniformityIndex,
  };
}
