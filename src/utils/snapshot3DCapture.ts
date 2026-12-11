/**
 * 拆分自 snapshot3D.tsx — 场景截图 / DataURL 下载 / 水印叠加
 */
import * as THREE from 'three';
import type { ThreeSceneContext } from '../hooks/useThreeScene';
import type { SnapshotOptions } from './snapshot3DTypes';

// ============================================================
// 截图导出
// ============================================================

// ============================================================

/**
 * 从 Three.js 场景截取高清图片
 */
export function captureScene(
  ctx: ThreeSceneContext,
  options: SnapshotOptions,
): string {
  const { renderer, scene, camera } = ctx;
  const { format, pixelRatio, quality = 0.92, watermark, timestamp, backgroundColor } = options;

  // 保存原始尺寸
  const originalSize = renderer.getSize(new THREE.Vector2());
  const originalPixelRatio = renderer.getPixelRatio();

  // 设置高分辨率渲染
  const width = originalSize.x;
  const height = originalSize.y;
  renderer.setPixelRatio(originalPixelRatio * pixelRatio);
  renderer.setSize(width, height, false);

  // 临时背景色
  const originalBg = scene.background;
  if (backgroundColor) {
    scene.background = new THREE.Color(backgroundColor);
  }

  // 渲染一帧
  renderer.render(scene, camera);

  // 获取 Canvas
  const canvas = renderer.domElement;
  const dataURL = canvas.toDataURL(
    format === 'jpeg' ? 'image/jpeg' : 'image/png',
    quality,
  );

  // 恢复原始设置
  renderer.setPixelRatio(originalPixelRatio);
  renderer.setSize(width, height, false);
  scene.background = originalBg;
  renderer.render(scene, camera);

  // 如果有水印或时间戳，在 2D Canvas 上叠加
  if (watermark || timestamp) {
    return overlayWatermark(dataURL, {
      watermark,
      timestamp: timestamp ? new Date().toLocaleString('zh-CN') : undefined,
      width: width * pixelRatio,
      height: height * pixelRatio,
    });
  }

  return dataURL;
}

/**
 * 快速截图（原始分辨率 PNG）
 */
export function quickSnapshot(ctx: ThreeSceneContext): string {
  const { renderer, scene, camera } = ctx;
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/png');
}

/**
 * 下载 DataURL 为文件
 */
export function downloadDataURL(dataURL: string, filename: string): void {
  const a = document.createElement('a');
  a.href = dataURL;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/**
 * 截图叠加水印
 */
function overlayWatermark(
  dataURL: string,
  options: {
    watermark?: string;
    timestamp?: string;
    width: number;
    height: number;
  },
): string {
  const canvas = document.createElement('canvas');
  canvas.width = options.width;
  canvas.height = options.height;
  const ctx = canvas.getContext('2d')!;

  // 绘制原始图片
  const img = new Image();
  img.src = dataURL;

  // 同步绘制（图片已加载到 dataURL）
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // 水印
  if (options.watermark) {
    ctx.font = `bold ${Math.max(16, canvas.width * 0.02)}px sans-serif`;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText(options.watermark, canvas.width - 20, canvas.height - 20);
  }

  // 时间戳
  if (options.timestamp) {
    ctx.font = `${Math.max(12, canvas.width * 0.015)}px monospace`;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(options.timestamp, 20, canvas.height - 20);
  }

  return canvas.toDataURL('image/png');
}
