/**
 * 拆分自 GlobalSearchEnhanced.tsx — 移动端全屏搜索覆盖层
 */

import {
  Search, X, Clock, RotateCcw, Trash2, ExternalLink, Database,
} from 'lucide-react';
import { clearHistory } from '../searchHistory';
import { CATEGORY_ICONS, HOT_SEARCHES } from '../searchConstants';
import type { SearchController } from '../useGlobalSearch';

interface MobileSearchOverlayProps {
  search: SearchController;
}

export function MobileSearchOverlay({ search }: MobileSearchOverlayProps) {
  const {
    query, setQuery, results, setResults, open, activeIndex,
    searchHistory, setSearchHistory, showHistory, setShowHistory,
    mobileSearchOpen, setMobileSearchOpen, inputRef, doSearch, navigateTo, highlightText,
  } = search;

  return (
    <>
    {/* 移动端全屏搜索覆盖层 - 复用桌面搜索面板 */}
    {mobileSearchOpen && (
      <div className="fixed inset-0 z-[100] md:hidden" role="dialog" aria-modal="true" aria-label="搜索">
        <div className="absolute inset-0 bg-gw-deep/95 backdrop-blur-md" onClick={() => setMobileSearchOpen(false)} />
        <div className="relative z-10 p-4 pt-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gw-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => doSearch(e.target.value)}
                placeholder="搜索参数、区域、指标..."
                className="w-full h-10 pl-9 pr-8 rounded-xl bg-gw-surface border border-gw-border text-sm text-gw-text placeholder:text-gw-muted/50 outline-none focus:border-gw-blue/50 transition-colors"
                autoFocus
              />
              {query && (
                <button onClick={() => { setQuery(''); setResults([]); inputRef.current?.focus(); }} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gw-muted hover:text-gw-text">
                  <X size={14} />
                </button>
              )}
            </div>
            <button onClick={() => { setMobileSearchOpen(false); setQuery(''); setResults([]); }} className="px-3 py-2 text-xs text-gw-muted hover:text-gw-text whitespace-nowrap">
              取消
            </button>
          </div>
          {/* 搜索结果面板 - 复用桌面端逻辑 */}
          {showHistory && !open && searchHistory.length > 0 && (
            <div className="bg-gw-card border border-gw-border rounded-lg shadow-xl overflow-hidden">
              <div className="px-3 py-2 border-b border-gw-border/30 flex items-center justify-between">
                <span className="text-[9px] text-gw-muted/50 flex items-center gap-1">
                  <Clock size={10} /> 搜索历史 ({searchHistory.length})
                </span>
                <button onClick={() => { clearHistory(); setSearchHistory([]); setShowHistory(false); }} className="text-[9px] text-gw-muted/30 hover:text-red-400 flex items-center gap-0.5 transition-colors">
                  <Trash2 size={9} /> 清空
                </button>
              </div>
              {searchHistory.map((kw, i) => (
                <button key={i} onClick={() => { doSearch(kw); }} className="w-full px-3 py-1.5 text-left text-xs text-gw-muted hover:bg-gw-surface/50 flex items-center gap-2 transition-colors">
                  <RotateCcw size={10} className="text-gw-muted/30" />
                  {kw}
                </button>
              ))}
            </div>
          )}
          {!query && !showHistory && (
            <div className="bg-gw-card border border-gw-border rounded-lg shadow-xl overflow-hidden p-3">
              <p className="text-[9px] text-gw-muted/50 mb-2">热门搜索</p>
              <div className="flex flex-wrap gap-1.5">
                {HOT_SEARCHES.slice(0, 12).map(kw => (
                  <button key={kw} onClick={() => doSearch(kw)} className="px-2 py-1 rounded-md text-[10px] bg-gw-surface/50 text-gw-muted hover:text-gw-text hover:bg-gw-surface transition-colors">
                    {kw}
                  </button>
                ))}
              </div>
            </div>
          )}
          {open && results.length > 0 && (
            <div className="bg-gw-card border border-gw-border rounded-lg shadow-xl overflow-hidden">
              <div className="px-3 py-1.5 border-b border-gw-border/30 flex items-center justify-between">
                <span className="text-[9px] text-gw-muted/50">{results.length} 个结果</span>
              </div>
              <div className="max-h-[60vh] overflow-y-auto">
                {results.slice(0, 20).map((r, i) => (
                  <button key={r.id} onClick={() => navigateTo(r)} className={`w-full px-3 py-2 text-left flex items-start gap-2 transition-colors ${i === activeIndex ? 'bg-gw-blue/10' : 'hover:bg-gw-surface/50'}`}>
                    <span className="mt-0.5 flex-shrink-0 opacity-50">{CATEGORY_ICONS[r.category] || <Database size={12} />}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-gw-text truncate">{highlightText(r.title, query)}</p>
                      <p className="text-[9px] text-gw-muted/50 truncate mt-0.5">{r.category} · {r.keywords?.split(',').slice(0, 2).join(', ')}</p>
                    </div>
                    <span className="text-[8px] text-gw-muted/30 flex-shrink-0 mt-0.5">
                      <ExternalLink size={10} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {open && results.length === 0 && query && (
            <div className="bg-gw-card border border-gw-border rounded-lg shadow-xl overflow-hidden p-6 text-center">
              <p className="text-xs text-gw-muted">未找到 "{query}" 的相关结果</p>
              <p className="text-[9px] text-gw-muted/50 mt-1">试试其他关键词</p>
            </div>
          )}
        </div>
      </div>
    )}
    </>
  );
}
