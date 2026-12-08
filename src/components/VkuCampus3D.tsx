// SPDX-License-Identifier: Apache-2.0
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  VKU_BUILDINGS,
  ZONE_META,
  type AssetStatus,
  type PersistedVkuAsset,
  type VkuBuildingSpec,
} from '../data/vkuCampus';

export type CameraPresetId = 'overview' | 'sports' | 'admin-a' | 'academic-b' | 'dorm' | 'top';
export type VisualTheme = 'daylight' | 'cyber';

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export const CAMERA_PRESETS: CameraPreset[] = [
  { id: 'overview', label: 'Toàn cảnh VKU', position: [104, 92, 114], target: [-2, 0, -2] },
  { id: 'sports', label: 'Khu Thể thao', position: [38, 42, -16], target: [-8, 1, -68] },
  { id: 'admin-a', label: 'Tòa H & Khu A', position: [44, 38, 18], target: [4, 4, -26] },
  { id: 'academic-b', label: 'Giảng đường B & Lab', position: [46, 40, 62], target: [0, 3, 22] },
  { id: 'dorm', label: 'KTX Việt - Hàn', position: [36, 36, 114], target: [-15, 3, 72] },
  { id: 'top', label: 'Góc nhìn Map', position: [0, 205, 16], target: [0, 0, -4] },
];

const STATUS_HEX: Record<AssetStatus, number> = {
  operational: 0x10b981,
  maintenance: 0xf59e0b,
  warning: 0xf43f5e,
};

