'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw } from 'lucide-react';
import {
  BIOMARKER_CATEGORIES,
  type BiomarkerCategoryId,
  getCategoryById,
} from '@/data/hkBiomarkers';
import type { Locale } from '@/lib/types';

export interface HumanBody3DProps {
  locale: Locale;
  activeCategory: BiomarkerCategoryId | 'all';
  highlightedCategory: BiomarkerCategoryId;
  onSelectCategory: (category: BiomarkerCategoryId) => void;
}

/**
 * Sculpted anatomical human figure in cool gallery porcelain on an architectural
 * alabaster backdrop, with understated clickable organ pinpoints.
 */
function buildHumanBodyGroup(): THREE.Group {
  const group = new THREE.Group();

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#E8E6E0'),
    roughness: 0.34,
    metalness: 0.04,
    clearcoat: 0.2,
    clearcoatRoughness: 0.35,
    transparent: true,
    opacity: 0.94,
  });

  const innerCoreMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#CFCBC2'),
    roughness: 0.55,
    metalness: 0.05,
    transparent: true,
    opacity: 0.4,
  });

  // 1. Head
  const headGeo = new THREE.SphereGeometry(0.185, 32, 24);
  headGeo.scale(0.88, 1.08, 0.94);
  const headMesh = new THREE.Mesh(headGeo, bodyMat);
  headMesh.position.set(0, 1.24, 0.01);
  group.add(headMesh);

  // 2. Neck
  const neckGeo = new THREE.CylinderGeometry(0.072, 0.088, 0.2, 24);
  const neckMesh = new THREE.Mesh(neckGeo, bodyMat);
  neckMesh.position.set(0, 0.98, 0);
  group.add(neckMesh);

  // 3. Sculpted Torso
  const torsoProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.01, -0.22),
    new THREE.Vector2(0.15, -0.2),
    new THREE.Vector2(0.24, -0.08),
    new THREE.Vector2(0.23, 0.04),
    new THREE.Vector2(0.195, 0.22),
    new THREE.Vector2(0.225, 0.42),
    new THREE.Vector2(0.275, 0.64),
    new THREE.Vector2(0.31, 0.8),
    new THREE.Vector2(0.22, 0.89),
    new THREE.Vector2(0.09, 0.92),
    new THREE.Vector2(0.01, 0.92),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoProfile, 40);
  torsoGeo.scale(1.06, 1.0, 0.64);
  const torsoMesh = new THREE.Mesh(torsoGeo, bodyMat);
  group.add(torsoMesh);

  // Inner anatomical spine axis
  const spineGeo = new THREE.CapsuleGeometry(0.032, 0.86, 8, 16);
  const spineMesh = new THREE.Mesh(spineGeo, innerCoreMat);
  spineMesh.position.set(0, 0.36, -0.055);
  group.add(spineMesh);

  // 4. Arms & Legs
  const deltoidGeo = new THREE.SphereGeometry(0.095, 20, 16);
  [-1, 1].forEach((side) => {
    const deltoid = new THREE.Mesh(deltoidGeo, bodyMat);
    deltoid.position.set(side * 0.325, 0.78, 0);
    group.add(deltoid);

    const upperArmGeo = new THREE.CapsuleGeometry(0.068, 0.36, 10, 18);
    const upperArm = new THREE.Mesh(upperArmGeo, bodyMat);
    upperArm.position.set(side * 0.375, 0.52, 0.01);
    upperArm.rotation.z = side * -0.11;
    group.add(upperArm);

    const forearmGeo = new THREE.CapsuleGeometry(0.053, 0.34, 10, 18);
    const forearm = new THREE.Mesh(forearmGeo, bodyMat);
    forearm.position.set(side * 0.415, 0.14, 0.045);
    forearm.rotation.z = side * -0.06;
    forearm.rotation.x = -0.1;
    group.add(forearm);

    const handGeo = new THREE.SphereGeometry(0.052, 16, 14);
    handGeo.scale(0.85, 1.45, 0.55);
    const hand = new THREE.Mesh(handGeo, bodyMat);
    hand.position.set(side * 0.43, -0.1, 0.07);
    group.add(hand);

    const thighGeo = new THREE.CapsuleGeometry(0.105, 0.46, 12, 20);
    const thigh = new THREE.Mesh(thighGeo, bodyMat);
    thigh.position.set(side * 0.145, -0.45, 0);
    thigh.rotation.z = side * 0.04;
    group.add(thigh);

    const calfGeo = new THREE.CapsuleGeometry(0.072, 0.48, 12, 20);
    const calf = new THREE.Mesh(calfGeo, bodyMat);
    calf.position.set(side * 0.132, -1.02, -0.015);
    group.add(calf);

    const footGeo = new THREE.CapsuleGeometry(0.046, 0.12, 8, 14);
    const foot = new THREE.Mesh(footGeo, bodyMat);
    foot.rotation.x = Math.PI / 2;
    foot.position.set(side * 0.135, -1.34, 0.065);
    group.add(foot);
  });

  // Minimal architectural floor rings
  const ringGeo = new THREE.RingGeometry(0.36, 0.375, 64);
  const ringMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#D4D1C8'),
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.8,
  });
  const baseRing = new THREE.Mesh(ringGeo, ringMat);
  baseRing.rotation.x = -Math.PI / 2;
  baseRing.position.set(0, -1.39, 0);
  group.add(baseRing);

  const outerRingGeo = new THREE.RingGeometry(0.5, 0.508, 64);
  const outerRingMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#E3E0D8'),
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.7,
  });
  const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.set(0, -1.39, 0);
  group.add(outerRing);

  return group;
}

