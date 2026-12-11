/**
 * 拆分自 snapshot3D.tsx — 场景结构 JSON 导出 / JSON 文件下载
 */
import * as THREE from 'three';
import type { ThreeSceneContext } from '../hooks/useThreeScene';
import type { SceneExportData } from './snapshot3DTypes';
import { downloadDataURL } from './snapshot3DCapture';

// ============================================================
// 场景 JSON 导出
// ============================================================

/**
 * 导出场景结构为 JSON（便于后端重建或调试）
 */
export function exportSceneJSON(ctx: ThreeSceneContext): SceneExportData {
  const { scene, camera } = ctx;
  const objects: SceneExportData['objects'] = [];
  let triangleCount = 0;

  scene.traverse(child => {
    if (child instanceof THREE.Mesh || child instanceof THREE.Line || child instanceof THREE.Points) {
      const geometryType = child.geometry?.type ?? 'unknown';
      const materialType = Array.isArray(child.material)
        ? child.material[0]?.type ?? 'unknown'
        : child.material?.type ?? 'unknown';

      let vertexCount: number | undefined;
      if (child.geometry?.attributes?.position) {
        vertexCount = child.geometry.attributes.position.count;
        if (child instanceof THREE.Mesh && child.geometry.index) {
          triangleCount += child.geometry.index.count / 3;
        } else if (child instanceof THREE.Mesh) {
          triangleCount += (vertexCount ?? 0) / 3;
        }
      }

      objects.push({
        type: child.type,
        position: [child.position.x, child.position.y, child.position.z],
        rotation: [child.rotation.x, child.rotation.y, child.rotation.z],
        scale: [child.scale.x, child.scale.y, child.scale.z],
        geometryType,
        materialType,
        vertexCount,
      });
    }
  });

  const perspCamera = camera as THREE.PerspectiveCamera;

  return {
    version: '1.0.0',
    timestamp: Date.now(),
    camera: {
      position: [camera.position.x, camera.position.y, camera.position.z],
      target: [0, 0, 0], // OrbitControls target 需外部传入
      fov: perspCamera.fov,
      aspect: perspCamera.aspect,
      near: perspCamera.near,
      far: perspCamera.far,
    },
    objects,
    metadata: {
      objectCount: objects.length,
      triangleCount: Math.floor(triangleCount),
    },
  };
}

/**
 * 下载 JSON 文件
 */
export function downloadJSON(data: unknown, filename: string): void {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  downloadDataURL(url, filename);
  URL.revokeObjectURL(url);
}
