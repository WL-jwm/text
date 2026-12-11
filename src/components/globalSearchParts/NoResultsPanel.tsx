/**
 * 拆分自 GlobalSearchEnhanced.tsx — 无结果提示面板（含热门搜索快速入口）
 */

import { Search } from 'lucide-react';
import { HOT_SEARCHES } from '../searchConstants';
import type { SearchController } from '../useGlobalSearch';

interface NoResultsPanelProps {
  search: SearchController;
}

export function NoResultsPanel({ search }: NoResultsPanelProps) {
  const { query, results, open, loading, doSearch } = search;

  return (
    <>
    {/* 无结果提示 */}
    {open && query.length > 0 && results.length === 0 && !loading && (
      <div className="absolute top-full mt-1 left-0 right-0 bg-gw-card border border-gw-border rounded-lg shadow-xl z-50 p-6 text-center">
        <Search size={24} className="mx-auto mb-2 text-gw-muted/20" />
        <p className="text-xs text-gw-muted/50">
          未找到与 &quot;<span className="text-gw-muted">{query}</span>&quot; 相关的结果
        </p>
        <p className="text-[10px] text-gw-muted/30 mt-1">试试其他关键词，或浏览热门搜索</p>
        {/* 热门搜索快速入口 */}
        <div className="mt-3 flex flex-wrap gap-1 justify-center">
          {HOT_SEARCHES.slice(0, 6).map(kw => (
            <button key={kw}
              onClick={() => doSearch(kw)}
              className="px-2 py-0.5 rounded text-[9px] text-gw-muted/50 bg-gw-surface/40 border border-gw-border/20 hover:text-gw-text hover:border-gw-border/40 transition-colors">
              {kw}
            </button>
          ))}
        </div>
      </div>
    )}
    </>
  );
}
