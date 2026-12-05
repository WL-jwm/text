import { useTabTransition } from '../hooks/useTabTransition';
import React, { useState, useCallback } from 'react';
import { MapPin, TrendingDown, Leaf, Beaker, Wheat, Layers, BookOpen, Calculator } from 'lucide-react';
import { salineSoilDistribution, salineWheatData } from '../data/salineSoil';
import { StatCard, DataSourceNote } from '../components/UI';
import { CrossLinkPanel } from '../components/CrossLink';
import { SoilSalinizationCalculatorTab } from '../components/saline-soil/SoilSalinizationCalculatorTab';

import { usePageCommons } from '../hooks/usePageCommons'
import { DistributionTabPanel } from './salineSoilParts/DistributionTabPanel';
import { TypesTabPanel } from './salineSoilParts/TypesTabPanel';
import { TreatmentTabPanel } from './salineSoilParts/TreatmentTabPanel';
import { HistoryTabPanel } from './salineSoilParts/HistoryTabPanel';
import { ClassicTabPanel } from './salineSoilParts/ClassicTabPanel';
// 注册报告生成器
const TABS = [
  { key: 'distribution', label: '盐碱地分布', icon: MapPin },
  { key: 'types', label: '分类成因', icon: Beaker },
  { key: 'treatment', label: '防治措施', icon: Leaf },
  { key: 'history', label: '治理成效', icon: TrendingDown },
  { key: 'classic', label: '经典参数', icon: BookOpen },
  { key: 'calculator', label: '盐渍化评价', icon: Calculator },
] as const;

type TabKey = typeof TABS[number]['key'];

export function SalineSoil() {

  usePageCommons({
    pageName: 'saline-soil',
    collector: useCallback(async () => ({ distribution: salineSoilDistribution }), []),
  });

  const [activeTab, setActiveTab] = useTabTransition<TabKey>('distribution');
  const [sortCol, setSortCol] = useState<number | null>(null);
  const [_sortDir, _setSortDir] = useState<'asc' | 'desc'>('desc');


  const _handleSort = (col: number) => {
    if ((sortCol ?? -1) === col) { _setSortDir(d => d === 'asc' ? 'desc' : 'asc'); }
    else { setSortCol(col); _setSortDir('desc'); }
  };

  const totalArea = salineSoilDistribution.reduce((sum, d) => sum + d.totalSalineAlkali, 0);

  // 报告数据预采集（增量缓存）
  return (
    <div className="p-3 md:p-6 max-w-[1440px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gw-text">盐碱土分布与防治</h1>
          <p className="text-xs text-gw-muted mt-1">盐碱地分布、分类成因、治理措施与成效</p>
        </div>
        <span className="px-2 py-1 rounded text-[10px] bg-red-500/15 text-red-400 border border-red-500/20">调查年限型</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
        <StatCard title="盐碱地总面积" value={totalArea.toFixed(1)} unit="万亩" icon={MapPin} accent="red" />
        <StatCard title="旱碱麦面积" value={String(salineWheatData.plantingArea)} unit="万亩" icon={Wheat} accent="amber" />
        <StatCard title="治理减少" value="1093" unit="万亩" icon={TrendingDown} accent="emerald" />
        <StatCard title="涉及地市" value="11" unit="个" icon={Layers} accent="blue" />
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

      {activeTab === 'treatment' && <TreatmentTabPanel />}

      {activeTab === 'history' && <HistoryTabPanel />}

      {activeTab === 'classic' && <ClassicTabPanel />}

      {activeTab === 'calculator' && <SoilSalinizationCalculatorTab />}

      <DataSourceNote source="1999基础文献 + 第三次全国土壤普查(2024) | 第十三章" version="v2.0" />
      <CrossLinkPanel currentPath="/saline-soil" />
    </div>
  );
}
