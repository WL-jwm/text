/**
 * 拆分自 searchIndexGeo.ts — 检索结果类型定义
 */

export interface SearchResult {
  id: string;
  title: string;
  category: string;
  path: string;
  keywords: string;
  snippet?: string;
}

