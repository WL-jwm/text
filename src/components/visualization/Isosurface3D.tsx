/**
 * G-03 3D等值面可视化
 *
 * 基于 IDW 插值结果 + Three.js 渲染 3D 等值面：
 *   - 将 InterpolationGrid 转换为 3D PlaneGeometry，Z 轴映射数值
 *   - 顶点着色（vertex color）按配色方案渐变
 *   - 等值线提取（Marching Squares 简化版）叠加为线框
 *   - 监测站点标注（Sprite）
 *   - 坐标轴 + 色标
 *   - OrbitControls 交互
 */
import { useI18n } from '../../hooks/useI18n';
import { useThreeScene } from '../../hooks/useThreeScene';
import { type InterpolationPoint, type ColorStop, type InterpolationGrid, COLOR_SCHEMES } from '../../utils/idwInterpolation';
import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import {
  buildSurfaceObjects, buildContourObjects, buildStationObjects,
  buildAxisObjects, buildColorBarObjects,
} from './isosurface3DSceneBuilders';

/**
 * G-03 3D等值面可视化
 *
 * 基于 IDW 插值结果 + Three.js 渲染 3D 等值面：
 *   - 将 InterpolationGrid 转换为 3D PlaneGeometry，Z 轴映射数值
 *   - 顶点着色（vertex color）按配色方案渐变
 *   - 等值线提取（Marching Squares 简化版）叠加为线框
 *   - 监测站点标注（Sprite）
 *   - 坐标轴 + 色标
 *   - OrbitControls 交互
 */


// ============================================================
// 组件
// ============================================================

export interface Isosurface3DProps {
  grid: InterpolationGrid;
  points: InterpolationPoint[];
  /** 数据类型（决定配色） */
  dataType?: 'waterLevel' | 'waterQuality' | 'geothermal';
  /** Z 轴缩放因子 */
  zScale?: number;
  /** 等值线级别（不传则自动生成 5 条） */
  contourLevels?: number[];
  /** 是否显示等值线 */
  showContours?: boolean;
  /** 是否显示站点标注 */
  showStations?: boolean;
  /** 是否显示色标 */
  showColorBar?: boolean;
}

export function Isosurface3D({
  grid,
  points,
  dataType = 'waterLevel',
  zScale = 0.3,
  contourLevels,
  showContours = true,
  showStations = true,
  showColorBar = true,
}: Isosurface3DProps): React.ReactElement {
  const { t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneCtxRef = useThreeScene(
    containerRef,
    {
      cameraPosition: [grid.cols * 0.6, grid.rows * 0.8, grid.cols * 0.8],
      cameraTarget: [grid.cols / 2, grid.rows / 2, 0],
      fov: 50,
      backgroundColor: 0x0f172a,
      ambientLightIntensity: 0.6,
      directionalLightIntensity: 0.8,
    },
  );

  // 配色方案
  const colorStops = useMemo<ColorStop[]>(
    () => COLOR_SCHEMES[dataType] as unknown as ColorStop[],
    [dataType],
  );

  // 等值线级别
  const levels = useMemo(() => {
    if (contourLevels) return contourLevels;
    const validValues = grid.values.flat().filter(v => v !== grid.nodata);
    if (validValues.length === 0) return [];
    const min = Math.min(...validValues);
    const max = Math.max(...validValues);
    const step = (max - min) / 6;
    return Array.from({ length: 5 }, (_, i) => min + step * (i + 1));
  }, [grid, contourLevels]);

  // 构建 3D 场景
  useEffect(() => {
    const ctx = sceneCtxRef.current;
    if (!ctx) return;

    const { scene } = ctx;
    const objects: THREE.Object3D[] = [];

    // 1. 等值面网格 + 线框
    const surfaceObjects = buildSurfaceObjects(grid, zScale, colorStops);
    if (!surfaceObjects) return;
    objects.push(...surfaceObjects);

    // 2. 等值线
    if (showContours && levels.length > 0) {
      objects.push(...buildContourObjects(grid, levels, zScale));
    }

    // 3. 监测站点标注
    if (showStations) {
      objects.push(...buildStationObjects(points, grid, zScale));
    }

    // 4. 坐标轴
    objects.push(...buildAxisObjects(grid.cols, grid.rows));

    // 5. 色标
    if (showColorBar) {
      objects.push(...buildColorBarObjects(colorStops, grid.cols));
    }

    objects.forEach(obj => scene.add(obj));

    // 清理函数
    return () => {
      objects.forEach(obj => {
        scene.remove(obj);
        obj.traverse(child => {
          if (child instanceof THREE.Mesh) {
            child.geometry?.dispose();
            if (Array.isArray(child.material)) {
              child.material.forEach(m => m.dispose());
            } else {
              child.material?.dispose();
            }
          }
        });
      });
    };
  }, [grid, points, colorStops, levels, zScale, showContours, showStations, showColorBar, sceneCtxRef]);

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex items-center justify-between px-3 py-2 bg-slate-800/60 rounded-t-lg border border-slate-700">
        <span className="text-xs text-slate-300">
          {t('viz.isosurface3d') || '3D 等值面'} — {grid.cols}×{grid.rows}
        </span>
        <div className="flex items-center gap-3 text-[10px] text-slate-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-red-500 rounded-full inline-block" /> X
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full inline-block" /> Z
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-blue-500 rounded-full inline-block" /> Y(值)
          </span>
          <span>缩放: {zScale.toFixed(2)}</span>
        </div>
      </div>
      <div
        ref={containerRef}
        className="flex-1 min-h-[400px] bg-slate-900 rounded-b-lg border border-slate-700 border-t-0"
      />
    </div>
  );
}
