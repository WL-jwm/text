/**
 * 拆分自 SalineWater.tsx — 界面变化面板（咸淡界面埋深趋势）
 */

import { useMemo } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area } from 'recharts';
import { Droplets, AlertTriangle, TrendingDown, TrendingUp } from 'lucide-react';
import { TechCard, StatCard, TechTable, ChartTooltip } from '../../components/UI';
import { interfaceChange } from '../../data/salineWater';
import { LazyChartCard } from '../../components/LazyChartCard';

export function InterfaceTabPanel() {
  const interfaceLineData = useMemo(() => interfaceChange.map(ic => ({
    name: ic.period,
    minD: parseFloat(ic.interfaceDepth.split('~')[0]) || 50,
    maxD: parseFloat(ic.interfaceDepth.split('~')[1]) || 100,
  })), []);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard title="当前界面深度" value="60~90" unit="m" icon={TrendingDown} accent="blue" />
        <StatCard title="最深下移" value="80~120" unit="m(2000s)" icon={AlertTriangle} accent="red" />
        <StatCard title="恢复趋势" value="回升" unit="持续" icon={TrendingUp} accent="emerald" />
        <StatCard title="驱动因素" value="超采治理" unit="南水北调" icon={Droplets} accent="cyan" />
      </div>

      <LazyChartCard title="咸淡水界面深度变化趋势" className="scan-line" height={280}>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={interfaceLineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4d" />
            <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
            <YAxis stroke="#64748b" fontSize={10} label={{ value: '界面深度(m)', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#64748b' }} domain={[0, 140]} />
            <Tooltip content={<ChartTooltip title="数据" />} />
            <Legend wrapperStyle={{ fontSize: 10 }} />
            <Area type="monotone" dataKey="maxD" name="界面最大深度" stroke="#ef4444" fill="#ef4444" fillOpacity={0.15} />
            <Area type="monotone" dataKey="minD" name="界面最小深度" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.15} />
          </AreaChart>
        </ResponsiveContainer>
      </LazyChartCard>

      <TechCard title="咸淡水界面变化历史">
        <TechTable headers={['时期', '界面深度(m)', '趋势', '说明']}
          rows={interfaceChange.map(ic => [ic.period, ic.interfaceDepth, ic.trend, ic.description])}
      />
      </TechCard>

      <TechCard title="超采治理与界面恢复分析" badge="治理成效">
        <div className="space-y-2">
          <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">界面下移机理：</span>深层地下水超采导致含水层水头大幅下降，咸水区与淡水区之间压力平衡被打破，矿化度较高的水向淡水区运移，表现为界面整体下移。1970s-2000s为下移最剧烈阶段。</p>
          <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">恢复机制：</span>2015年南水北调中线通水后，受水区（沧州、衡水、邢台、廊坊等）深层水开采量大幅压减，含水层水头回升，咸淡水界面开始上移恢复。</p>
          <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">治理成效：</span>河北省地下水超采综合治理实施以来，深层漏斗面积持续缩减。2024年监测显示，沧州/衡水深层水位较2015年累计回升10~25m，咸淡水界面恢复明显。</p>
          <p className="text-xs text-gw-muted"><span className="text-gw-text font-semibold">残余风险：</span>历史上长期咸化可能造成含水层介质阳离子交换和矿物溶蚀，淡水恢复后水质改善存在滞后效应。需要持续监测。</p>
        </div>
      </TechCard>
    </div>
  );
}
