import { create } from 'zustand';
import type { IDBPDatabase } from 'idb';
import {
  openAppDB,
  type AppDBSchema,
  type CustomAnnotation,
  type ImportedDataset,
  type DataBookmark,
  type AppSettings,
  type WaterQualitySnapshot,
} from './appStoreTypes';

export type {
  CustomAnnotation,
  ImportedDataset,
  DataBookmark,
  AppSettings,
  WaterQualitySnapshot,
  AppDBSchema,
} from './appStoreTypes';
export { DB_NAME, DB_VERSION } from './appStoreTypes';

/* ── Zustand Store ──────────────────────────────────── */
export interface AppState {
  db: IDBPDatabase<AppDBSchema> | null;
  initialized: boolean;

  // Annotations
  annotations: CustomAnnotation[];
  loadAnnotations: () => Promise<void>;
  addAnnotation: (a: Omit<CustomAnnotation, 'id' | 'createdAt' | 'updatedAt'>) => Promise<string>;
  updateAnnotation: (id: string, patch: Partial<CustomAnnotation>) => Promise<void>;
  deleteAnnotation: (id: string) => Promise<void>;

  // Datasets
  datasets: ImportedDataset[];
  loadDatasets: () => Promise<void>;
  addDataset: (d: Omit<ImportedDataset, 'id' | 'importedAt'>) => Promise<string>;
  updateDataset: (id: string, patch: Partial<ImportedDataset>) => Promise<void>;
  deleteDataset: (id: string) => Promise<void>;

  // Bookmarks
  bookmarks: DataBookmark[];
  loadBookmarks: () => Promise<void>;
  addBookmark: (b: Omit<DataBookmark, 'id' | 'createdAt'>) => Promise<string>;
  deleteBookmark: (id: string) => Promise<void>;

  // Settings
  settings: AppSettings;
  loadSettings: () => Promise<void>;
  updateSettings: (patch: Partial<AppSettings>) => Promise<void>;

  // Water Quality History
  waterQualityHistory: WaterQualitySnapshot[];
  loadWaterQualityHistory: () => Promise<void>;
  saveWaterQualitySnapshot: (snapshot: Omit<WaterQualitySnapshot, 'id' | 'savedAt'>) => Promise<string>;
  deleteWaterQualitySnapshot: (id: string) => Promise<void>;

  // Init
  init: () => Promise<void>;
}

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  language: 'zh-CN',
  defaultPageSize: 20,
  autoSaveInterval: 5,
  chartAnimation: true,
  compactMode: false,
  lastUpdated: new Date().toISOString(),
};

function uid(): string {
  return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9);
}