export function HumanBody3D({
  locale,
  activeCategory,
  highlightedCategory,
  onSelectCategory,
}: HumanBody3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [hoveredCategory, setHoveredCategory] = useState<BiomarkerCategoryId | null>(null);

  const highlightedRef = useRef<BiomarkerCategoryId>(highlightedCategory);
  const targetYawRef = useRef<number>(getCategoryById(highlightedCategory).focusYaw);
  const manualYawOffsetRef = useRef<number>(0);
  const onSelectRef = useRef(onSelectCategory);

  useEffect(() => {
    onSelectRef.current = onSelectCategory;
  }, [onSelectCategory]);

  useEffect(() => {
    highlightedRef.current = highlightedCategory;
    targetYawRef.current = getCategoryById(highlightedCategory).focusYaw;
    manualYawOffsetRef.current = 0;
  }, [highlightedCategory]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    if (typeof window === 'undefined' || /jsdom/i.test(window.navigator.userAgent)) {
      setWebglReady(false);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
    camera.position.set(0, 0.05, 4.95);
    camera.lookAt(0, -0.02, 0);

    // Clean gallery daylight lighting
    const ambient = new THREE.AmbientLight('#FFFFFF', 0.82);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FAF9F6', 1.45);
    keyLight.position.set(2.8, 3.6, 4.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#D8DDE6', 0.85);
    rimLight.position.set(-3.2, 1.5, -2.6);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#F5F2EC', 0.55);
    fillLight.position.set(-2.0, -1.5, 2.5);
    scene.add(fillLight);

    const rootGroup = new THREE.Group();
    const bodyGroup = buildHumanBodyGroup();
    rootGroup.add(bodyGroup);
    scene.add(rootGroup);

    interface HotspotEntry {
      id: BiomarkerCategoryId;
      core: THREE.Mesh;
      halo: THREE.Mesh;
      hitTarget: THREE.Mesh;
    }

    const hotspots: HotspotEntry[] = [];
    const hitTargets: THREE.Object3D[] = [];

    const coreGeo = new THREE.SphereGeometry(0.046, 20, 20);
    const haloGeo = new THREE.SphereGeometry(0.088, 20, 20);
    const hitGeo = new THREE.SphereGeometry(0.145, 12, 12);

    BIOMARKER_CATEGORIES.forEach((cat) => {
      const [x, y, z] = cat.hotspotPosition;

      const coreMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#181A1F'),
        emissive: new THREE.Color('#24614A'),
        emissiveIntensity: 0.25,
        roughness: 0.3,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      core.position.set(x, y, z);
      rootGroup.add(core);

      const haloMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color('#24614A'),
        transparent: true,
        opacity: 0.2,
        depthWrite: false,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.set(x, y, z);
      rootGroup.add(halo);

      const hitMat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const hitTarget = new THREE.Mesh(hitGeo, hitMat);
      hitTarget.position.set(x, y, z);
      hitTarget.userData = { categoryId: cat.id };
      rootGroup.add(hitTarget);

      hotspots.push({ id: cat.id, core, halo, hitTarget });
      hitTargets.push(hitTarget);
    });

    const resize = () => {
      const width = container.clientWidth || 320;
      const height = container.clientHeight || 400;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(container);

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let isDragging = false;
    let dragDistance = 0;
    let lastPointerX = 0;
    let currentYaw = targetYawRef.current;

    const getHitCategory = (clientX: number, clientY: number): BiomarkerCategoryId | null => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        return (hits[0].object.userData?.categoryId as BiomarkerCategoryId) ?? null;
      }
      return null;
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDistance = 0;
      lastPointerX = e.clientX;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        dragDistance += Math.abs(dx);
        lastPointerX = e.clientX;
        manualYawOffsetRef.current += dx * 0.011;
        canvas.style.cursor = 'grabbing';
        return;
      }
      const hit = getHitCategory(e.clientX, e.clientY);
      setHoveredCategory(hit);
      canvas.style.cursor = hit ? 'pointer' : 'grab';
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (isDragging && dragDistance < 6) {
        const hit = getHitCategory(e.clientX, e.clientY);
        if (hit) {
          onSelectRef.current(hit);
        }
      }
      isDragging = false;
      canvas.style.cursor = 'grab';
    };

    const handlePointerLeave = () => {
      isDragging = false;
      setHoveredCategory(null);
      canvas.style.cursor = 'grab';
    };

    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      const desiredYaw =
        targetYawRef.current + manualYawOffsetRef.current + Math.sin(elapsed * 0.5) * 0.05;
      currentYaw += (desiredYaw - currentYaw) * 0.08;
      rootGroup.rotation.y = currentYaw;
      rootGroup.position.y = Math.sin(elapsed * 0.85) * 0.015;

      const activeId = highlightedRef.current;

      hotspots.forEach(({ id, core, halo }) => {
        const isSelected = id === activeId;
        const pulse = isSelected ? 1.15 + Math.sin(elapsed * 3.8) * 0.2 : 0.8;
        core.scale.setScalar(isSelected ? 1.25 : 0.78);
        halo.scale.setScalar(isSelected ? pulse * 1.45 : 0.9);

        const coreMat = core.material as THREE.MeshStandardMaterial;
        const haloMat = halo.material as THREE.MeshBasicMaterial;
        coreMat.color.set(isSelected ? '#24614A' : '#525660');
        coreMat.emissive.set(isSelected ? '#24614A' : '#181A1F');
        coreMat.emissiveIntensity = isSelected ? 0.65 : 0.1;
        haloMat.color.set(isSelected ? '#24614A' : '#8A8F99');
        haloMat.opacity = isSelected ? 0.28 + Math.sin(elapsed * 3.8) * 0.1 : 0.1;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      envTex.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
  }, []);

  const currentInfo = getCategoryById(hoveredCategory ?? highlightedCategory);

  const handleResetView = () => {
    manualYawOffsetRef.current = 0;
    targetYawRef.current = getCategoryById(highlightedCategory).focusYaw;
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E3DC] bg-[#F3F2EE]">
      {/* Minimal Header */}
      <div className="flex items-center justify-between border-b border-[#E5E3DC] bg-white px-5 py-3.5">
        <div>
          <p className="text-xs font-medium text-[#767A84]">
            {locale === 'zh-HK' ? '互動 3D 人體系統' : 'Interactive 3D Body Map'}
          </p>
          <p className="text-sm font-semibold text-[#181A1F]">
            {currentInfo.organName[locale]}
          </p>
        </div>
        <button
          type="button"
          onClick={handleResetView}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD9D0] bg-white px-3 py-1 text-xs font-medium text-[#525660] transition-colors hover:border-[#181A1F] hover:text-[#181A1F]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {locale === 'zh-HK' ? '重設' : 'Reset'}
        </button>
      </div>

      {/* 3D Canvas Stage */}
      <div
        ref={containerRef}
        className="relative h-[340px] w-full select-none sm:h-[390px]"
        data-testid="human-body-3d"
      >
        {webglReady ? (
          <canvas
            ref={canvasRef}
            aria-label={
              locale === 'zh-HK'
                ? '互動 3D 人體器官標記圖，點擊節點篩選生物標記'
                : 'Interactive 3D human body map. Click any organ point to inspect Hong Kong biomarkers.'
            }
            className="h-full w-full touch-none"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center px-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D8D5CD] bg-white text-sm font-semibold text-[#181A1F]">
              {currentInfo.shortLabel[locale]}
            </div>
            <p className="mt-3 text-sm font-semibold text-[#181A1F]">
              {currentInfo.organName[locale]}
            </p>
            <p className="mt-1 max-w-xs text-xs text-[#767A84]">
              {currentInfo.summary[locale]}
            </p>
          </div>
        )}

        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[#E2E0D8] bg-white/90 px-3.5 py-1 text-xs text-[#525660] backdrop-blur-xs">
          {locale === 'zh-HK'
            ? '拖曳旋轉 360° · 點擊器官節點'
            : 'Drag to rotate 360° · Click any organ point'}
        </div>
      </div>

      {/* Clean Organ Region Selector */}
      <div className="border-t border-[#E5E3DC] bg-white px-4 py-3.5">
        <div className="flex flex-wrap gap-1.5">
          {BIOMARKER_CATEGORIES.map((cat) => {
            const isSelected =
              activeCategory === cat.id ||
              (activeCategory === 'all' && highlightedCategory === cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-[#181A1F] text-white'
                    : 'border border-[#E5E3DC] bg-[#FAF9F6] text-[#525660] hover:border-[#181A1F]/40 hover:text-[#181A1F]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isSelected ? 'bg-[#6EE7B7]' : 'bg-[#8A8F99]'
                  }`}
                />
                {cat.shortLabel[locale]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
