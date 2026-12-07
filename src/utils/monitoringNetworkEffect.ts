/**
 * 拆分自 monitoringNetworkCore.ts — 最优监测频率与监测有效性评估
 */
import type {
  MonitoringWell, FrequencyResult, EffectivenessResult,
} from './monitoringNetworkTypes';
import { calcEntropy, calcPearsonCorrelation } from './monitoringNetworkUtils';

export function calcOptimalFrequency(
  wellId: string,
  wellName: string,
  history: number[],
  currentFrequency: number,
): FrequencyResult {
  const n = history.length;

  if (n < 4) {
    return {
      wellId,
      wellName,
      currentFrequency,
      optimalFrequency: currentFrequency,
      autocorrelationLag1: 0,
      redundancyIndex: 0,
      nuggetRatio: 0,
      recommendation: '历史数据不足，建议维持当前监测频率',
      status: 'optimal',
    };
  }

  // 一阶自相关系数
  const mean = history.reduce((s, v) => s + v, 0) / n;
  let numerator = 0, denominator = 0;
  for (let i = 0; i < n - 1; i++) {
    numerator += (history[i] - mean) * (history[i + 1] - mean);
  }
  for (let i = 0; i < n; i++) {
    denominator += (history[i] - mean) ** 2;
  }
  const r1 = denominator > 0 ? numerator / denominator : 0;

  // 块金效应比（短距离变异占总变异的比例）
  const variance = denominator / n;
  const nugget = variance * (1 - r1 * r1);
  const nuggetRatio = variance > 0 ? nugget / variance : 0;

  // 冗余指数
  const redundancyIndex = Math.max(0, Math.min(1, r1 * r1));

  // 推荐频率
  // r1²高 → 冗余高 → 可降低频率
  // r1²低 → 信息量大 → 需保持或提高频率
  const informationContent = 1 - r1 * r1;
  let optimalFreq = Math.round(12 * informationContent);
  optimalFreq = Math.max(2, Math.min(24, optimalFreq)); // 2~24次/年

  let status: FrequencyResult['status'];
  let recommendation: string;

  const ratio = optimalFreq / currentFrequency;
  if (ratio > 1.3) {
    status = 'under-sampled';
    recommendation = `监测频率偏低，当前${currentFrequency}次/年，建议提高至${optimalFreq}次/年（数据变化较快）`;
  } else if (ratio < 0.7) {
    status = 'over-sampled';
    recommendation = `监测频率偏高，当前${currentFrequency}次/年，可降至${optimalFreq}次/年（数据变化平缓，存在冗余）`;
  } else {
    status = 'optimal';
    recommendation = `监测频率合理，当前${currentFrequency}次/年，推荐${optimalFreq}次/年`;
  }

  return {
    wellId,
    wellName,
    currentFrequency,
    optimalFrequency: optimalFreq,
    autocorrelationLag1: r1,
    redundancyIndex,
    nuggetRatio,
    recommendation,
    status,
  };
}

export function calcMonitoringEffectiveness(
  wells: MonitoringWell[],
  wellHistory: Record<string, number[]>,
): EffectivenessResult {
  const n = wells.length;

  if (n < 2 || Object.keys(wellHistory).length < 2) {
    return {
      totalWells: n,
      totalEntropy: 0,
      avgEntropy: 0,
      redundancyPairs: [],
      redundantWells: [],
      essentialWells: wells.map(w => w.id),
      efficiencyScore: 50,
      recommendation: '监测井数量不足，无法进行有效性分析',
    };
  }

  // 计算每口井的信息熵
  const entropies: Record<string, number> = {};
  for (const well of wells) {
    const history = wellHistory[well.id];
    if (history && history.length > 3) {
      entropies[well.id] = calcEntropy(history);
    }
  }

  const entropyValues = Object.values(entropies);
  const totalEntropy = entropyValues.reduce((s, h) => s + h, 0);
  const avgEntropy = entropyValues.length > 0 ? totalEntropy / entropyValues.length : 0;

  // 计算井间相关性（皮尔逊相关系数）
  const redundancyPairs: { wellA: string; wellB: string; correlation: number; redundancy: number }[] = [];
  const wellCorrelations: Record<string, number> = {}; // 每口井的最大相关性

  for (let i = 0; i < wells.length; i++) {
    for (let j = i + 1; j < wells.length; j++) {
      const histA = wellHistory[wells[i].id];
      const histB = wellHistory[wells[j].id];

      if (histA && histB && histA.length > 3 && histB.length > 3) {
        const minLen = Math.min(histA.length, histB.length);
        const corr = calcPearsonCorrelation(
          histA.slice(0, minLen),
          histB.slice(0, minLen),
        );

        const redundancy = Math.max(0, corr * corr); // R² 作为冗余度

        if (Math.abs(corr) > 0.3) {
          redundancyPairs.push({
            wellA: wells[i].id,
            wellB: wells[j].id,
            correlation: corr,
            redundancy,
          });
        }

        // 记录每口井的最大相关性
        const absCorr = Math.abs(corr);
        if (absCorr > (wellCorrelations[wells[i].id] ?? 0)) {
          wellCorrelations[wells[i].id] = absCorr;
        }
        if (absCorr > (wellCorrelations[wells[j].id] ?? 0)) {
          wellCorrelations[wells[j].id] = absCorr;
        }
      }
    }
  }

  // 按冗余度排序
  redundancyPairs.sort((a, b) => b.redundancy - a.redundancy);

  // 识别冗余井和关键井
  const redundantWells: string[] = [];
  const essentialWells: string[] = [];

  for (const well of wells) {
    const maxCorr = wellCorrelations[well.id] ?? 0;
    if (maxCorr > 0.85) {
      redundantWells.push(well.id);
    } else if (maxCorr < 0.5) {
      essentialWells.push(well.id);
    }
  }

  // 效率评分
  const redundancyRatio = redundantWells.length / n;
  const uniquenessRatio = essentialWells.length / n;
  const efficiencyScore = Math.round(
    (1 - redundancyRatio) * 50 + uniquenessRatio * 30 + Math.min(20, avgEntropy * 5),
  );

  let recommendation: string;
  if (efficiencyScore >= 80) {
    recommendation = '监测网效率优秀，各井信息独立性强，冗余度低';
  } else if (efficiencyScore >= 60) {
    recommendation = '监测网效率良好，部分井存在信息冗余，可考虑优化布局';
  } else if (efficiencyScore >= 40) {
    recommendation = '监测网效率一般，存在较多冗余井，建议调整监测井布局或减少冗余监测';
  } else {
    recommendation = '监测网效率较低，冗余严重，建议重新规划监测网，增加独立信息源';
  }

  return {
    totalWells: n,
    totalEntropy,
    avgEntropy,
    redundancyPairs: redundancyPairs.slice(0, 20),
    redundantWells,
    essentialWells,
    efficiencyScore,
    recommendation,
  };
}
