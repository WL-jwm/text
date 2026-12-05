/**
 * 拆分自 gwSwAlgorithms.ts — 交换通量估算与河岸带（潜流带）温度示踪分析
 */
import type { RiverPoint, ExchangeFluxResult, HyporheicResult, InteractionType } from './gwSwTypes';

// ── 2. 交换通量估算 ──

/**
 * 基于Darcy定律计算河岸带地下水-地表水交换通量
 *
 * Q = K' × W × L × (h_river - h_gw) / b'
 *
 * 其中 K' 为河床渗透系数, W 为河流宽度, L 为河段长度,
 * h_river 为河水位, h_gw 为地下水水位, b' 为河床沉积物厚度
 */

export function calcExchangeFlux(riverPoints: RiverPoint[], segmentLength: number): ExchangeFluxResult {
  const points = riverPoints.map(rp => {
    const hydraulicGradient = (rp.riverStage - rp.groundwaterHead) / rp.riverbedThickness;
    const fluxPerArea = rp.riverbedK * hydraulicGradient; // m/d
    const flux = fluxPerArea * rp.riverWidth * segmentLength; // m³/d

    const direction: 'infiltration' | 'exfiltration' =
      rp.riverStage > rp.groundwaterHead ? 'infiltration' : 'exfiltration';

    return {
      id: rp.id,
      name: rp.name,
      hydraulicGradient: Number(hydraulicGradient.toFixed(5)),
      flux: Number(flux.toFixed(1)),
      fluxPerArea: Number(fluxPerArea.toFixed(5)),
      direction,
    };
  });

  const totalInfiltration = points
    .filter(p => p.direction === 'infiltration')
    .reduce((s, p) => s + p.flux, 0);
  const totalExfiltration = points
    .filter(p => p.direction === 'exfiltration')
    .reduce((s, p) => s + Math.abs(p.flux), 0);
  const netExchange = totalInfiltration - totalExfiltration;
  const totalExchange = totalInfiltration + totalExfiltration;
  const exchangePerMeter = totalExchange / (riverPoints.length * segmentLength);

  // 交互类型判定
  let fluxDirection: InteractionType;
  if (totalExfiltration > totalInfiltration * 3) {
    fluxDirection = 'gaining'; // 地下水补给河流（增益河）
  } else if (totalInfiltration > totalExfiltration * 3) {
    fluxDirection = 'losing'; // 河流补给地下水（失水河）
  } else if (Math.abs(netExchange) < totalExchange * 0.1) {
    fluxDirection = 'flow-through'; // 穿越型
  } else {
    fluxDirection = totalInfiltration > totalExfiltration ? 'losing' : 'gaining';
  }

  return {
    totalExchange: Number(totalExchange.toFixed(1)),
    exchangePerMeter: Number(exchangePerMeter.toFixed(3)),
    fluxDirection,
    points,
    totalInfiltration: Number(totalInfiltration.toFixed(1)),
    totalExfiltration: Number(totalExfiltration.toFixed(1)),
    netExchange: Number(netExchange.toFixed(1)),
  };
}

// ── 3. 河岸带分析 ──

/**
 * 温度示踪法分析河岸带交换
 *
 * 原理：河流温度日/季节波动在沉积物中衰减
 * 振幅比: A(z)/A(0) = exp(-z/d)
 * 相位滞后: Δφ = z/d
 * 其中 d = sqrt(2*α/ω) 为阻尼深度, ω = 2π/T 为角频率
 *
 * 热扩散方程: ∂T/∂t = α * ∂²T/∂z²
 */

export function calcHyporheicExchange(
  riverTempAmplitude: number,   // 河流温度日振幅 (℃)
  sedimentTempAmplitude: number, // 沉积物中温度振幅 (℃)
  sedimentDepth: number,         // 测量深度 (m)
  period: number,                // 温度波动周期 (h)，日波动=24
  sedimentPorosity: number,      // 沉积物孔隙度
  thermalConductivity: number,   // 沉积物热导率 (W/m/℃)
  heatCapacity: number,          // 体积热容 (J/m³/℃)
): HyporheicResult {
  // 热扩散系数
  const thermalDiffusivity = thermalConductivity / heatCapacity; // m²/s

  // 角频率
  const omega = (2 * Math.PI) / (period * 3600); // rad/s

  // 阻尼深度
  const dampingDepth = Math.sqrt(2 * thermalDiffusivity / omega); // m

  // 振幅衰减比
  const amplitudeRatio = sedimentTempAmplitude / riverTempAmplitude;

  // 相位滞后
  const phaseShift = sedimentDepth / dampingDepth * (period / (2 * Math.PI)); // h

  // 基于振幅衰减推断地下水流速
  // Hatch (2006): v = (α_th / z) * ln(A0/Az) (简化)
  // 正值=下行流(河流→地下水), 负值=上行流
  const verticalFlux = sedimentDepth > 0
    ? (thermalDiffusivity * 86400 / sedimentDepth) * Math.log(riverTempAmplitude / Math.max(sedimentTempAmplitude, 0.01))
    : 0;

  // 河岸带宽度（基于交换速率和达西流速）
  const exchangeRate = Math.abs(verticalFlux);
  const residenceTime = sedimentDepth > 0 && exchangeRate > 0
    ? (sedimentDepth / exchangeRate) * 24  // h
    : 0;

  // 河岸带宽度估算（简化：基于水平渗透系数和梯度）
  const hyporheicZoneWidth = Math.sqrt(dampingDepth * 100); // 简化估算

  return {
    hyporheicZoneWidth: Number(hyporheicZoneWidth.toFixed(2)),
    exchangeRate: Number(exchangeRate.toFixed(6)),
    residenceTime: Number(residenceTime.toFixed(1)),
    amplitudeRatio: Number(amplitudeRatio.toFixed(3)),
    phaseShift: Number(phaseShift.toFixed(2)),
    thermalDiffusivity: Number(thermalDiffusivity.toExponential(3)),
    dampingDepth: Number(dampingDepth.toFixed(3)),
  };
}
