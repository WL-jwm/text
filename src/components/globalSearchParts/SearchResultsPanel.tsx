/**
 * 拆分自 GlobalSearchEnhanced.tsx — 搜索结果面板（分类过滤 / 分组列表 / 统计栏）
 */

import { CornerDownLeft, Filter, ExternalLink } from 'lucide-react';
import { CATEGORY_ICONS, CATEGORY_COLORS } from '../searchConstants';
import type { SearchController } from '../useGlobalSearch';

interface SearchResultsPanelProps {
  search: SearchController;
}

export function SearchResultsPanel({ search }: SearchResultsPanelProps) {
  const {
    query, results, open, activeIndex, activeCategory, setActiveCategory, cacheHit, searchCount,
    resultsRef, categoryCounts, groupedResults, navigateTo, highlightText, getFlatResults,
  } = search;

  return (
    <>
    {/* ═══════ 搜索结果面板 ═══════ */}
    {open && results.length > 0 && (
      <div className="absolute top-full mt-1 left-0 right-0 bg-gw-card border border-gw-border rounded-lg shadow-xl z-50 overflow-hidden max-h-[70vh] flex flex-col">
        {/* 顶部栏：结果计数 + 分类过滤 + 搜索信息 */}
        <div className="px-3 py-1.5 border-b border-gw-border/40 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[9px] text-gw-muted/40">
              {results.length} 个结果
              {activeCategory && <span className="text-gw-cyan"> · 筛选: {activeCategory}</span>}
            </span>
            {cacheHit && (
              <span className="text-[8px] px-1 py-0.5 rounded bg-emerald-500/10 text-emerald-400/60 border border-emerald-500/20">缓存命中</span>
            )}
          </div>
          <div className="flex items-center gap-2 text-[9px] text-gw-muted/30">
            <span className="flex items-center gap-0.5"><CornerDownLeft size={9} /> 选择</span>
            <span>↑↓ 导航</span>
            <span>Esc 关闭</span>
          </div>
        </div>

        {/* 分类标签 */}
        {Object.keys(categoryCounts).length > 1 && (
          <div className="px-2 py-1.5 border-b border-gw-border/20 flex flex-wrap gap-1">
            <button onClick={() => setActiveCategory(null)}
              className={'px-2 py-0.5 rounded text-[9px] transition-all ' +
                (!activeCategory ? 'bg-gw-blue/20 text-gw-highlight border border-gw-blue/30' : 'text-gw-muted hover:text-gw-text border border-transparent')
              }>
              全部
            </button>
            {Object.entries(categoryCounts).map(function(entry) {
              const cat = entry[0], count = entry[1];
              return (
                <button key={cat} onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                  className={'px-2 py-0.5 rounded text-[9px] transition-all flex items-center gap-1 ' +
                    (activeCategory === cat
                      ? 'bg-gw-blue/20 text-gw-highlight border border-gw-blue/30'
                      : 'text-gw-muted hover:text-gw-text border border-transparent')
                  }>
                  {CATEGORY_ICONS[cat] || <Filter size={10} />}
                  {cat}
                  <span className="text-[8px] opacity-60">({count})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* 结果列表 */}
        <div ref={resultsRef} className="overflow-y-auto flex-1 scrollbar-thin">
          {Object.entries(groupedResults).map(function(entry) {
            const category = entry[0], items = entry[1];
            return (
              <div key={category}>
                {/* 分类标题（仅非筛选模式） */}
                {!activeCategory && (
                  <div className="px-3 py-1 bg-gw-surface/40 flex items-center gap-1.5 border-b border-gw-border/10">
                    {CATEGORY_ICONS[category] || <Filter size={10} />}
                    <span className="text-[9px] font-semibold text-gw-muted/60">{category}</span>
                    <span className="text-[8px] text-gw-muted/30">({items.length})</span>
                  </div>
                )}
                {items.map(function(r) {
                  const flatResults = getFlatResults();
                  const globalIdx = flatResults.indexOf(r);
                  return (
                    <button key={r.id} data-result-index={globalIdx}
                      role="option" aria-selected={globalIdx === activeIndex}
                      onClick={() => navigateTo(r)}
                      className={'w-full px-3 py-2 flex items-center gap-3 transition-colors text-left border-b border-gw-border/10 last:border-0 ' +
                        (globalIdx === activeIndex ? 'bg-gw-blue/10 border-l-2 border-gw-blue' : 'hover:bg-gw-surface/60 border-l-2 border-transparent')
                      }>
                      {/* 分类色标 */}
                      <span className="w-1 h-8 rounded-full flex-shrink-0"
                        style={{ backgroundColor: CATEGORY_COLORS[r.category] || '#64748b' }} />
                      {/* 内容 */}
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-gw-text truncate">{highlightText(r.title, query)}</div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[9px] px-1 py-0.5 rounded"
                            style={{
                              backgroundColor: (CATEGORY_COLORS[r.category] || '#64748b') + '15',
                              color: CATEGORY_COLORS[r.category] || '#64748b',
                            }}>
                            {highlightText(r.category, query)}
                          </span>
                          {r.keywords && (
                            <span className="text-[9px] text-gw-muted/50 truncate">{highlightText(r.keywords, query)}</span>
                          )}
                        </div>
                      </div>
                      <ExternalLink size={12} className="text-gw-muted/20 flex-shrink-0" />
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* 底部统计栏 */}
        <div className="px-3 py-1.5 border-t border-gw-border/20 flex items-center justify-between bg-gw-surface/30">
          <span className="text-[8px] text-gw-muted/30">
            共 {results.length} 条 · {Object.keys(categoryCounts).length} 个分类
          </span>
          <span className="text-[8px] text-gw-muted/20">
            本次会话搜索 {searchCount} 次
          </span>
        </div>
      </div>
    )}
    </>
  );
}