export const useAppStore = create<AppState>((set, get) => ({
  db: null,
  initialized: false,

  // ── Annotations ──
  annotations: [],

  loadAnnotations: async () => {
    const db = get().db;
    if (!db) return;
    const all = await db.getAll('annotations');
    set({ annotations: all.sort((a, b) => b.createdAt.localeCompare(a.createdAt)) });
  },

  addAnnotation: async (a) => {
    const db = get().db;
    if (!db) throw new Error('DB not initialized');
    const now = new Date().toISOString();
    const record: CustomAnnotation = { ...a, id: uid(), createdAt: now, updatedAt: now };
    await db.put('annotations', record);
    await get().loadAnnotations();
    return record.id;
  },

  updateAnnotation: async (id, patch) => {
    const db = get().db;
    if (!db) throw new Error('DB not initialized');
    const existing = await db.get('annotations', id);
    if (!existing) return;
    const updated = { ...existing, ...patch, updatedAt: new Date().toISOString() };
    await db.put('annotations', updated);
    await get().loadAnnotations();
  },

  deleteAnnotation: async (id) => {
    const db = get().db;
    if (!db) return;
    await db.delete('annotations', id);
    await get().loadAnnotations();
  },

  // ── Datasets ──
  datasets: [],

  loadDatasets: async () => {
    const db = get().db;
    if (!db) return;
    const all = await db.getAll('datasets');
    set({ datasets: all.sort((a, b) => b.importedAt.localeCompare(a.importedAt)) });
  },

  addDataset: async (d) => {
    const db = get().db;
    if (!db) throw new Error('DB not initialized');
    const record: ImportedDataset = { ...d, id: uid(), importedAt: new Date().toISOString() };
    await db.put('datasets', record);
    await get().loadDatasets();
    return record.id;
  },

  updateDataset: async (id, patch) => {
    const db = get().db;
    if (!db) return;
    const existing = await db.get('datasets', id);
    if (!existing) return;
    const updated = { ...existing, ...patch };
    await db.put('datasets', updated);
    await get().loadDatasets();
  },

  deleteDataset: async (id) => {
    const db = get().db;
    if (!db) return;
    await db.delete('datasets', id);
    await get().loadDatasets();
  },

  // ── Bookmarks ──
  bookmarks: [],

  loadBookmarks: async () => {
    const db = get().db;
    if (!db) return;
    const all = await db.getAll('bookmarks');
    set({ bookmarks: all.sort((a, b) => b.createdAt.localeCompare(a.createdAt)) });
  },

  addBookmark: async (b) => {
    const db = get().db;
    if (!db) throw new Error('DB not initialized');
    const record: DataBookmark = { ...b, id: uid(), createdAt: new Date().toISOString() };
    await db.put('bookmarks', record);
    await get().loadBookmarks();
    return record.id;
  },

  deleteBookmark: async (id) => {
    const db = get().db;
    if (!db) return;
    await db.delete('bookmarks', id);
    await get().loadBookmarks();
  },

  // ── Settings ──
  settings: DEFAULT_SETTINGS,

  loadSettings: async () => {
    const db = get().db;
    if (!db) return;
    const all = await db.getAll('settings');
    if (all.length > 0) {
      set({ settings: all[0] });
    } else {
      // 写入默认设置
      const defaults = { ...DEFAULT_SETTINGS, id: 'app-settings' };
      await db.put('settings', defaults);
      set({ settings: defaults });
    }
  },

  updateSettings: async (patch) => {
    const db = get().db;
    if (!db) return;
    const current = get().settings;
    const updated = { ...current, ...patch, lastUpdated: new Date().toISOString() };
    await db.put('settings', { ...updated, id: 'app-settings' });
    set({ settings: updated });
  },

  // ── Water Quality History ──
  waterQualityHistory: [],

  loadWaterQualityHistory: async () => {
    const db = get().db;
    if (!db) return;
    const all = await db.getAll('waterQualityHistory');
    set({ waterQualityHistory: all.sort((a, b) => b.savedAt.localeCompare(a.savedAt)) });
  },

  saveWaterQualitySnapshot: async (snapshot) => {
    const db = get().db;
    if (!db) throw new Error('DB not initialized');
    const record: WaterQualitySnapshot = { ...snapshot, id: uid(), savedAt: new Date().toISOString() };
    await db.put('waterQualityHistory', record);
    await get().loadWaterQualityHistory();
    return record.id;
  },

  deleteWaterQualitySnapshot: async (id) => {
    const db = get().db;
    if (!db) return;
    await db.delete('waterQualityHistory', id);
    await get().loadWaterQualityHistory();
  },

  // ── Init ──
  init: async () => {
    if (get().initialized) return;
    try {
      const db = await openAppDB();
      set({ db: db, initialized: true });
      // 加载所有数据
      await Promise.all([
        get().loadAnnotations(),
        get().loadDatasets(),
        get().loadBookmarks(),
        get().loadSettings(),
        get().loadWaterQualityHistory(),
      ]);
      console.log('[AppStore] IndexedDB initialized, data loaded');
    } catch (err) {
      console.error('[AppStore] Init failed:', err);
    }
  },
}));
