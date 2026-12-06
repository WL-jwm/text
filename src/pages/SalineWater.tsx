import { useTabTransition } from '../hooks/useTabTransition';
import React, { useCallback } from 'react';
import { Droplets, MapPin, AlertTriangle, TrendingUp, Waves, Factory, BookOpen } from 'lucide-react';
import { salineDistribution } from '../data/salineWater';
import { StatCard, DataSourceNote } from '../components/UI';
import { CrossLinkPanel } from '../components/CrossLink';
import { IntrusionRiskTab } from '../components/saline-water/IntrusionRiskTab';
import { DistributionTabPanel } from './salineWaterParts/DistributionTabPanel';
import { TypesTabPanel } from './salineWaterParts/TypesTabPanel';
import { UtilizationTabPanel } from './salineWaterParts/UtilizationTabPanel';
import { InterfaceTabPanel } from './salineWaterParts/InterfaceTabPanel';
import { GeophysicalTabPanel } from './salineWaterParts/GeophysicalTabPanel';

import { usePageCommons } from '../hooks/usePageCommons'
// 注册报告生成器
const TABS = [
  { key: 'distribution', label: '咸水分布', icon: MapPin },
  { key: 'types', label: '类型分区', icon: Droplets },
  { key: 'utilization', label: '开发利用', icon: Factory },
  { key: 'interface', label: '界面变化', icon: AlertTriangle },
  { key: 'geophysical', label: '物探参数', icon: BookOpen },
  { key: 'intrusion', label: '入侵风险', icon: AlertTriangle },
] as const;

type TabKey = typeof TABS[number]['key'];

export function SalineWater() {

  usePageCommons({
    pageName: 'saline-water',
    collector: useCallback(async () => ({ salineWaterOverview: { totalArea: 40000, totalStorage: "1793.85" }, salineDistribution }), []),
  });

  const [activeTab, setActiveTab] = useTabTransition<TabKey>('distribution');
  const totalSalineArea = salineDistribution.reduce((sum, d) => sum + d.salineArea, 0);
  const affectedCities = salineDistribution.filter(d => d.salineArea > 0).length;

  // 报告数据预采集（增量缓存）
  return (
    <div className="p-3 md:p-6 max-w-[1440px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gw-text">咸水分布与利用</h1>
          <p className="text-xs text-gw-muted mt-1">咸水空间分布、矿化度分区与开发利用现状</p>
        </div>
        <span className="px-2 py-1 rounded text-[10px] bg-red-500/15 text-red-400 border border-red-500/20">调查年限型</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
        <StatCard title="咸水总面积" value={(totalSalineArea / 10000).toFixed(4)} unit="万km²" icon={Waves} accent="red" />
        <StatCard title="涉及地市" value={String(affectedCities)} unit="个" icon={MapPin} accent="amber" />
        <StatCard title="微咸水可利用" value="~15" unit="万亩" icon={Droplets} accent="blue" />
        <StatCard title="淡水占比" value="64.9" unit="%" icon={TrendingUp} accent="emerald" />
      </div>

      <div className="flex gap-1 bg-gw-surface rounded-lg p-1 overflow-x-auto scrollbar-none">
        {TABS.map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs transition-all ${activeTab === tab.key ? 'bg-gw-blue/20 text-gw-highlight border border-gw-blue/30' : 'text-gw-muted hover:text-gw-text'}`}>
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'distribution' && <DistributionTabPanel />}

      {activeTab === 'types' && <TypesTabPanel />}

      {activeTab === 'utilization' && <UtilizationTabPanel />}

      {activeTab === 'interface' && <InterfaceTabPanel />}

{activeTab === 'intrusion' && <IntrusionRiskTab />}

      {activeTab === 'geophysical' && <GeophysicalTabPanel />}

      <DataSourceNote source="1999基础文献 + 2024河北省水资源公报 | 第十二章" version="v2.0" />
      <CrossLinkPanel currentPath="/saline-water" />
    </div>
  );
}
