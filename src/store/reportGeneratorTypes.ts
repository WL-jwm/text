/**
 * 拆分自 reportGeneratorStore.ts — 报告章节/模板/元信息类型定义
 */

// ============================================================
// 类型定义
// ============================================================

/** 章节来源类型 */
export type ChapterSourceType = 'module' | 'auto';

/** 报告章节 */
export interface ReportChapter {
  /** 章节ID */
  id: string;
  /** 显示标题 */
  title: string;
  /** 来源模块ID（与 exportCenterStore 的 source id 一致） */
  moduleId: string;
  /** 来源模块显示名 */
  moduleLabel: string;
  /** reportGenerator 类型 */
  reportType: string;
  /** 章节序号（运行时计算） */
  order: number;
  /** 是否启用 */
  enabled: boolean;
}

/** 自动章节类型 */
export type AutoChapterType = 'cover' | 'toc' | 'summary' | 'conclusion' | 'references';

/** 报告模板 */
export interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  /** 模板包含的模块章节（按顺序） */
  chapters: Array<{ moduleId: string; title: string }>;
  /** 自动生成的章节 */
  autoChapters: AutoChapterType[];
  /** 结论模板 */
  conclusionTemplate: string;
  /** 适用场景 */
  scenario: string;
}

/** 报告元信息 */
export interface ReportMeta {
  title: string;
  subtitle: string;
  author: string;
  organization: string;
  /** 报告日期 */
  date: string;
}
