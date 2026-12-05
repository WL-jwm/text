/**
 * 拆分自 gwSwAlgorithms.ts — 基流分割算法（BFI/Chapman/Eckhardt）
 */
import type { BaseflowResult } from './gwSwTypes';

export function calcBaseflowSeparation(
  dailyFlow: number[],  // 日径流序列 (m³/s)
  method: 'bfi' | 'chapman' | 'eckhardt' = 'eckhardt',
  params?: { alpha?: number; bfiMax?: number; area?: number },
): BaseflowResult {
  const n = dailyFlow.length;
  const alpha = params?.alpha ?? 0.925;       // 退水常数
  const bfiMax = params?.bfiMax ?? 0.80;       // 最大BFI（承压水0.8~0.9，潜水0.5~0.8）
  const area = params?.area ?? 1000;           // 流域面积 (km²)

  const baseflowSeries = new Array(n).fill(0);
  const surfaceSeries = new Array(n).fill(0);

  if (method === 'bfi') {
    // BFI法：滑块最小值法
    const blockSize = 5; // 5天块
    const minValues: number[] = [];

    for (let i = 0; i < n; i += blockSize) {
      const block = dailyFlow.slice(i, Math.min(i + blockSize, n));
      const minVal = Math.min(...block);
      minValues.push(minVal);
    }

    // 平滑并插值
    for (let i = 0; i < n; i++) {
      const blockIdx = Math.floor(i / blockSize);
      const nextBlockIdx = Math.min(blockIdx + 1, minValues.length - 1);
      const fraction = (i % blockSize) / blockSize;
      const bf = minValues[blockIdx] * (1 - fraction) + minValues[nextBlockIdx] * fraction;
      baseflowSeries[i] = Math.min(bf, dailyFlow[i]);
      surfaceSeries[i] = dailyFlow[i] - baseflowSeries[i];
    }
  } else if (method === 'chapman') {
    // Chapman滤波器
    baseflowSeries[0] = dailyFlow[0] * 0.5;
    for (let k = 1; k < n; k++) {
      const bf = alpha * baseflowSeries[k - 1] + (1 - alpha) / 2 * (dailyFlow[k] + dailyFlow[k - 1]);
      baseflowSeries[k] = Math.min(bf, dailyFlow[k]);
      surfaceSeries[k] = dailyFlow[k] - baseflowSeries[k];
    }
  } else {
    // Eckhardt滤波器
    baseflowSeries[0] = dailyFlow[0] * bfiMax;
    for (let k = 1; k < n; k++) {
      const bf = ((1 - bfiMax) * alpha * baseflowSeries[k - 1] + (1 - alpha) * bfiMax * dailyFlow[k]) /
                 (1 - alpha * bfiMax);
      baseflowSeries[k] = Math.min(bf, dailyFlow[k]);
      surfaceSeries[k] = dailyFlow[k] - baseflowSeries[k];
    }
  }

  // 计算总量（m³/s → mm）
  const avgFlow = dailyFlow.reduce((s, v) => s + v, 0) / n;
  const avgBaseflow = baseflowSeries.reduce((s, v) => s + v, 0) / n;


  // 转换为 mm: Q(m³/s) × 86400(s/d) × 365(d) / (Area × 10⁶) × 1000 = mm
  const totalRunoff = (avgFlow * 86400 * 365) / (area * 1e6) * 1000;
  const baseflow = (avgBaseflow * 86400 * 365) / (area * 1e6) * 1000;
  const surfaceRunoff = totalRunoff - baseflow;
  const baseflowIndex = totalRunoff > 0 ? baseflow / totalRunoff : 0;

  // 采样返回（避免数据过多）
  const sampleStep = Math.max(1, Math.floor(n / 60));
  const dailySeries: { day: number; total: number; baseflow: number; surface: number }[] = [];
  for (let i = 0; i < n; i += sampleStep) {
    dailySeries.push({
      day: i + 1,
      total: Number(dailyFlow[i].toFixed(2)),
      baseflow: Number(baseflowSeries[i].toFixed(2)),
      surface: Number(surfaceSeries[i].toFixed(2)),
    });
  }

  const methodLabel = method === 'bfi' ? 'BFI法(滑块最小值)' :
                      method === 'chapman' ? 'Chapman滤波(α=' + alpha + ')' :
                      'Eckhardt滤波(α=' + alpha + ', BFI_max=' + bfiMax + ')';

  return {
    totalRunoff: Number(totalRunoff.toFixed(1)),
    baseflow: Number(baseflow.toFixed(1)),
    surfaceRunoff: Number(surfaceRunoff.toFixed(1)),
    baseflowIndex: Number(baseflowIndex.toFixed(3)),
    method: methodLabel,
    dailySeries,
  };
}
