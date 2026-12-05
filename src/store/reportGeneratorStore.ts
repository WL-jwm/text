/**
 * 报告生成器 Store (D-03)
 *
 * 管理报告模板、章节选择、报告配置状态。
 * 与 D-02 的批量导出不同，D-03 专注于生成结构化的完整 Word 报告：
 * 封面 → 目录 → 摘要 → 编号章节 → 结论 → 参考文献
 */

import { create } from 'zustand';
import type {
  ReportChapter,
  ReportTemplate,
  ReportMeta,
} from './reportGeneratorTypes';
import {
  TEMPLATES,
  DEFAULT_META,
  MODULE_LABELS,
  buildChaptersFromTemplate,
} from './reportGeneratorTemplates';

export type {
  ChapterSourceType,
  ReportChapter,
  AutoChapterType,
  ReportTemplate,
  ReportMeta,
} from './reportGeneratorTypes';
export {
  MODULE_LABELS,
  TEMPLATES,
  DEFAULT_META,
  buildChaptersFromTemplate,
} from './reportGeneratorTemplates';

interface ReportGeneratorState {
  /** 所有可用模板 */
  templates: ReportTemplate[];
  /** 当前选中模板ID */
  selectedTemplateId: string;
  /** 当前章节列表（可拖拽排序） */
  chapters: ReportChapter[];
  /** 报告元信息 */
  meta: ReportMeta;
  /** 是否正在生成 */
  isGenerating: boolean;
  /** 生成进度 */
  progress: { current: number; total: number };
  /** 预览模式 */
  previewMode: boolean;

  /** 选择模板 */
  selectTemplate: (id: string) => void;
  /** 切换章节启用 */
  toggleChapter: (id: string) => void;
  /** 移动章节顺序 */
  moveChapter: (id: string, direction: 'up' | 'down') => void;
  /** 更新章节标题 */
  updateChapterTitle: (id: string, title: string) => void;
  /** 添加自定义章节 */
  addChapter: (moduleId: string) => void;
  /** 移除章节 */
  removeChapter: (id: string) => void;
  /** 更新报告元信息 */
  updateMeta: (partial: Partial<ReportMeta>) => void;
  /** 设置生成状态 */
  setGenerating: (generating: boolean, progress?: { current: number; total: number }) => void;
  /** 切换预览模式 */
  togglePreview: () => void;
  /** 重置为模板默认 */
  resetToTemplate: () => void;
}



// ============================================================
// Store
// ============================================================

export const useReportGeneratorStore = create<ReportGeneratorState>((set, get) => ({
  templates: TEMPLATES,
  selectedTemplateId: 'eia',
  chapters: buildChaptersFromTemplate(TEMPLATES[0]),
  meta: { ...DEFAULT_META },
  isGenerating: false,
  progress: { current: 0, total: 0 },
  previewMode: false,

  selectTemplate: (id) => {
    const template = get().templates.find(t => t.id === id);
    if (!template) return;
    set({
      selectedTemplateId: id,
      chapters: buildChaptersFromTemplate(template),
    });
  },

  toggleChapter: (id) => {
    set(state => ({
      chapters: state.chapters.map(ch =>
        ch.id === id ? { ...ch, enabled: !ch.enabled } : ch
      ),
    }));
  },

  moveChapter: (id, direction) => {
    const chapters = [...get().chapters];
    const idx = chapters.findIndex(ch => ch.id === id);
    if (idx < 0) return;
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= chapters.length) return;
    [chapters[idx], chapters[swapIdx]] = [chapters[swapIdx], chapters[idx]];
    set({ chapters: chapters.map((ch, i) => ({ ...ch, order: i })) });
  },

  updateChapterTitle: (id, title) => {
    set(state => ({
      chapters: state.chapters.map(ch =>
        ch.id === id ? { ...ch, title } : ch
      ),
    }));
  },

  addChapter: (moduleId) => {
    const label = MODULE_LABELS[moduleId] ?? moduleId;
    const newCh: ReportChapter = {
      id: `ch-custom-${Date.now()}-${moduleId}`,
      title: label,
      moduleId,
      moduleLabel: label,
      reportType: moduleId,
      order: get().chapters.length,
      enabled: true,
    };
    set(state => ({ chapters: [...state.chapters, newCh] }));
  },

  removeChapter: (id) => {
    set(state => ({
      chapters: state.chapters
        .filter(ch => ch.id !== id)
        .map((ch, i) => ({ ...ch, order: i })),
    }));
  },

  updateMeta: (partial) => {
    set(state => ({ meta: { ...state.meta, ...partial } }));
  },

  setGenerating: (generating, progress) => {
    set({ isGenerating: generating, progress: progress ?? { current: 0, total: 0 } });
  },

  togglePreview: () => set(state => ({ previewMode: !state.previewMode })),

  resetToTemplate: () => {
    const template = get().templates.find(t => t.id === get().selectedTemplateId);
    if (template) {
      set({ chapters: buildChaptersFromTemplate(template) });
    }
  },
}));

// ============================================================
// 辅助导出
// ============================================================

/** 获取当前选中模板 */
export function getSelectedTemplate(state: ReportGeneratorState): ReportTemplate | undefined {
  return state.templates.find(t => t.id === state.selectedTemplateId);
}

/** 生成报告文件名 */
export function generateReportFilename(meta: ReportMeta): string {
  const dateStr = meta.date.replace(/-/g, '');
  return `${meta.title}_${dateStr}.docx`;
}