function makeFacadeTexture(
  wallColor: string,
  glassColor: string,
  litColor: string | null,
  floors: number,
  cols: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = wallColor;
  ctx.fillRect(0, 0, 256, 256);

  const rowH = 256 / Math.max(floors, 2);
  const colW = 256 / Math.max(cols, 4);
  for (let r = 0; r < floors; r += 1) {
    // Spandrel shadow band
    ctx.fillStyle = 'rgba(15, 23, 42, 0.08)';
    ctx.fillRect(0, r * rowH, 256, 3);
    for (let c = 0; c < cols; c += 1) {
      const lit = litColor && ((r * 7 + c * 13) % 5 === 0 || (r + c) % 4 === 1);
      ctx.fillStyle = lit ? litColor : glassColor;
      ctx.fillRect(c * colW + 4, r * rowH + rowH * 0.24, colW - 8, rowH * 0.56);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function makeSportsPitchTexture(kind: 'athletic' | 'mini' | 'tennis'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;

  if (kind === 'athletic') {
    ctx.fillStyle = '#c85a3c';
    ctx.fillRect(0, 0, 512, 768);
    // Oval running lane rings
    for (let i = 0; i < 6; i += 1) {
      ctx.strokeStyle = i === 0 || i === 5 ? '#f8fafc' : 'rgba(255,255,255,0.45)';
      ctx.lineWidth = i === 0 || i === 5 ? 4 : 2;
      const pad = 26 + i * 16;
      ctx.beginPath();
      ctx.roundRect(pad, pad, 512 - pad * 2, 768 - pad * 2, 180 - i * 14);
      ctx.stroke();
    }
    // Inner turf
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.roundRect(118, 118, 276, 532, 95);
    ctx.fill();
    // Pitch stripes
    ctx.fillStyle = '#15803d';
    for (let y = 140; y < 620; y += 56) {
      ctx.fillRect(142, y, 228, 28);
    }
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.strokeRect(148, 164, 216, 440);
    ctx.beginPath();
    ctx.moveTo(148, 384);
    ctx.lineTo(364, 384);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, 384, 42, 0, Math.PI * 2);
    ctx.stroke();
  } else if (kind === 'mini') {
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(0, 0, 512, 768);
    ctx.fillStyle = '#15803d';
    for (let y = 0; y < 768; y += 64) {
      ctx.fillRect(0, y, 512, 32);
    }
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.strokeRect(28, 28, 456, 712);
    ctx.beginPath();
    ctx.moveTo(28, 384);
    ctx.lineTo(484, 384);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, 384, 58, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(156, 28, 200, 96);
    ctx.strokeRect(156, 644, 200, 96);
  } else {
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(0, 0, 512, 768);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(72, 96, 368, 576);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.strokeRect(72, 96, 368, 576);
    ctx.strokeRect(116, 96, 280, 576);
    ctx.beginPath();
    ctx.moveTo(72, 384);
    ctx.lineTo(440, 384);
    ctx.moveTo(116, 232);
    ctx.lineTo(396, 232);
    ctx.moveTo(116, 536);
    ctx.lineTo(396, 536);
    ctx.moveTo(256, 232);
    ctx.lineTo(256, 536);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface ProjectedLabel {
  id: string;
  label: string;
  x: number;
  y: number;
  visible: boolean;
  zoneColor: string;
  count: number;
}

export function VkuCampus3D({
  assets,
  selectedAssetId,
  selectedBuildingId,
  preset,
  theme,
  showLabels,
  onSelectAsset,
  onSelectBuilding,
}: {
  assets: PersistedVkuAsset[];
  selectedAssetId: string | null;
  selectedBuildingId: string | null;
  preset: CameraPreset;
  theme: VisualTheme;
  showLabels: boolean;
  onSelectAsset: (id: string) => void;
  onSelectBuilding: (building: VkuBuildingSpec) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [labels, setLabels] = useState<ProjectedLabel[]>([]);
  const [hoveredAssetId, setHoveredAssetId] = useState<string | null>(null);

  const selectedAssetRef = useRef(selectedAssetId);
  selectedAssetRef.current = selectedAssetId;
  const selectedBuildingRef = useRef(selectedBuildingId);
  selectedBuildingRef.current = selectedBuildingId;
  const onSelectAssetRef = useRef(onSelectAsset);
  onSelectAssetRef.current = onSelectAsset;
  const onSelectBuildingRef = useRef(onSelectBuilding);
  onSelectBuildingRef.current = onSelectBuilding;
  const showLabelsRef = useRef(showLabels);
  showLabelsRef.current = showLabels;

  // Imperative handles synced when React props update
  const sceneHandlesRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    flyTo: (pos: [number, number, number], target: [number, number, number]) => void;
    rebuildMarkers: (items: PersistedVkuAsset[]) => void;
    applyTheme: (mode: VisualTheme) => void;
  } | null>(null);

  const assetCountByBuilding = useMemo(() => {
    const counts = new Map<string, number>();
    for (const a of assets) {
      counts.set(a.building_id, (counts.get(a.building_id) ?? 0) + 1);
    }
    return counts;
  }, [assets]);
  const assetCountRef = useRef(assetCountByBuilding);
  assetCountRef.current = assetCountByBuilding;

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(mount.clientWidth, 1) / Math.max(mount.clientHeight, 1),
      0.5,
      600,
    );
    camera.position.set(...preset.position);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minDistance = 18;
    controls.maxDistance = 260;
    controls.target.set(...preset.target);
    controls.update();

    // Lighting rig
    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0xcbd5e1, 0.9);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.55);
    sunLight.position.set(72, 115, 58);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 20;
    sunLight.shadow.camera.far = 320;
    const d = 115;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.45);
    rimLight.position.set(-70, 50, -80);
    scene.add(rimLight);

    // Base ground matching VKU campus map footprint
    const baseGeo = new THREE.BoxGeometry(132, 1.2, 224);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.95 });
    const baseGround = new THREE.Mesh(baseGeo, baseMat);
    baseGround.position.set(0, -0.6, 0);
    baseGround.receiveShadow = true;
    scene.add(baseGround);

    // Outer Da Nang urban backdrop plane
    const outerGround = new THREE.Mesh(
      new THREE.PlaneGeometry(520, 520),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 1 }),
    );
    outerGround.rotation.x = -Math.PI / 2;
    outerGround.position.y = -1.25;
    outerGround.receiveShadow = true;
    scene.add(outerGround);

    // Road Network matching the exact Google Maps image
    const roadMat = new THREE.MeshStandardMaterial({ color: 0xb6c7d9, roughness: 0.88 });
    const roadGroup = new THREE.Group();
    const addRoad = (x: number, z: number, w: number, l: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, l), roadMat);
      m.position.set(x, 0.08, z);
      m.receiveShadow = true;
      roadGroup.add(m);
    };

    // Main perimeter ring & internal avenues from map
    addRoad(-47, -5, 4.2, 166); // West Perimeter
    addRoad(47, -2, 4.2, 162); // East Perimeter
    addRoad(-32, -91, 32, 3.8); // NW North loop
    addRoad(32, -91, 32, 3.8); // NE North loop
    addRoad(-20, -76, 3.4, 32); // North mid-west road beside Mini pitch
    addRoad(20, -70, 3.4, 46); // North east road beside Athletic Field
    addRoad(-34, -71, 26, 3.0); // Cross between Mini & Tennis
    addRoad(0, -45, 96, 4.2); // E-W Avenue below Sports Zone
    addRoad(-16, 0, 4.2, 92); // Central N-S Spine (-45 -> +47)
    addRoad(14, -29, 3.2, 32); // Internal street between H & Khu A
    addRoad(29, -31, 32, 3.0); // Internal street inside Khu A
    addRoad(0, -13, 98, 4.4); // Main E-W Entrance Avenue
    addRoad(0, 7, 94, 3.8); // E-W Avenue north of B & Lab
    addRoad(16, 29, 62, 3.0); // Street between Giảng đường B & B3
    addRoad(0, 44, 96, 4.0); // E-W Avenue south of Lab & B3
    addRoad(-20, 51, 3.2, 14); // SW cul-de-sac spur
    addRoad(-15, 57, 13, 3.0); // SW cul-de-sac horizontal turn
    addRoad(10, 56, 3.2, 24); // SE cul-de-sac spur
    // South curved perimeter near KTX
    addRoad(-2, 94, 72, 4.4);
    addRoad(-42, 84, 14, 4.2);
    const swCurve = new THREE.Mesh(new THREE.BoxGeometry(18, 0.16, 4.2), roadMat);
    swCurve.position.set(-42, 0.08, 86);
    swCurve.rotation.y = -0.7;
    roadGroup.add(swCurve);
    const seCurve = new THREE.Mesh(new THREE.BoxGeometry(22, 0.16, 4.2), roadMat);
    seCurve.position.set(39, 0.08, 85);
    seCurve.rotation.y = 0.68;
    roadGroup.add(seCurve);
    scene.add(roadGroup);

    // Subtle green lawns & plazas matching campus gardens
    const lawnMat = new THREE.MeshStandardMaterial({ color: 0xd1fae5, roughness: 0.95 });
    const addLawn = (x: number, z: number, w: number, l: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, l), lawnMat);
      m.position.set(x, 0.04, z);
      m.receiveShadow = true;
      scene.add(m);
    };
    addLawn(29, -68, 12, 38);
    addLawn(30, -3, 28, 14);
    addLawn(-2, -3, 24, 14);
    addLawn(26, 68, 28, 32);

    // Building materials + generated window textures
    const creamFacadeDay = makeFacadeTexture('#ede9d8', '#64748b', null, 5, 10);
    const warmBrickFacadeDay = makeFacadeTexture('#e2e8f0', '#475569', null, 5, 12);
    const labFacadeDay = makeFacadeTexture('#e5e7eb', '#0284c7', null, 4, 8);
    const dormFacadeDay = makeFacadeTexture('#f1f5f9', '#475569', null, 5, 12);

    const roofLightMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
    const roofSlateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65 });
    const glassAtriumMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.18,
      metalness: 0.35,
      transparent: true,
      opacity: 0.82,
    });
    const solarPanelMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a8a,
      roughness: 0.25,
      metalness: 0.6,
    });

    const buildingGroups = new Map<string, THREE.Group>();
    const clickableBuildings: THREE.Object3D[] = [];
    const highlightMeshes = new Map<string, THREE.Mesh>();

    const registerBuilding = (id: string, group: THREE.Group, footprintW: number, footprintL: number) => {
      group.userData = { buildingId: id };
      buildingGroups.set(id, group);
      scene.add(group);
      group.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.userData.buildingId = id;
          child.castShadow = true;
          child.receiveShadow = true;
          clickableBuildings.push(child);
        }
      });

      const spec = VKU_BUILDINGS.find((b) => b.id === id);
      if (spec) {
        const ring = new THREE.Mesh(
          new THREE.BoxGeometry(footprintW + 2.2, 0.18, footprintL + 2.2),
          new THREE.MeshBasicMaterial({
            color: ZONE_META[spec.zone].color,
            transparent: true,
            opacity: 0.0,
          }),
        );
        ring.position.set(spec.center[0], 0.12, spec.center[1]);
        scene.add(ring);
        highlightMeshes.set(id, ring);
      }
    };

    const makeBlock = (
      x: number,
      z: number,
      w: number,
      h: number,
      l: number,
      facadeTex: THREE.CanvasTexture,
      roofMat: THREE.Material = roofLightMat,
      solar = false,
    ) => {
      const grp = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ map: facadeTex, roughness: 0.72 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, l), [
        bodyMat,
        bodyMat,
        roofMat,
        bodyMat,
        bodyMat,
        bodyMat,
      ]);
      body.position.set(x, h / 2, z);
      grp.add(body);

      // Architectural parapet edge
      const parapet = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.35, 0.45, l + 0.35),
        roofSlateMat,
      );
      parapet.position.set(x, h + 0.1, z);
      grp.add(parapet);

      if (solar) {
        const panels = new THREE.Mesh(new THREE.BoxGeometry(w * 0.62, 0.25, l * 0.48), solarPanelMat);
        panels.position.set(x, h + 0.45, z);
        panels.rotation.x = 0.14;
        grp.add(panels);
      }
      return grp;
    };

    // 1. Sports Zone: Athletic Field (Center-North)
    {
      const g = new THREE.Group();
      const stadiumTex = makeSportsPitchTexture('athletic');
      const stadiumMat = new THREE.MeshStandardMaterial({ map: stadiumTex, roughness: 0.85 });
      const field = new THREE.Mesh(new THREE.BoxGeometry(30, 0.35, 42), stadiumMat);
      field.position.set(0, 0.18, -68);
      g.add(field);
      // 4 LED Floodlight Masts
      for (const [fx, fz] of [
        [-14, -84],
        [14, -84],
        [-14, -52],
        [14, -52],
      ]) {
        const pole = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.32, 9.5, 8),
          roofSlateMat,
        );
        pole.position.set(fx, 4.75, fz);
        g.add(pole);
        const lamp = new THREE.Mesh(
          new THREE.BoxGeometry(1.6, 0.8, 0.6),
          new THREE.MeshBasicMaterial({ color: 0xfef08a }),
        );
        lamp.position.set(fx, 9.6, fz);
        g.add(lamp);
      }
      registerBuilding('vku-athletic-field', g, 31, 43);
    }

    // 2. Mini Football Pitch (NW)
    {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ map: makeSportsPitchTexture('mini'), roughness: 0.88 });
      const pitch = new THREE.Mesh(new THREE.BoxGeometry(19, 0.3, 18), mat);
      pitch.position.set(-34, 0.16, -81);
      g.add(pitch);
      registerBuilding('vku-mini-football', g, 20, 19);
    }

    // 3. Tennis Court (Mid-NW)
    {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ map: makeSportsPitchTexture('tennis'), roughness: 0.85 });
      const court = new THREE.Mesh(new THREE.BoxGeometry(19, 0.3, 14), mat);
      court.position.set(-34, 0.16, -56);
      g.add(court);
      const net = new THREE.Mesh(new THREE.BoxGeometry(11, 0.85, 0.18), roofLightMat);
      net.position.set(-34, 0.65, -56);
      g.add(net);
      registerBuilding('vku-tennis', g, 20, 15);
    }

    // 4. Khu K / Văn phòng (Central-West Cream Block)
    {
      const g = makeBlock(-33, -29, 17, 9.2, 23, creamFacadeDay, roofLightMat, true);
      registerBuilding('vku-office-k', g, 18, 24);
    }

    // 5. Iconic H-Shaped Building (Tòa H Trung Tâm)
    {
      const g = new THREE.Group();
      g.add(makeBlock(-2, -31.5, 22, 10.6, 5.2, creamFacadeDay, roofLightMat, true));
      g.add(makeBlock(-2, -20.5, 22, 10.6, 5.2, creamFacadeDay, roofLightMat, true));
      g.add(makeBlock(-2, -26, 7.2, 8.8, 7.2, labFacadeDay, roofSlateMat, false));
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(7.6, 4.2, 6.2), glassAtriumMat);
      bridge.position.set(-2, 6.2, -26);
      g.add(bridge);
      registerBuilding('vku-hall-h', g, 23, 18);
    }

    // 6. Khu A (3 Parallel Horizontal Wings on East)
    {
      const g = new THREE.Group();
      g.add(makeBlock(29, -37.5, 26, 6.5, 4.6, warmBrickFacadeDay, roofLightMat, false));
      g.add(makeBlock(29, -24.5, 26, 11.0, 5.6, warmBrickFacadeDay, roofLightMat, true));
      g.add(makeBlock(29, -17.5, 26, 11.0, 5.6, warmBrickFacadeDay, roofLightMat, true));
      const spine = new THREE.Mesh(new THREE.BoxGeometry(4.2, 9.4, 24), glassAtriumMat);
      spine.position.set(41, 4.7, -27);
      g.add(spine);
      registerBuilding('vku-building-a', g, 28, 25);
    }

    // 7. Khu Dịch vụ & Căng tin (West below main avenue)
    {
      const g = new THREE.Group();
      g.add(makeBlock(-29, -1, 13, 5.2, 5.4, warmBrickFacadeDay, roofSlateMat, false));
      g.add(makeBlock(-37, 0, 5.5, 4.8, 9.2, warmBrickFacadeDay, roofSlateMat, false));
      registerBuilding('vku-service', g, 19, 11);
    }

    // 8. Khu Thực hành & Lab C/D (Lower-Left multi-wing complex)
    {
      const g = new THREE.Group();
      g.add(makeBlock(-34, 15, 14, 9.0, 5.5, labFacadeDay, roofSlateMat, true));
      g.add(makeBlock(-38, 25, 6.2, 9.4, 21, labFacadeDay, roofSlateMat, false));
      g.add(makeBlock(-29, 32, 13, 8.2, 6.0, labFacadeDay, roofSlateMat, true));
      registerBuilding('vku-lab-cd', g, 17, 29);
    }

    // 9. Giảng đường B - Khu K (2 Parallel Long Wings + 4 Cross Bridges)
    {
      const g = new THREE.Group();
      g.add(makeBlock(14, 13, 46, 9.4, 4.8, warmBrickFacadeDay, roofLightMat, true));
      g.add(makeBlock(14, 23, 46, 9.4, 4.8, warmBrickFacadeDay, roofLightMat, true));
      for (const bx of [-3, 10, 21, 32]) {
        const connector = makeBlock(bx, 18, 4.4, 8.2, 6.2, labFacadeDay, roofSlateMat, false);
        g.add(connector);
      }
      registerBuilding('vku-building-b', g, 47, 16);
    }

    // 10. Trung tâm Học liệu & Data Center B3 (South-Right of B)
    {
      const g = makeBlock(30, 35, 25, 8.8, 6.4, labFacadeDay, roofSlateMat, true);
      const atrium = new THREE.Mesh(new THREE.BoxGeometry(6, 7.6, 6.8), glassAtriumMat);
      atrium.position.set(22, 3.8, 35);
      g.add(atrium);
      registerBuilding('vku-building-b3', g, 26, 8);
    }

    // 11. Cụm KTX Việt - Hàn | VKU (4 Dormitory Blocks at South)
    {
      const g = new THREE.Group();
      g.add(makeBlock(-17, 60, 27, 10.2, 5.4, dormFacadeDay, roofSlateMat, true)); // K1
      g.add(makeBlock(-26, 71, 18, 10.2, 5.4, dormFacadeDay, roofSlateMat, false)); // K2
      g.add(makeBlock(-2, 72, 6.2, 10.2, 19, dormFacadeDay, roofSlateMat, true)); // K3
      g.add(makeBlock(-17, 84, 27, 10.2, 5.4, dormFacadeDay, roofSlateMat, false)); // K4
      registerBuilding('vku-ktx', g, 38, 30);
    }

    // Lush Campus Trees (InstancedMesh)
    const treePositions: Array<[number, number]> = [];
    for (let z = -86; z <= 82; z += 11) {
      treePositions.push([-50, z], [50, z]);
    }
    for (let x = -40; x <= 40; x += 12) {
      if (Math.abs(x) > 5) {
        treePositions.push([x, -41.5], [x, -9.5], [x, 4.0], [x, 41.0]);
      }
    }
    // Decorative trees around Athletic Field & Courtyards
    treePositions.push(
      [-22, -62], [-22, -74], [22, -62], [22, -74],
      [6, -3], [16, -2], [28, -3], [36, 48], [26, 56],
    );
    const trunkGeo = new THREE.CylinderGeometry(0.24, 0.34, 2.2, 6);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
    const crownGeo = new THREE.DodecahedronGeometry(1.55, 1);
    const crownMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.85 });
    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treePositions.length);
    const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, treePositions.length);
    trunkInst.castShadow = true;
    crownInst.castShadow = true;
    const dummy = new THREE.Object3D();
    treePositions.forEach(([tx, tz], i) => {
      dummy.position.set(tx, 1.1, tz);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);

      const scale = 0.85 + ((i * 17) % 5) * 0.1;
      dummy.position.set(tx, 2.8, tz);
      dummy.scale.set(scale, scale * 1.1, scale);
      dummy.updateMatrix();
      crownInst.setMatrixAt(i, dummy.matrix);
    });
    scene.add(trunkInst);
    scene.add(crownInst);

    // Subtle surrounding Da Nang context blocks outside campus (ghost silhouettes)
    const ghostMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.45,
      roughness: 0.95,
    });
    for (const [gx, gz, gw, gh, gl] of [
      [76, -55, 16, 8, 22],
      [76, -15, 18, 10, 18],
      [78, 35, 14, 7, 24],
      [-76, -40, 18, 7, 20],
      [-76, 15, 16, 9, 26],
      [-74, 70, 20, 8, 16],
    ]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(gw, gh, gl), ghostMat);
      m.position.set(gx, gh / 2 - 1.2, gz);
      scene.add(m);
    }

    // Live Asset 3D Markers Container
    const markersGroup = new THREE.Group();
    scene.add(markersGroup);

    const markerEntries: Array<{
      id: string;
      beacon: THREE.Mesh;
      ring: THREE.Mesh;
      baseY: number;
    }> = [];
    let clickableMarkers: THREE.Object3D[] = [];

    const rebuildMarkers = (items: PersistedVkuAsset[]) => {
      while (markersGroup.children.length > 0) {
        markersGroup.remove(markersGroup.children[0]);
      }
      markerEntries.length = 0;
      clickableMarkers = [];

      items.forEach((asset) => {
        const [px, py, pz] = asset.position_3d;
        const hex = STATUS_HEX[asset.status] ?? 0x10b981;
        const building = VKU_BUILDINGS.find((b) => b.id === asset.building_id);
        const groundY = Math.max((building?.topY ?? 1) - 0.5, 0.25);

        // Vertical tether line
        const lineHeight = Math.max(py - groundY, 2.0);
        const pole = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.11, lineHeight, 8),
          new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.65 }),
        );
        pole.position.set(px, groundY + lineHeight / 2, pz);
        markersGroup.add(pole);

        // Pulsing ring at base
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.9, 1.55, 24),
          new THREE.MeshBasicMaterial({
            color: hex,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.7,
          }),
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(px, groundY + 0.15, pz);
        markersGroup.add(ring);

        // Octahedron beacon
        const beacon = new THREE.Mesh(
          new THREE.OctahedronGeometry(1.35, 0),
          new THREE.MeshStandardMaterial({
            color: hex,
            emissive: hex,
            emissiveIntensity: 0.45,
            roughness: 0.2,
            metalness: 0.25,
          }),
        );
        beacon.position.set(px, py, pz);
        beacon.userData = { assetId: asset.id };
        markersGroup.add(beacon);

        // Invisible larger hit sphere for effortless clicking
        const hit = new THREE.Mesh(
          new THREE.SphereGeometry(2.3, 8, 8),
          new THREE.MeshBasicMaterial({ visible: false }),
        );
        hit.position.set(px, py, pz);
        hit.userData = { assetId: asset.id };
        markersGroup.add(hit);

        clickableMarkers.push(beacon, hit);
        markerEntries.push({ id: asset.id, beacon, ring, baseY: py });
      });
    };

    const applyTheme = (mode: VisualTheme) => {
      if (mode === 'cyber') {
        scene.background = new THREE.Color(0x060b19);
        scene.fog = new THREE.FogExp2(0x060b19, 0.0028);
        baseMat.color.setHex(0x0f172a);
        (outerGround.material as THREE.MeshStandardMaterial).color.setHex(0x020617);
        roadMat.color.setHex(0x1e293b);
        lawnMat.color.setHex(0x064e3b);
        ghostMat.color.setHex(0x1e293b);
        hemiLight.intensity = 0.55;
        sunLight.intensity = 0.9;
        rimLight.intensity = 0.9;
        creamFacadeDay.image = makeFacadeTexture('#1e293b', '#0f172a', '#fde68a', 5, 10).image;
        creamFacadeDay.needsUpdate = true;
        warmBrickFacadeDay.image = makeFacadeTexture('#1e293b', '#0f172a', '#7dd3fc', 5, 12).image;
        warmBrickFacadeDay.needsUpdate = true;
        labFacadeDay.image = makeFacadeTexture('#0f172a', '#0284c7', '#38bdf8', 4, 8).image;
        labFacadeDay.needsUpdate = true;
        dormFacadeDay.image = makeFacadeTexture('#1e293b', '#0f172a', '#fcd34d', 5, 12).image;
        dormFacadeDay.needsUpdate = true;
      } else {
        scene.background = new THREE.Color(0xeef4fb);
        scene.fog = new THREE.FogExp2(0xeef4fb, 0.0018);
        baseMat.color.setHex(0xf4f7fb);
        (outerGround.material as THREE.MeshStandardMaterial).color.setHex(0xe2e8f0);
        roadMat.color.setHex(0xb4c6dc);
        lawnMat.color.setHex(0xdcfce7);
        ghostMat.color.setHex(0xe2e8f0);
        hemiLight.intensity = 0.95;
        sunLight.intensity = 1.55;
        rimLight.intensity = 0.45;
        creamFacadeDay.image = makeFacadeTexture('#efe8d6', '#64748b', null, 5, 10).image;
        creamFacadeDay.needsUpdate = true;
        warmBrickFacadeDay.image = makeFacadeTexture('#e2e8f0', '#475569', null, 5, 12).image;
        warmBrickFacadeDay.needsUpdate = true;
        labFacadeDay.image = makeFacadeTexture('#e5e7eb', '#0284c7', null, 4, 8).image;
        labFacadeDay.needsUpdate = true;
        dormFacadeDay.image = makeFacadeTexture('#f1f5f9', '#475569', null, 5, 12).image;
        dormFacadeDay.needsUpdate = true;
      }
    };

    // Camera transition state
    let flyState: {
      startPos: THREE.Vector3;
      endPos: THREE.Vector3;
      startTarget: THREE.Vector3;
      endTarget: THREE.Vector3;
      progress: number;
    } | null = null;

    const flyTo = (pos: [number, number, number], target: [number, number, number]) => {
      flyState = {
        startPos: camera.position.clone(),
        endPos: new THREE.Vector3(...pos),
        startTarget: controls.target.clone(),
        endTarget: new THREE.Vector3(...target),
        progress: 0,
      };
    };

    sceneHandlesRef.current = {
      scene,
      camera,
      controls,
      flyTo,
      rebuildMarkers,
      applyTheme,
    };

    applyTheme(theme);
    rebuildMarkers(assets);

    // Raycasting for hover + click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const onPointerDown = (event: PointerEvent) => {
      downPos = { x: event.clientX, y: event.clientY };
    };

    const getHit = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const markerHits = raycaster.intersectObjects(clickableMarkers, false);
      if (markerHits.length > 0) {
        return { assetId: String(markerHits[0].object.userData.assetId) };
      }
      const bHits = raycaster.intersectObjects(clickableBuildings, false);
      if (bHits.length > 0) {
        return { buildingId: String(bHits[0].object.userData.buildingId) };
      }
      return null;
    };

    const onPointerMove = (event: PointerEvent) => {
      const hit = getHit(event);
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
      setHoveredAssetId(hit?.assetId ?? null);
    };

    const onPointerUp = (event: PointerEvent) => {
      const dist = Math.hypot(event.clientX - downPos.x, event.clientY - downPos.y);
      if (dist > 6) return;
      const hit = getHit(event);
      if (hit?.assetId) {
        onSelectAssetRef.current(hit.assetId);
      } else if (hit?.buildingId) {
        const b = VKU_BUILDINGS.find((item) => item.id === hit.buildingId);
        if (b) onSelectBuildingRef.current(b);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!mount) return;
      const w = Math.max(mount.clientWidth, 1);
      const h = Math.max(mount.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    let rafId = 0;
    let frameCount = 0;
    const clock = new THREE.Clock();
    const vec = new THREE.Vector3();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (flyState) {
        flyState.progress = Math.min(1, flyState.progress + 0.045);
        const ease = 1 - Math.pow(1 - flyState.progress, 3);
        camera.position.lerpVectors(flyState.startPos, flyState.endPos, ease);
        controls.target.lerpVectors(flyState.startTarget, flyState.endTarget, ease);
        if (flyState.progress >= 1) flyState = null;
      }

      controls.update();

      // Animate markers + selection state
      for (const entry of markerEntries) {
        const isSelected = selectedAssetRef.current === entry.id;
        entry.beacon.rotation.y = elapsed * (isSelected ? 2.4 : 1.1);
        entry.beacon.position.y = entry.baseY + Math.sin(elapsed * 2.2 + entry.baseY) * 0.45;
        const s = isSelected ? 1.45 + Math.sin(elapsed * 5) * 0.12 : 1;
        entry.beacon.scale.setScalar(s);
        const pulse = 1 + ((elapsed * 1.4 + entry.baseY * 0.2) % 1) * 0.7;
        entry.ring.scale.setScalar(isSelected ? 1.65 : pulse);
        (entry.ring.material as THREE.MeshBasicMaterial).opacity = isSelected
          ? 0.9
          : 0.75 * (1 - ((elapsed * 1.4 + entry.baseY * 0.2) % 1));
      }

      // Building highlight ground frame
      for (const [bId, mesh] of highlightMeshes) {
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = selectedBuildingRef.current === bId ? 0.34 : 0;
      }

      renderer.render(scene, camera);

      // Update projected building labels every 2 frames for silky perf
      frameCount += 1;
      if (showLabelsRef.current && frameCount % 2 === 0 && mount) {
        const width = mount.clientWidth;
        const height = mount.clientHeight;
        const nextLabels: ProjectedLabel[] = VKU_BUILDINGS.map((b) => {
          vec.set(b.center[0], b.topY + 1.8, b.center[1]);
          vec.project(camera);
          const visible = vec.z > 0 && vec.z < 1 && Math.abs(vec.x) < 0.98 && Math.abs(vec.y) < 0.96;
          return {
            id: b.id,
            label: b.shortLabel,
            x: (vec.x * 0.5 + 0.5) * width,
            y: (-(vec.y * 0.5) + 0.5) * height,
            visible,
            zoneColor: ZONE_META[b.zone].color,
            count: assetCountRef.current.get(b.id) ?? 0,
          };
        });
        setLabels(nextLabels);
      }
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    sceneHandlesRef.current?.rebuildMarkers(assets);
  }, [assets]);

  useEffect(() => {
    sceneHandlesRef.current?.applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    sceneHandlesRef.current?.flyTo(preset.position, preset.target);
  }, [preset]);

  const hoveredAsset = useMemo(
    () => assets.find((a) => a.id === hoveredAssetId) ?? null,
    [assets, hoveredAssetId],
  );

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div ref={containerRef} className="h-full w-full" />

      {/* Projected 3D Building Labels */}
      {showLabels ? (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {labels
            .filter((l) => l.visible)
            .map((l) => {
              const active = selectedBuildingId === l.id;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    const b = VKU_BUILDINGS.find((item) => item.id === l.id);
                    if (b) onSelectBuilding(b);
                  }}
                  style={{
                    transform: `translate3d(${l.x.toFixed(1)}px, ${l.y.toFixed(1)}px, 0) translate(-50%, -100%)`,
                  }}
                  className={`pointer-events-auto absolute left-0 top-0 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap shadow-md transition ${
                    active
                      ? 'border-indigo-400 bg-indigo-600 text-white scale-105'
                      : theme === 'cyber'
                        ? 'border-slate-700/80 bg-slate-900/85 text-slate-100 hover:border-indigo-400'
                        : 'border-slate-200 bg-white/92 text-slate-800 hover:border-indigo-400'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: l.zoneColor }}
                  />
                  <span>{l.label}</span>
                  <span className="rounded-full bg-black/10 px-1.5 font-mono text-[10px]">
                    {l.count}
                  </span>
                </button>
              );
            })}
        </div>
      ) : null}

      {/* Hover Tooltip */}
      {hoveredAsset ? (
        <div className="pointer-events-none fixed bottom-16 left-1/2 z-30 -translate-x-1/2 rounded-xl border border-slate-700/70 bg-slate-950/90 px-3.5 py-2 text-xs text-slate-100 shadow-2xl backdrop-blur">
          <p className="font-semibold">
            {hoveredAsset.asset_code} · {hoveredAsset.name}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-300">
            {hoveredAsset.floor} · {hoveredAsset.telemetry.powerKw} kW · {hoveredAsset.telemetry.tempC}°C
          </p>
        </div>
      ) : null}
    </div>
  );
}
