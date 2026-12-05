/**
 * 拆分自 SalineSoil.tsx — 经典参数面板（出水率/入渗/物探参考）
 */

import { AlertTriangle, Beaker, Layers, BookOpen } from 'lucide-react';
import { TechCard, StatCard, DataSourceNote } from '../../components/UI';
import { specificYieldInfiltration, resistivityMineralization } from '../../data/hydrogeologyReference';

export function ClassicTabPanel() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard title="出水率-厚度关系" value={String(specificYieldInfiltration.thicknessYield.length)} unit="类" icon={BookOpen} accent="blue" />
        <StatCard title="入渗系数分区" value={String(specificYieldInfiltration.regionalParams.length)} unit="区" icon={Layers} accent="cyan" />
        <StatCard title="电性层分级" value={String(resistivityMineralization.length)} unit="级" icon={Beaker} accent="green" />
        <StatCard title="矿化度范围" value="0.3~>5" unit="g/L" icon={AlertTriangle} accent="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TechCard title="出水率与含水层厚度关系" icon={BookOpen}>
          <p className="text-[10px] text-gw-muted mb-3">不同岩性在不同含水层厚度条件下的出水率参考值</p>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gw-border">
                <th className="px-2 py-1.5 text-left text-gw-muted font-medium">岩性</th>
                <th className="px-2 py-1.5 text-left text-gw-muted font-medium">薄层(m)</th>
                <th className="px-2 py-1.5 text-left text-gw-muted font-medium">中层(m)</th>
                <th className="px-2 py-1.5 text-left text-gw-muted font-medium">厚层(m)</th>
              </tr>
            </thead>
            <tbody>
              {specificYieldInfiltration.thicknessYield.map((t, i) => (
                <tr key={i} className="border-b border-gw-border/50">
                  <td className="px-2 py-1 text-gw-text">{t.lithology}</td>
                  <td className="px-2 py-1 font-mono text-gw-highlight">{t.t1}</td>
                  <td className="px-2 py-1 font-mono text-gw-highlight">{t.t2}</td>
                  <td className="px-2 py-1 font-mono text-gw-highlight">{t.t3}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TechCard>

        <TechCard title="降水入渗系数分区参数" icon={Layers}>
          <p className="text-[10px] text-gw-muted mb-3">不同水文地质条件下的降水入渗系数参考值</p>
          <div className="overflow-x-auto max-h-[280px] overflow-y-auto">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-gw-surface z-10">
                <tr className="border-b border-gw-border">
                  <th className="px-2 py-1.5 text-left text-gw-muted font-medium">分区</th>
                  <th className="px-2 py-1.5 text-left text-gw-muted font-medium">岩性</th>
                  <th className="px-2 py-1.5 text-left text-gw-muted font-medium">入渗系数</th>
                </tr>
              </thead>
              <tbody>
                {specificYieldInfiltration.regionalParams.map((r, i: number) => (
                  <tr key={i} className="border-b border-gw-border/50">
                    <td className="px-2 py-1 text-gw-text text-[10px]">{r.zone}</td>
                    <td className="px-2 py-1 text-gw-text">给水度μ={r.sy}</td>
                    <td className="px-2 py-1 font-mono text-gw-highlight">α={r.alpha}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TechCard>
      </div>

      <TechCard title="视电阻率与矿化度关系" icon={Beaker}>
        <p className="text-[10px] text-gw-muted mb-3">物探视电阻率用于判别土壤盐渍化程度与地下水矿化度</p>
        <div className="flex flex-wrap gap-2">
          {resistivityMineralization.map((r, i) => (
            <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gw-border/30 text-xs">
              <div className={`w-2 h-2 rounded-full ${
                r.waterType.includes('淡') ? 'bg-emerald-400' :
                r.waterType.includes('微') ? 'bg-cyan-400' :
                r.waterType.includes('半') ? 'bg-amber-400' :
                r.waterType.includes('咸') && !r.waterType.includes('高') ? 'bg-orange-400' : 'bg-red-400'
              }`} />
              <span className="text-gw-text">{r.waterType}</span>
              <span className="font-mono text-gw-highlight">{r.resistivity}Ω·m / {r.mineralization}g/L</span>
            </div>
          ))}
        </div>
      </TechCard>

      <DataSourceNote source="《河北省水文地质工程地质》| 出水率+入渗系数+物探参数" version="经典参数" />
    </div>
  );
}
