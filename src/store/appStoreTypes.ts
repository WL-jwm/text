/**
 * 拆分自 useAppStore.ts — 实体类型定义 / IndexedDB Schema / 数据库名版本 / 建库函数
 */

import { openDB, DBSchema, IDBPDatabase } from 'idb';
import type { SampleResult, SukalovResult } from '../utils/waterQualityCalculator';

export interface CustomAnnotation {
  id: string;
  target: string;        // 关联的数据路径/页面标识
  category: 'note' | 'correction' | 'reference' | 'question';
  content: string;
  createdAt: string;     // ISO 8601
  updatedAt: string;
}

export interface ImportedDataset {
  id: string;
  name: string;
  description: string;
  source: 'csv' | 'json' | 'manual';
  sheetCount: number;
  totalRows: number;
  columns: string[];     // 各sheet的列名合并去重
  rawData: Record<string, unknown>[];  // 第一页数据预览（前100行）
  fullData?: Record<string, unknown>[];  // 完整数据（按需加载）
  importedAt: string;
  tags: string[];
}

export interface DataBookmark {
  id: string;
  title: string;
  path: string;          // 页面路由
  query?: string;        // 搜索关键词（如有）
  filters?: Record<string, string>;  // 筛选条件快照
  createdAt: string;
  group?: string;        // 分组名
}

export interface AppSettings {
  id?: string;
  theme: 'dark' | 'light' | 'system';
  language: 'zh-CN' | 'en';
  defaultPageSize: number;
  autoSaveInterval: number;  // 分钟
  chartAnimation: boolean;
  compactMode: boolean;
  lastUpdated: string;
}

export interface WaterQualitySnapshot {
  id: string;
  label: string;
  sampleName: string;
  savedAt: string;
  values: Record<string, string>;
  result: SampleResult;
  sukalovInput?: Record<string, string>;
  sukalovResult?: SukalovResult;
}

/* ── IndexedDB Schema ───────────────────────────────── */
export interface AppDBSchema extends DBSchema {
  annotations: {
    key: string;
    value: CustomAnnotation;
    indexes: { 'by-target': string; 'by-category': string };
  };
  datasets: {
    key: string;
    value: ImportedDataset;
    indexes: { 'by-name': string; 'by-source': string };
  };
  bookmarks: {
    key: string;
    value: DataBookmark;
    indexes: { 'by-group': string; 'by-path': string };
  };
  settings: {
    key: string;
    value: AppSettings;
  };
  waterQualityHistory: {
    key: string;
    value: WaterQualitySnapshot;
    indexes: { 'by-savedAt': string };
  };
}

export const DB_NAME = 'hebei-groundwater-db';
export const DB_VERSION = 2;

/** 打开（并按需升级）应用 IndexedDB，创建 5 个 object store 及其索引 */
export function openAppDB(): Promise<IDBPDatabase<AppDBSchema>> {
  return openDB<AppDBSchema>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // annotations store
      if (!db.objectStoreNames.contains('annotations')) {
        const as = db.createObjectStore('annotations', { keyPath: 'id' });
        as.createIndex('by-target', 'target');
        as.createIndex('by-category', 'category');
      }
      // datasets store
      if (!db.objectStoreNames.contains('datasets')) {
        const ds = db.createObjectStore('datasets', { keyPath: 'id' });
        ds.createIndex('by-name', 'name');
        ds.createIndex('by-source', 'source');
      }
      // bookmarks store
      if (!db.objectStoreNames.contains('bookmarks')) {
        const bm = db.createObjectStore('bookmarks', { keyPath: 'id' });
        bm.createIndex('by-group', 'group');
        bm.createIndex('by-path', 'path');
      }
      // settings store
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'id' });
      }
      // waterQualityHistory store
      if (!db.objectStoreNames.contains('waterQualityHistory')) {
        const wh = db.createObjectStore('waterQualityHistory', { keyPath: 'id' });
        wh.createIndex('by-savedAt', 'savedAt');
      }
    },
  });
}
