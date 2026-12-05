/**
 * 拆分自 gwSwAlgorithms.ts — 交互类型判定与综合分析
 */
import type { RiverPoint, ExchangeFluxResult, InteractionClassification, InteractionType, ComprehensiveInteractionResult } from './gwSwTypes';
import { calcBaseflowSeparation } from './gwSwBaseflow';
import { calcExchangeFlux, calcHyporheicExchange } from './gwSwExchange';

// ── 4. 交互类型判定 ──


export function classifyInteraction(
  exchange: ExchangeFluxResult,
  _riverPoints: RiverPoint[],
): InteractionClassification {
  const type = exchange.fluxDirection;

  const classifications: Record<InteractionType, InteractionClassification> = {
    gaining: {
      type: 'gaining',
      description: '增益型河流（地下水排泄到河流）',
      characteristics: [
        '河水位低于近岸地下水位',
        '河流流量沿程增加',
        '枯水期仍有基流维持',
        '河水化学成分受地下水影响显著',
      ],
      ecologicalImplications: '地下水为河流提供稳定的基流补给，维持枯水期生态需水，水质受地下水化学特征影响',
      managementSuggestions: [
        '保护河岸带补给区，限制开采近岸地下水',
        '监测地下水水质，防止污染物流入河流',
        '枯水期优先保障生态基流',
        '建立河岸带缓冲区(50-100m)',
      ],
    },
    losing: {
      type: 'losing',
      description: '失水型河流（河水补给地下水）',
      characteristics: [
        '河水位高于近岸地下水位',
        '河流流量沿程减少',
        '河岸带形成含水层补给带',
        '洪水期补给量显著增加',
      ],
      ecologicalImplications: '河流补给地下水，可能形成河岸带含水层，是地下水的重要补给来源，需关注河水水质对地下水的影响',
      managementSuggestions: [
        '保护河流水质，防止污染物下渗补给地下水',
        '合理利用河岸带补给功能，建设人工补给设施',
        '洪水期加强水质监测',
        '控制河道采砂，保护河床沉积层',
      ],
    },
    'flow-through': {
      type: 'flow-through',
      description: '穿越型河流（交换方向季节性交替）',
      characteristics: [
        '河水位与地下水位季节性交替',
        '丰水期河水补给地下水，枯水期反向',
        '交换方向受降雨和开采影响',
        '河岸带水文过程复杂',
      ],
      ecologicalImplications: '交换方向季节性转换，河岸带生态系统适应性强，生物多样性通常较高',
      managementSuggestions: [
        '分季节制定管理策略',
        '丰水期关注河水水质保护，枯水期关注地下水开采',
        '建立动态监测系统',
        '保护河岸带湿地生态系统',
      ],
    },
    perched: {
      type: 'perched',
      description: '悬托型河流（河床高于地下水位）',
      characteristics: [
        '河床底板高于区域地下水位',
        '河水通过河床沉积物下渗',
        '地下水与河流水力联系不直接',
        '常出现在山前冲洪积扇上段',
      ],
      ecologicalImplications: '河流通过河床渗漏补给地下水，是地下水的重要补给途径，河水水质直接影响地下水',
      managementSuggestions: [
        '重点保护河床渗漏区水质',
        '合理规划河床开采活动',
        '建立河水-地下水联合监测',
        '丰水期充分利用渗漏补给',
      ],
    },
  };

  return classifications[type];
}

// ── 综合分析 ──


export function calcComprehensiveInteraction(
  dailyFlow: number[],
  riverPoints: RiverPoint[],
  segmentLength: number,
  area: number,
  hyporheicParams?: {
    riverTempAmplitude: number;
    sedimentTempAmplitude: number;
    sedimentDepth: number;
    period: number;
    sedimentPorosity: number;
    thermalConductivity: number;
    heatCapacity: number;
  },
): ComprehensiveInteractionResult {
  const baseflow = calcBaseflowSeparation(dailyFlow, 'eckhardt', { area });
  const exchange = calcExchangeFlux(riverPoints, segmentLength);
  const classification = classifyInteraction(exchange, riverPoints);

  const hyporheic = hyporheicParams
    ? calcHyporheicExchange(
        hyporheicParams.riverTempAmplitude,
        hyporheicParams.sedimentTempAmplitude,
        hyporheicParams.sedimentDepth,
        hyporheicParams.period,
        hyporheicParams.sedimentPorosity,
        hyporheicParams.thermalConductivity,
        hyporheicParams.heatCapacity,
      )
    : calcHyporheicExchange(5.0, 2.5, 0.3, 24, 0.3, 2.0, 2.5e6); // 默认值

  // 年水量平衡
  const baseflowContribution = exchange.totalExfiltration * 365; // m³/a
  const riverSeepage = exchange.totalInfiltration * 365; // m³/a
  const groundwaterDischarge = baseflowContribution;
  const netExchange = (exchange.netExchange) * 365;

  return {
    baseflow,
    exchange,
    hyporheic,
    classification,
    annualWaterBudget: {
      baseflowContribution: Number(baseflowContribution.toFixed(0)),
      riverSeepage: Number(riverSeepage.toFixed(0)),
      groundwaterDischarge: Number(groundwaterDischarge.toFixed(0)),
      netExchange: Number(netExchange.toFixed(0)),
    },
  };
}
