/**
 * 拆分自 SalineSoil.tsx — 防治措施面板（措施表 / 分区治理 / 案例）
 */

import { TechCard, TechTable } from '../../components/UI';
import { salineSoilMeasures, salineSoilZoning, salineSoilCaseStudies } from '../../data/salineSoil';

export function TreatmentTabPanel() {
  return (
    <div className="space-y-4">
      <TechCard title="分区治理策略" badge="因地制宜">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {salineSoilZoning.map((z, i) => (
            <div key={i} className="p-3 bg-gw-surface/50 rounded-lg border border-gw-border/30">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-gw-text">{z.zone}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${z.priority === '高' ? 'bg-red-500/15 text-red-400' : z.priority === '中' ? 'bg-amber-500/15 text-amber-400' : 'bg-blue-500/15 text-blue-400'}`}>优先级: {z.priority}</span>
              </div>
              <p className="text-[10px] text-gw-muted mt-1">{z.area} | {z.cities}</p>
              <p className="text-[10px] text-gw-muted">主要问题: {z.mainIssue}</p>
              <p className="text-[10px] text-gw-highlight">策略: {z.strategy}</p>
              <p className="text-[10px] text-gw-cyan">关键技术: {z.keyTech}</p>
            </div>
          ))}
        </div>
      </TechCard>

      <TechCard title="防治措施对比">
        <TechTable headers={['措施', '描述', '效果', '成本', '周期', '适用类型']}
          rows={salineSoilMeasures.map(m => [m.measure, m.description, m.effectiveness, m.cost, m.cycle, m.suitableTypes])}
      />
      </TechCard>

      <TechCard title="典型治理案例" badge="成效验证">
        <TechTable headers={['案例', '位置', '面积', '原始含盐', '现状含盐', '周期', '措施', '成效']}
          rows={salineSoilCaseStudies.map(c => [c.name, c.location, c.area, c.originalSalinity, c.currentSalinity, c.period, c.measures, c.result])}
      />
      </TechCard>
    </div>
  );
}
