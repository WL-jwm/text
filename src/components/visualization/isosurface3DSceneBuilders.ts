/**
 * 拆分自 Isosurface3D.tsx — 3D 场景对象构建器
 * 等值面网格 / 等值线 / 站点标注 / 坐标轴 / 色标（返回待加入 scene 的 THREE 对象列表）
 */

import * as THREE from 'three';
import type { InterpolationGrid, InterpolationPoint, ColorStop } from '../../utils/idwInterpolation';
import { lerpColor, extractContours, createTextSprite } from './isosurface3DUtils';

/** 等值面网格 + 线框（返回 [mesh, wireframe]） */
export function buildSurfaceObjects(
  grid: InterpolationGrid,
  zScale: number,
  colorStops: ColorStop[]
): THREE.Object3D[] | null {
  const { cols, rows, values, nodata } = grid;
  if (cols < 2 || rows < 2) return null;

  const geometry = new THREE.PlaneGeometry(
    cols, rows, cols - 1, rows - 1,
  );
  geometry.rotateX(-Math.PI / 2);

  const positions = geometry.attributes.position;
  const colors = new Float32Array(positions.count * 3);

  for (let i = 0; i < positions.count; i++) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const val = values[r]?.[c] ?? nodata;

    if (val === nodata) {
      positions.setY(i, 0);
      colors[i * 3] = 0.1;
      colors[i * 3 + 1] = 0.1;
      colors[i * 3 + 2] = 0.15;
    } else {
      positions.setY(i, val * zScale);
      const color = lerpColor(colorStops, val);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
  }

  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();

  const material = new THREE.MeshPhongMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    flatShading: false,
    shininess: 30,
    transparent: true,
    opacity: 0.9,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(cols / 2, 0, rows / 2);

  const wireframe = new THREE.LineSegments(
    new THREE.WireframeGeometry(geometry),
    new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.15 }),
  );
  wireframe.position.copy(mesh.position);

  return [mesh, wireframe];
}

/** 等值线（Marching Squares 提取后转为线段对象） */
export function buildContourObjects(
  grid: InterpolationGrid,
  levels: number[],
  zScale: number
): THREE.Object3D[] {
  const { cols, rows } = grid;
  const objects: THREE.Object3D[] = [];
  const contours = extractContours(grid, levels);
  for (const contour of contours) {
    if (contour.points.length < 2) continue;

    const lineGeometry = new THREE.BufferGeometry().setFromPoints(
      contour.points.map(p => new THREE.Vector3(
        p.x + cols / 2,
        p.z * zScale + 0.1, // 略微抬高避免 Z-fighting
        p.y + rows / 2,
      )),
    );

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.5,
    });

    objects.push(new THREE.LineSegments(lineGeometry, lineMaterial));
  }
  return objects;
}

/** 监测站点小球 + 标签 */
export function buildStationObjects(
  points: InterpolationPoint[],
  grid: InterpolationGrid,
  zScale: number
): THREE.Object3D[] {
  const { cols, rows, bounds } = grid;
  const lngRange = bounds.maxLng - bounds.minLng;
  const latRange = bounds.maxLat - bounds.minLat;
  const objects: THREE.Object3D[] = [];

  for (const pt of points) {
    const px = ((pt.x - bounds.minLng) / lngRange) * cols;
    const py = ((bounds.maxLat - pt.y) / latRange) * rows;

    // 站点小球
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 16, 16),
      new THREE.MeshPhongMaterial({ color: 0xffffff, emissive: 0x444444 }),
    );
    sphere.position.set(px, (pt.value * zScale) + 1, py);
    objects.push(sphere);

    // 站点标签
    const label = createTextSprite(pt.label ?? pt.x.toFixed(2));
    label.position.set(px, (pt.value * zScale) + 3, py);
    objects.push(label);
  }
  return objects;
}

/** 坐标轴组（X 经度 / Z 纬度 / Y 数值） */
export function buildAxisObjects(cols: number, rows: number): THREE.Object3D[] {
  const axesGroup = new THREE.Group();
  const axisLength = Math.max(cols, rows) * 0.6;

  // X 轴（经度方向）
  const xAxis = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(axisLength, 0, 0),
    ]),
    new THREE.LineBasicMaterial({ color: 0xef4444 }),
  );
  axesGroup.add(xAxis);

  // Z 轴（纬度方向）
  const zAxis = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, axisLength),
    ]),
    new THREE.LineBasicMaterial({ color: 0x22c55e }),
  );
  axesGroup.add(zAxis);

  // Y 轴（数值方向）
  const yAxis = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, axisLength * 0.5, 0),
    ]),
    new THREE.LineBasicMaterial({ color: 0x3b82f6 }),
  );
  axesGroup.add(yAxis);

  return [axesGroup];
}

/** 色标柱 + 上下限标签 */
export function buildColorBarObjects(
  colorStops: ColorStop[],
  cols: number
): THREE.Object3D[] {
  const objects: THREE.Object3D[] = [];
  const barWidth = 1.5;
  const barHeight = 15;
  const barSegments = 60;
  const barGeometry = new THREE.PlaneGeometry(barWidth, barHeight, 1, barSegments);
  barGeometry.rotateX(-Math.PI / 2);

  const barColors = new Float32Array(barSegments * 3 * 2); // 每段 2 顶点
  const validMin = colorStops[0]!.value;
  const validMax = colorStops[colorStops.length - 1]!.value;

  for (let i = 0; i < barSegments; i++) {
    const t = i / barSegments;
    const val = validMin + (validMax - validMin) * (1 - t); // 从上到下递减
    const color = lerpColor(colorStops, val);
    for (let j = 0; j < 2; j++) {
      const idx = (i * 2 + j) * 3;
      barColors[idx] = color.r;
      barColors[idx + 1] = color.g;
      barColors[idx + 2] = color.b;
    }
  }

  barGeometry.setAttribute('color', new THREE.BufferAttribute(barColors, 3));
  const barMaterial = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const bar = new THREE.Mesh(barGeometry, barMaterial);
  bar.position.set(cols + 3, barHeight / 2, 0);
  objects.push(bar);

  // 色标标签
  const maxLabel = createTextSprite(validMax.toFixed(1), '#ffffff');
  maxLabel.position.set(cols + 3, barHeight + 1, 0);
  maxLabel.scale.set(5, 1.5, 1);
  objects.push(maxLabel);

  const minLabel = createTextSprite(validMin.toFixed(1), '#ffffff');
  minLabel.position.set(cols + 3, -1, 0);
  minLabel.scale.set(5, 1.5, 1);
  objects.push(minLabel);

  return objects;
}
