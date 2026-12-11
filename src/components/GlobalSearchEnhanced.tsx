/**
 * 升级版全局搜索组件 v2.0（容器）
 * 搜索逻辑见 useGlobalSearch，常量见 searchConstants，工具见 searchHistory/searchCache/searchHash
 * v2.0 能力：
 *   - 搜索历史记录（localStorage持久化，最多20条）
 *   - 搜索结果缓存（避免重复查询）
 *   - 跨页面上下文保持（URL hash传递搜索词）
 *   - 搜索建议/热词提示
 *   - 搜索统计面板
 */

import React from 'react';
import { Search, X } from 'lucide-react';
import { useGlobalSearch } from './useGlobalSearch';
import { MobileSearchOverlay } from './globalSearchParts/MobileSearchOverlay';
import { SearchHistoryPanel } from './globalSearchParts/SearchHistoryPanel';
import { SearchResultsPanel } from './globalSearchParts/SearchResultsPanel';
import { NoResultsPanel } from './globalSearchParts/NoResultsPanel';
import type { GlobalSearchEnhancedProps } from './searchTypes';

export function GlobalSearchEnhanced({ placeholder = '搜索参数、区域、指标... (Ctrl+K)', onSelect, onSearch }: GlobalSearchEnhancedProps) {
  const search = useGlobalSearch({ onSelect, onSearch });

  const {
    query, loading, cacheHit,
    inputRef, containerRef,
    doSearch, handleKeyDown, handleFocus, handleClear,
  } = search;

  return (
    <>
    {/* 移动端全屏搜索覆盖层 */}
    <MobileSearchOverlay search={search} />
    <div className="relative" ref={containerRef}>
      {/* 搜索输入框 */}
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gw-surface/60 border border-gw-border/50 focus-within:border-gw-blue/40 transition-colors">
        <Search size={14} className="text-gw-muted/50 flex-shrink-0" />
        <input ref={inputRef} value={query} onChange={e => doSearch(e.target.value)}
          onKeyDown={handleKeyDown} onFocus={handleFocus}
          placeholder={placeholder}
          className="bg-transparent text-xs text-gw-text placeholder:text-gw-muted/40 outline-none w-full" />
        {loading && <div className="w-3 h-3 border-2 border-gw-blue/40 border-t-transparent rounded-full animate-spin" />}
        {cacheHit && !loading && <span className="text-[8px] text-emerald-400/50 flex-shrink-0">缓存</span>}
        {query && !loading && (
          <button onClick={handleClear}
            className="text-gw-muted/30 hover:text-gw-muted transition-colors">
            <X size={14} />
          </button>
        )}
        <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] text-gw-muted/30 border border-gw-border/30 bg-gw-surface/40 font-mono">
          Ctrl+K
        </kbd>
      </div>

      {/* ═══════ 搜索历史面板 ═══════ */}
      <SearchHistoryPanel search={search} />

      {/* ═══════ 搜索结果面板 ═══════ */}
      <SearchResultsPanel search={search} />

      <NoResultsPanel search={search} />
    </div>
    </>
  );
}
