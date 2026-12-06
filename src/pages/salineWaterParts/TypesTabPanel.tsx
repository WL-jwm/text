/**
 * 拆分自 SalineWater.tsx — 类型分区面板（矿化度饼图 / 分区概况）
 */

import { useMemo } from 'react';
import { Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Droplets, AlertTriangle, Waves } from 'lucide-react';
import { TechCard, StatCard, ChartTooltip } from '../../components/UI';
import { salineTypes } from '../../data/salineWater';
import { LazyChartCard } from '../../components/LazyChartCard';

export function TypesTabPanel() {
  const typePie = useMemo(() => salineTypes.filter(t => Number(t.area) > 100).map(t => ({ name: t.type, value: parseFloat(String(t.area).replace(/[^0-9.]/g, "")) || 0, color: t.color })), []);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard title="淡水区" value="57,833" unit="km²" icon={Droplets} accent="blue" />
        <StatCard title="微咸水" value="10,354" unit="km²" icon={Waves} accent="cyan" />
        <StatCard title="半咸水" value="7,289" unit="km²" icon={Waves} accent="amber" />
        <StatCard title="咸水以上" value="13,525" unit="km²" icon={AlertTriangle} accent="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <LazyChartCard title="矿化度类型面积分布" className="scan-line" height={280}>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={typePie} cx="50%" cy="50%" innerRadius={45} outerRadius={85} paddingAngle={2} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {typePie.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip content={<ChartTooltip unit="km²" title="面积数据" />} />
            </PieChart>
          </ResponsiveContainer>
        </LazyChartCard>
        <TechCard title="矿化度分级标准">
          <div className="space-y-2">
            {salineTypes.map((t, i) => (
              <div key={i} className="flex items-center gap-3 p-2 bg-gw-surface/50 rounded-lg border border-gw-border/30">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: t.color }} />
                <div className="flex-1">
                  <span className="text-xs font-semibold text-gw-text">{t.type}</span>
                  <span className="text-[10px] text-gw-muted ml-2">{t.salinityRange}{t.unit}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono text-gw-cyan">{t.area.toLocaleString()}</span>
                  <span className="text-[10px] text-gw-muted ml-1">km²</span>
                </div>
                <span className="text-[10px] text-gw-muted">{t.proportion}</span>
              </div>
            ))}
          </div>
        </TechCard>
      </div>

      <TechCard title="咸水水平分带规律" badge="空间分布">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 bg-gw-surface/50 rounded-lg border border-gw-border/30">
            <p className="text-xs font-semibold text-gw-text">山前淡水带</p>
            <p className="text-[10px] text-gw-muted mt-1">太行山/燕山山前冲洪积扇区，地下水矿化度小于1g/L，水质优良。石家庄、保定、邯郸、张家口、承德5市全域为淡水区。</p>
            <p className="text-[10px] text-gw-highlight mt-1">特征: 补给条件好，水交替积极</p>
          </div>
          <div className="p-3 bg-gw-surface/50 rounded-lg border border-gw-border/30">
            <p className="text-xs font-semibold text-gw-text">中部咸淡水交错带</p>
            <p className="text-[10px] text-gw-muted mt-1">石德线以东至滨海过渡区，浅层淡水与咸水交错分布。矿化度1~5g/L，唐山、廊坊、邢台东部、衡水、沧州西部。垂向上淡水-咸水-淡水三层结构。</p>
            <p className="text-[10px] text-gw-highlight mt-1">特征: 咸淡水界面复杂，开采需注意防咸化</p>
          </div>
          <div className="p-3 bg-gw-surface/50 rounded-lg border border-gw-border/30">
            <p className="text-xs font-semibold text-gw-text">滨海全咸水带</p>
            <p className="text-[10px] text-gw-muted mt-1">渤海湾沿岸地带，矿化度5~50g/L以上，局部超过海水盐度。沧州东部、唐山南部沿海。仅深层200m以下有承压淡水。历史上多次海侵影响。</p>
            <p className="text-[10px] text-gw-highlight mt-1">特征: 淡水资源极匮乏，依赖外调水</p>
          </div>
        </div>
      </TechCard>
    </div>
  );
}
