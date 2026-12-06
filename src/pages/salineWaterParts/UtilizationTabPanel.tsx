/**
 * 拆分自 SalineWater.tsx — 开发利用面板（利用方式 / 适用性 KPI）
 */

import { Droplets, Waves, Fish, Factory } from 'lucide-react';
import { TechCard, StatCard } from '../../components/UI';
import { salineUtilization } from '../../data/salineWater';

export function UtilizationTabPanel() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard title="微咸水灌溉" value="~15" unit="万亩" icon={Droplets} accent="emerald" />
        <StatCard title="工业冷却" value="~0.5" unit="亿m³/a" icon={Factory} accent="blue" />
        <StatCard title="盐业生产" value="~200" unit="万吨/a" icon={Waves} accent="amber" />
        <StatCard title="养殖产值" value="~15" unit="亿元/a" icon={Fish} accent="cyan" />
      </div>

      <TechCard title="咸水综合利用方式">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {salineUtilization.map((u, i) => (
            <div key={i} className="p-3 bg-gw-surface/50 rounded-lg border border-gw-border/30">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-gw-text">{u.use}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400">{u.trend}</span>
              </div>
              <div className="mt-2 space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span className="text-gw-muted">规模</span>
                  <span className="font-mono text-gw-cyan">{u.area || u.quantity} {u.unit}</span>
                </div>
                <p className="text-[10px] text-gw-muted">{u.description}</p>
                <p className="text-[10px] text-gw-highlight">{u.benefit}</p>
              </div>
            </div>
          ))}
        </div>
      </TechCard>

      <TechCard title="微咸水农业灌溉技术要点" badge="节水技术">
        <div className="space-y-2">
          <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">适用范围：</span>矿化度1~3g/L微咸水，可用于耐盐作物灌溉。大于3g/L需与淡水混灌或轮灌。</p>
          <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">适宜作物：</span>棉花、向日葵、甜菜、高粱等耐盐作物可直接灌溉；小麦、玉米需控制灌溉次数和定额。</p>
          <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">灌溉制度：</span>关键期用淡水（播期、苗期），非关键期用咸水；咸淡轮灌（2:1或1:1）；控制灌水定额不超过60m³/亩·次。</p>
          <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">配套措施：</span>深耕松土、覆盖保墒、增施有机肥、秸秆还田、种植绿肥，防止土壤次生盐渍化。</p>
          <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">监测要求：</span>定期监测土壤盐分（0~20cm土层含盐量不超过0.2%）和地下水盐度变化。</p>
        </div>
      </TechCard>
    </div>
  );
}
