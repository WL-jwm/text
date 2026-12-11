/**
 * G-04 3D 导出截图工具（聚合入口）
 *
 * 类型见 snapshot3DTypes，截图见 snapshot3DCapture，场景 JSON 见 snapshot3DSceneJson，
 * 本文件保留截图工具栏组件 Snapshot3DToolbar。
 */

import type { ThreeSceneContext } from '../hooks/useThreeScene';
import { captureScene, downloadDataURL } from './snapshot3DCapture';
import { exportSceneJSON, downloadJSON } from './snapshot3DSceneJson';
import type { ExportFormat } from './snapshot3DTypes';

export * from './snapshot3DTypes';
export { captureScene, quickSnapshot, downloadDataURL } from './snapshot3DCapture';
export { exportSceneJSON, downloadJSON } from './snapshot3DSceneJson';

// ============================================================
// 截图工具栏组件
// ============================================================

export interface Snapshot3DToolbarProps {
  getSceneCtx: () => ThreeSceneContext | null;
  filenamePrefix?: string;
}

export function Snapshot3DToolbar({
  getSceneCtx,
  filenamePrefix = '3d-snapshot',
}: Snapshot3DToolbarProps): React.ReactElement {
  const handleSnapshot = (pixelRatio: number, format: ExportFormat) => {
    const ctx = getSceneCtx();
    if (!ctx) return;

    const dataURL = captureScene(ctx, {
      format,
      pixelRatio,
      quality: 0.92,
      watermark: '河北省地下水环境信息平台',
      timestamp: true,
    });

    const ext = format === 'jpeg' ? 'jpg' : 'png';
    const ts = Date.now();
    downloadDataURL(dataURL, `${filenamePrefix}-${ts}.${ext}`);
  };

  const handleExportJSON = () => {
    const ctx = getSceneCtx();
    if (!ctx) return;

    const data = exportSceneJSON(ctx);
    downloadJSON(data, `${filenamePrefix}-scene-${Date.now()}.json`);
  };

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/60 rounded border border-slate-700">
      <span className="text-[10px] text-slate-500">截图:</span>
      <button
        onClick={() => handleSnapshot(1, 'png')}
        className="text-[10px] px-2 py-0.5 rounded border border-slate-600 text-slate-300 hover:bg-slate-700"
      >
        PNG 1x
      </button>
      <button
        onClick={() => handleSnapshot(2, 'png')}
        className="text-[10px] px-2 py-0.5 rounded border border-slate-600 text-slate-300 hover:bg-slate-700"
      >
        PNG 2x
      </button>
      <button
        onClick={() => handleSnapshot(4, 'png')}
        className="text-[10px] px-2 py-0.5 rounded border border-slate-600 text-slate-300 hover:bg-slate-700"
      >
        PNG 4K
      </button>
      <button
        onClick={() => handleSnapshot(2, 'jpeg')}
        className="text-[10px] px-2 py-0.5 rounded border border-slate-600 text-slate-300 hover:bg-slate-700"
      >
        JPEG 2x
      </button>
      <div className="w-px h-4 bg-slate-600" />
      <button
        onClick={handleExportJSON}
        className="text-[10px] px-2 py-0.5 rounded border border-slate-600 text-slate-300 hover:bg-slate-700"
      >
        场景JSON
      </button>
    </div>
  );
}
