/**
 * 拆分自 GlobalSearchEnhanced.tsx — 搜索历史面板（历史条目 + 热门搜索）
 */

import { Clock, Trash2, TrendingUp } from 'lucide-react';
import { HOT_SEARCHES } from '../searchConstants';
import type { SearchController } from '../useGlobalSearch';

interface SearchHistoryPanelProps {
  search: SearchController;
}

export function SearchHistoryPanel({ search }: SearchHistoryPanelProps) {
  const { activeIndex, searchHistory, showHistory, open, handleClearHistory, handleHistoryClick } = search;

  return (
    <>
    {/* ═══════ 搜索历史面板 ═══════ */}
    {showHistory && !open && (
      <div className="absolute top-full mt-1 left-0 right-0 bg-gw-card border border-gw-border rounded-lg shadow-xl z-50 overflow-hidden">
        {/* 历史条目 */}
        <div className="px-3 py-2 border-b border-gw-border/30 flex items-center justify-between">
          <span className="text-[9px] text-gw-muted/50 flex items-center gap-1">
            <Clock size={10} /> 搜索历史 ({searchHistory.length})
          </span>
          {searchHistory.length > 0 && (
            <button onClick={handleClearHistory}
              className="text-[9px] text-gw-muted/30 hover:text-red-400 flex items-center gap-0.5 transition-colors">
              <Trash2 size={9} /> 清空
            </button>
          )}
        </div>

        {searchHistory.length > 0 ? (
          <div className="max-h-48 overflow-y-auto scrollbar-thin">
            {searchHistory.map((kw, idx) => (
              <button key={kw}
                data-result-index={idx}
                onClick={() => handleHistoryClick(kw)}
                className={'w-full px-3 py-1.5 flex items-center gap-2 text-left transition-colors border-b border-gw-border/10 last:border-0 ' +
                  (idx === activeIndex ? 'bg-gw-blue/10 border-l-2 border-gw-blue' : 'hover:bg-gw-surface/60 border-l-2 border-transparent')
                }>
                <Clock size={10} className="text-gw-muted/30 flex-shrink-0" />
                <span className="text-xs text-gw-text flex-1 truncate">{kw}</span>
                <span className="text-[8px] text-gw-muted/20">搜索</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="px-3 py-4 text-center">
            <Clock size={16} className="mx-auto mb-1 text-gw-muted/20" />
            <p className="text-[10px] text-gw-muted/40">暂无搜索历史</p>
          </div>
        )}

        {/* 热门搜索 */}
        <div className="border-t border-gw-border/20 px-3 py-2">
          <p className="text-[9px] text-gw-muted/50 flex items-center gap-1 mb-1.5">
            <TrendingUp size={10} /> 热门搜索
          </p>
          <div className="flex flex-wrap gap-1">
            {HOT_SEARCHES.slice(0, 12).map(kw => (
              <button key={kw}
                onClick={() => handleHistoryClick(kw)}
                className="px-1.5 py-0.5 rounded text-[9px] text-gw-muted/60 bg-gw-surface/40 border border-gw-border/20 hover:text-gw-text hover:border-gw-border/40 transition-colors">
                {kw}
              </button>
            ))}
          </div>
        </div>
      </div>
    )}
    </>
  );
}
