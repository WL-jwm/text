/**
 * 拆分自 SalineWater.tsx — 物探参数面板（电阻率-矿化度 / 深层水参数）
 */

import { Droplets, AlertTriangle, Waves, BookOpen } from 'lucide-react';
import { TechCard, StatCard, DataSourceNote } from '../../components/UI';
import { resistivityMineralization, deepWaterParameters } from '../../data/hydrogeologyReference';

export function GeophysicalTabPanel() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard title="电性层分区" value={String(resistivityMineralization.length)} unit="级" icon={BookOpen} accent="blue" />
        <StatCard title="深层参数" value={String(deepWaterParameters.length)} unit="地区" icon={Waves} accent="cyan" />
        <StatCard title="淡水阈值" value="<1.2" unit="g/L" icon={Droplets} accent="green" />
        <StatCard title="高矿化度" value=">5" unit="g/L" icon={AlertTriangle} accent="red" />
      </div>

      <TechCard title="视电阻率与矿化度对应关系" icon={BookOpen}>
        <p className="text-[10px] text-gw-muted mb-3">
          物探视电阻率(Ω·m)与地下水矿化度(g/L)的定量关系，用于含水层水质快速判别
        </p>
        <div className="space-y-2">
          {resistivityMineralization.map((r, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-gw-border/30 hover:bg-gw-surface/50">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  r.waterType.includes('淡') ? 'bg-emerald-400' :
                  r.waterType.includes('微') ? 'bg-cyan-400' :
                  r.waterType.includes('半') ? 'bg-amber-400' :
                  r.waterType.includes('咸') && !r.waterType.includes('高') ? 'bg-orange-400' :
                  'bg-red-400'
                }`} />
                <span className="text-xs text-gw-text font-medium">{r.waterType}</span>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="text-gw-muted">ρs <span className="font-mono text-gw-highlight">{r.resistivity}</span> Ω·m</span>
                <span className="text-gw-muted">M <span className="font-mono text-gw-highlight">{r.mineralization}</span> g/L</span>
              </div>
            </div>
          ))}
        </div>
      </TechCard>

      <TechCard title="深层承压水弹性释放参数" icon={Waves}>
        <p className="text-[10px] text-gw-muted mb-3">沧州/衡水/邢台深层承压水越流系统参数</p>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-gw-border">
              <th className="px-3 py-1.5 text-left text-gw-muted font-medium">地区</th>
              <th className="px-3 py-1.5 text-left text-gw-muted font-medium">弹性储存系数(S)</th>
              <th className="px-3 py-1.5 text-left text-gw-muted font-medium">越流系数(B)</th>
              <th className="px-3 py-1.5 text-left text-gw-muted font-medium">越流层厚度(m)</th>
            </tr>
          </thead>
          <tbody>
            {deepWaterParameters.map((d, i) => (
              <tr key={i} className="border-b border-gw-border/50">
                <td className="px-3 py-1.5 text-gw-text">{d.region}</td>
                <td className="px-3 py-1.5 font-mono text-gw-highlight">{d.storageCoeff}</td>
                <td className="px-3 py-1.5 font-mono text-gw-highlight">{d.leakageFactor}</td>
                <td className="px-3 py-1.5 font-mono text-gw-text">{d.leakMin}~{d.leakMax}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </TechCard>

      <DataSourceNote source="《河北省水文地质工程地质》| 物探+深层水参数" version="物探参数" />
    </div>
  );
}
