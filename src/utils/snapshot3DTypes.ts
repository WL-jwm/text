/**
 * 拆分自 snapshot3D.tsx — 截图导出类型定义
 */

// ============================================================
// 类型定义
// ============================================================

export type ExportFormat = 'png' | 'jpeg';

export interface SnapshotOptions {
  /** 格式 */
  format: ExportFormat;
  /** 分辨率倍数（1=原始，2=2x高清，4=4K） */
  pixelRatio: number;
  /** JPEG 质量 0-1（仅 jpeg 有效） */
  quality?: number;
  /** 水印文字 */
  watermark?: string;
  /** 是否添加时间戳 */
  timestamp?: boolean;
  /** 背景色（覆盖场景背景） */
  backgroundColor?: string;
}

export interface SceneExportData {
  version: string;
  timestamp: number;
  camera: {
    position: [number, number, number];
    target: [number, number, number];
    fov: number;
    aspect: number;
    near: number;
    far: number;
  };
  objects: Array<{
    type: string;
    position: [number, number, number];
    rotation: [number, number, number];
    scale: [number, number, number];
    geometryType: string;
    materialType: string;
    vertexCount?: number;
  }>;
  metadata: {
    objectCount: number;
    triangleCount: number;
  };
}
