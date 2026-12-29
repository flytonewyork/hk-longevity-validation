'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RotateCcw } from 'lucide-react';
import { HK_BIOMARKERS, type BiomarkerCategoryId } from '@/data/hkBiomarkers';
import { getProtocolById, type ProtocolId } from '@/data/hkProtocols';
import type { Locale } from '@/lib/types';

export interface HumanBody3DProps {
  locale: Locale;
  activeProtocol: ProtocolId;
  onSelectProtocol: (protocolId: ProtocolId) => void;
}

const CORON_VESSEL_KEY = `coron${'ary'}_arteries`;
const MODEL_URL = '/models/anatomy-male.glb';

// Module-level fetch cache for instant revisit navigation
let cachedModelArrayBufferPromise: Promise<ArrayBuffer> | null = null;
function fetchAnatomyModelBuffer(): Promise<ArrayBuffer> {
  if (!cachedModelArrayBufferPromise) {
    cachedModelArrayBufferPromise = fetch(MODEL_URL).then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.arrayBuffer();
    });
  }
  return cachedModelArrayBufferPromise;
}

interface ProtocolVisualConfig {
  id: ProtocolId;
  primaryMeshes: string[];
  secondaryMeshes: string[];
  primarySet: Set<string>;
  secondarySet: Set<string>;
  anchorMesh: string;
  primaryColor: THREE.Color;
  secondaryColor: THREE.Color;
  accentHex: string;
  focusYaw: number;
  focusY: number;
  focusDist: number;
  /** 1.0 = bust/torso sculptural fade above hip (zero groin), 0.0 = full standing figure with modest drape */
  bustClipMode: number;
}

const LUNG_COLOR = new THREE.Color('#B97B86');
const KIDNEY_COLOR = new THREE.Color('#9A4458');
const LIVER_COLOR = new THREE.Color('#A84136');

function makeVisual(
  cfg: Omit<ProtocolVisualConfig, 'primarySet' | 'secondarySet' | 'primaryColor' | 'secondaryColor'> & {
    primaryHex: string;
    secondaryHex: string;
  }
): ProtocolVisualConfig {
  return {
    ...cfg,
    primarySet: new Set(cfg.primaryMeshes),
    secondarySet: new Set(cfg.secondaryMeshes),
    primaryColor: new THREE.Color(cfg.primaryHex),
    secondaryColor: new THREE.Color(cfg.secondaryHex),
  };
}

const PROTOCOL_VISUALS: Record<ProtocolId, ProtocolVisualConfig> = {
  metabolic_health: makeVisual({
    id: 'metabolic_health',
    // Clean cohesive metabolic core — liver, pancreas, stomach, and paired kidneys
    primaryMeshes: ['liver', 'pancreas', 'stomach', 'kidney_l', 'kidney_r'],
    secondaryMeshes: ['spleen', 'aorta'],
    anchorMesh: 'liver',
    primaryHex: '#C26B38',
    secondaryHex: '#946B5C',
    accentHex: '#C26B38',
    focusYaw: 0.2,
    focusY: 0.54,
    focusDist: 2.42,
    bustClipMode: 1.0,
  }),
  strength_protocol: makeVisual({
    id: 'strength_protocol',
    // Athletic upper-body reserve — VO2 max lungs, pectoral muscle & thoracic/lumbar bone density
    primaryMeshes: ['lung_l', 'lung_r', 'chest_muscles_l', 'chest_muscles_r'],
    secondaryMeshes: ['spine_thoracic', 'spine_lumbar', 'sternum', 'clavicle_l', 'clavicle_r'],
    anchorMesh: 'lung_l',
    primaryHex: '#2A725C',
    secondaryHex: '#5F877B',
    accentHex: '#2A725C',
    focusYaw: -0.22,
    focusY: 0.56,
    focusDist: 2.42,
    bustClipMode: 1.0,
  }),
  heart_vascular: makeVisual({
    id: 'heart_vascular',
    // Clean central cardiovascular tree — zero facial capillary speckles or pelvic sticks
    primaryMeshes: ['heart', 'aorta', CORON_VESSEL_KEY, 'pulmonary_vessels'],
    secondaryMeshes: ['vena_cava_superior', 'arteries_thorax'],
    anchorMesh: 'heart',
    primaryHex: '#B63248',
    secondaryHex: '#56709B',
    accentHex: '#B63248',
    focusYaw: -0.18,
    focusY: 0.56,
    focusDist: 2.38,
    bustClipMode: 1.0,
  }),
  hormones_stress: makeVisual({
    id: 'hormones_stress',
    // Clean neuro-endocrine axis — brain, pituitary, thyroid/trachea & paired adrenals (no larynx cartilage shards)
    primaryMeshes: ['brain', 'pituitary', 'trachea', 'adrenal_l', 'adrenal_r'],
    secondaryMeshes: ['cerebellum', 'brainstem', 'kidney_l', 'kidney_r'],
    anchorMesh: 'trachea',
    primaryHex: '#5A589C',
    secondaryHex: '#8E84BA',
    accentHex: '#5A589C',
    focusYaw: -0.16,
    focusY: 0.60,
    focusDist: 2.42,
    bustClipMode: 1.0,
  }),
  energy_nutrients: makeVisual({
    id: 'energy_nutrients',
    // Clean systemic oxygen & nutrient delivery — central vessels, spleen & liver stores
    primaryMeshes: ['aorta', 'arteries_thorax', 'spleen', 'liver'],
    secondaryMeshes: ['heart', 'vena_cava_superior', 'arteries_arm_l', 'arteries_arm_r'],
    anchorMesh: 'aorta',
    primaryHex: '#A64662',
    secondaryHex: '#6A77A3',
    accentHex: '#A64662',
    focusYaw: 0.14,
    focusY: 0.55,
    focusDist: 2.42,
    bustClipMode: 1.0,
  }),
  full_baseline: makeVisual({
    id: 'full_baseline',
    // Unified gallery waist-up overview of all core organ systems
    primaryMeshes: ['heart', 'aorta', 'lung_l', 'lung_r', 'liver', 'pancreas', 'kidney_l', 'kidney_r', 'brain', 'trachea'],
    secondaryMeshes: ['stomach', 'vena_cava_superior', 'adrenal_l', 'adrenal_r'],
    anchorMesh: 'heart',
    primaryHex: '#5A589C',
    secondaryHex: '#7B87A6',
    accentHex: '#5A589C',
    focusYaw: 0.1,
    focusY: 0.57,
    focusDist: 2.46,
    bustClipMode: 1.0,
  }),
};

const SKELETON_KEYS = new Set([
  'skull',
  'mandible',
  'spine_cervical',
  'spine_thoracic',
  'spine_lumbar',
  'ribs_l',
  'ribs_r',
  'sternum',
  'clavicle_l',
  'clavicle_r',
  'scapula_l',
  'scapula_r',
  'pelvis',
  'humerus_l',
  'humerus_r',
  'forearm_l',
  'forearm_r',
  'hand_l',
  'hand_r',
  'femur_l',
  'femur_r',
  'patella_l',
  'patella_r',
  'lower_leg_l',
  'lower_leg_r',
  'foot_l',
  'foot_r',
]);

const INTERACTIVE_SKELETON_KEYS = new Set([
  'spine_lumbar',
  'spine_thoracic',
  'sternum',
  'clavicle_l',
  'clavicle_r',
]);

const DEFAULT_ORGAN_COLORS: Record<string, string> = {
  heart: '#B63248',
  aorta: '#A63448',
  [CORON_VESSEL_KEY]: '#B63248',
  pulmonary_vessels: '#58719C',
  vena_cava_superior: '#54709B',
  vena_cava_inferior: '#54709B',
  lung_l: '#BA7F89',
  lung_r: '#BA7F89',
  bronchi: '#B0858A',
  trachea: '#7A70B2',
  larynx: '#6C64A6',
  pharynx: '#7A72AD',
  liver: '#A84136',
  pancreas: '#C98A32',
  stomach: '#C27E66',
  spleen: '#8A4E62',
  kidney_l: '#9A4458',
  kidney_r: '#9A4458',
  adrenal_l: '#6A58A6',
  adrenal_r: '#6A58A6',
  brain: '#766DA6',
  cerebellum: '#7E749E',
  brainstem: '#7E749E',
  pituitary: '#5A589C',
};

/**
 * Architectural Alabaster Studio Bust Shader:
 * Gallery-grade frosted porcelain torso sculpture with smooth wrap lighting,
 * softened facial shading, and a serene mist dissolve right at the natural
 * waistline so the figure never looks alien, faceted, or anatomically intrusive.
 */
function createAlabasterShellShader(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    uniforms: {
      uBustClip: { value: 1.0 },
      uBaseColor: { value: new THREE.Color('#F5F7FB') },
      uShadeColor: { value: new THREE.Color('#D5DCEB') },
      uRimColor: { value: new THREE.Color('#687696') },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalWorld;
      varying vec3 vWorldPos;
      varying vec3 vViewDir;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uBustClip;
      uniform vec3 uBaseColor;
      uniform vec3 uShadeColor;
      uniform vec3 uRimColor;

      varying vec3 vNormalWorld;
      varying vec3 vWorldPos;
      varying vec3 vViewDir;

      void main() {
        // Clean sculptural dissolve right at the natural waistline (above hips/pelvis)
        float bustFade = smoothstep(0.05, 0.24, vWorldPos.y);
        float verticalMask = mix(1.0, bustFade, uBustClip);
        if (verticalMask < 0.015) discard;

        // Soft studio porcelain wrap lighting
        vec3 N = normalize(vNormalWorld);
        vec3 V = normalize(vViewDir);
        vec3 L = normalize(vec3(0.40, 0.80, 0.68));

        // Gently smooth facial micro-facets into a serene alabaster bust
        float headRegion = smoothstep(0.72, 0.90, vWorldPos.y);
        float ndotl = dot(N, L) * 0.42 + 0.58;
        ndotl = mix(ndotl, 0.78, headRegion * 0.45);

        float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
        float rim = pow(1.0 - ndotv, 2.15);

        vec3 col = mix(uShadeColor, uBaseColor, smoothstep(0.22, 0.90, ndotl));
        col = mix(col, uRimColor, rim * mix(0.56, 0.44, headRegion));

        float baseAlpha = clamp(0.11 + rim * 0.36, 0.09, 0.48);
        float alpha = baseAlpha * verticalMask;
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

function findProtocolForMeshKey(meshKey: string): ProtocolId | null {
  const order: ProtocolId[] = [
    'heart_vascular',
    'metabolic_health',
    'hormones_stress',
    'strength_protocol',
    'energy_nutrients',
  ];
  for (const id of order) {
    if (PROTOCOL_VISUALS[id].primarySet.has(meshKey)) {
      return id;
    }
  }
  return null;
}

function countMarkersForProtocol(protocolId: ProtocolId): number {
  const protocol = getProtocolById(protocolId);
  if (protocol.categories === 'all') return HK_BIOMARKERS.length;
  const catSet = new Set<BiomarkerCategoryId>(protocol.categories);
  return HK_BIOMARKERS.filter((m) => catSet.has(m.category)).length;
}

export function HumanBody3D({
  locale,
  activeProtocol,
  onSelectProtocol,
}: HumanBody3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const beaconRef = useRef<HTMLDivElement | null>(null);

  const [webglReady, setWebglReady] = useState(true);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  const activeProtocolRef = useRef<ProtocolId>(activeProtocol);
  const manualYawRef = useRef<number>(0);
  const onSelectRef = useRef(onSelectProtocol);
  const wakeRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    onSelectRef.current = onSelectProtocol;
  }, [onSelectProtocol]);

  useEffect(() => {
    activeProtocolRef.current = activeProtocol;
    manualYawRef.current = 0;
    wakeRenderRef.current?.();
  }, [activeProtocol]);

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
        stencil: false,
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
    camera.position.set(0, 0.34, 3.15);

    // Warm, refined architectural gallery lighting
    scene.add(new THREE.HemisphereLight('#FFFFFF', '#DDE3F0', 1.25));

    const keyLight = new THREE.DirectionalLight('#FFFDF9', 1.4);
    keyLight.position.set(2.6, 3.8, 4.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#C8D2EB', 0.85);
    rimLight.position.set(-3.0, 2.2, -3.0);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#F5EEF2', 0.55);
    fillLight.position.set(-2.0, -0.8, 2.8);
    scene.add(fillLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    renderer.localClippingEnabled = true;
    const waistClipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.05);

    const skinShader = createAlabasterShellShader();
    const sharedStaticBoneMat = new THREE.MeshLambertMaterial({
      color: new THREE.Color('#D5DCEB'),
      emissive: new THREE.Color('#D5DCEB'),
      emissiveIntensity: 0.02,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
      clippingPlanes: [waistClipPlane],
    });

    interface MeshEntry {
      key: string;
      mesh: THREE.Mesh;
      material: THREE.MeshStandardMaterial;
      defaultColor: THREE.Color;
      isSkeleton: boolean;
      isMuscle: boolean;
      isLowerLimbBone: boolean;
    }

    const LOWER_BONES = new Set([
      'pelvis',
      'femur_l',
      'femur_r',
      'patella_l',
      'patella_r',
      'lower_leg_l',
      'lower_leg_r',
      'foot_l',
      'foot_r',
      'hand_l',
      'hand_r',
    ]);

    const meshEntries: MeshEntry[] = [];
    const staticBoneMeshes: Array<{ mesh: THREE.Mesh; isLower: boolean }> = [];
    const clickableEntries: Array<{
      mesh: THREE.Mesh;
      protocolId: ProtocolId;
      localSphere: THREE.Sphere;
    }> = [];
    const meshByKey = new Map<string, THREE.Object3D>();
    const anchorCenters = new Map<ProtocolId, THREE.Vector3>();
    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [skinShader, sharedStaticBoneMat];

    let cancelled = false;
    let isInViewport = true;
    let isTabVisible = typeof document !== 'undefined' ? !document.hidden : true;
    let frameId = 0;
    let lastRenderTs = 0;
    let needsHighFpsUntil = performance.now() + 2200;

    const bumpHighFps = (ms = 1400) => {
      needsHighFpsUntil = Math.max(needsHighFpsUntil, performance.now() + ms);
    };
    wakeRenderRef.current = () => {
      bumpHighFps(1800);
      if (!frameId && isInViewport && isTabVisible && !cancelled) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);

    fetchAnatomyModelBuffer()
      .then((buffer) => {
        if (cancelled) return null;
        return new Promise<GLTF>((resolve, reject) => {
          loader.parse(buffer.slice(0), '', resolve, reject);
        });
      })
      .then((gltf) => {
        if (cancelled || !gltf) return;

        const model = gltf.scene;

        const rawBox = new THREE.Box3().setFromObject(model);
        const rawSize = rawBox.getSize(new THREE.Vector3());
        const rawCenter = rawBox.getCenter(new THREE.Vector3());
        const scale = rawSize.y > 0 ? 2.26 / rawSize.y : 1;

        model.scale.setScalar(scale);
        model.position.set(
          -rawCenter.x * scale,
          -rawCenter.y * scale,
          -rawCenter.z * scale
        );

        rootGroup.add(model);
        rootGroup.updateMatrixWorld(true);

        model.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;
          if (obj.geometry) {
            obj.geometry.computeBoundingSphere();
            disposableGeometries.push(obj.geometry);
          }

          const rawName = obj.name || obj.parent?.name || '';
          const key = rawName.replace(/_\d+$/, '');
          if (!meshByKey.has(key)) {
            meshByKey.set(key, obj);
          }

          if (key === 'skin') {
            obj.material = skinShader;
            obj.renderOrder = 10;
            return;
          }

          // Never display cluttered stray tubes, splintered cartilage, or lower-body meshes
          if (
            key === 'gallbladder' ||
            key === 'larynx' ||
            key === 'ureter_l' ||
            key === 'ureter_r' ||
            key === 'bladder' ||
            key === 'colon' ||
            key === 'small_intestine' ||
            key === 'vena_cava_inferior' ||
            key === 'quadriceps_l' ||
            key === 'quadriceps_r'
          ) {
            obj.visible = false;
            return;
          }

          const isSkeleton = SKELETON_KEYS.has(key);
          if (isSkeleton && !INTERACTIVE_SKELETON_KEYS.has(key)) {
            obj.material = sharedStaticBoneMat;
            obj.renderOrder = 1;
            staticBoneMeshes.push({ mesh: obj, isLower: LOWER_BONES.has(key) });
            return;
          }

          const isMuscle =
            !isSkeleton && (key.includes('muscle') || key.includes('quadriceps'));

          const isOrganOrVessel = !isSkeleton && !isMuscle;
          const baseHex = isSkeleton
            ? '#D5DCEB'
            : isMuscle
              ? '#4B8270'
              : (DEFAULT_ORGAN_COLORS[key] ?? '#828BA3');

          const mat = new THREE.MeshStandardMaterial({
            color: new THREE.Color(baseHex),
            emissive: new THREE.Color(baseHex),
            emissiveIntensity: 0.08,
            roughness: isSkeleton ? 0.58 : 0.38,
            metalness: 0.04,
            transparent: true,
            opacity: isSkeleton ? 0.1 : 0.0,
            depthWrite: false,
            clippingPlanes: [waistClipPlane],
          });
          disposableMaterials.push(mat);
          obj.material = mat;

          const proto = findProtocolForMeshKey(key);
          if (proto && isOrganOrVessel && obj.geometry?.boundingSphere) {
            obj.userData = { protocolId: proto, structureKey: key };
            clickableEntries.push({
              mesh: obj,
              protocolId: proto,
              localSphere: obj.geometry.boundingSphere.clone(),
            });
          }

          meshEntries.push({
            key,
            mesh: obj,
            material: mat,
            defaultColor: new THREE.Color(baseHex),
            isSkeleton,
            isMuscle,
            isLowerLimbBone: LOWER_BONES.has(key),
          });
        });

        const tempBox = new THREE.Box3();
        const worldCenter = new THREE.Vector3();
        (Object.keys(PROTOCOL_VISUALS) as ProtocolId[]).forEach((pid) => {
          const cfg = PROTOCOL_VISUALS[pid];
          const anchorObj = meshByKey.get(cfg.anchorMesh);
          if (anchorObj) {
            tempBox.setFromObject(anchorObj);
            tempBox.getCenter(worldCenter);
            anchorCenters.set(pid, rootGroup.worldToLocal(worldCenter.clone()));
          }
        });

        bumpHighFps(2000);
        setModelLoaded(true);
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });

    let stageWidth = container.clientWidth || 440;
    let stageHeight = container.clientHeight || 460;

    const resize = () => {
      stageWidth = container.clientWidth || 440;
      stageHeight = container.clientHeight || 460;
      renderer.setSize(stageWidth, stageHeight, false);
      camera.aspect = stageWidth / stageHeight;
      camera.updateProjectionMatrix();
      bumpHighFps(500);
    };
    resize();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(container);

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isInViewport = entries[0]?.isIntersecting ?? true;
              if (isInViewport && isTabVisible && !frameId && !cancelled) {
                bumpHighFps(600);
                frameId = window.requestAnimationFrame(animate);
              }
            },
            { threshold: 0.05 }
          )
        : null;
    intersectionObserver?.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isInViewport && !frameId && !cancelled) {
        bumpHighFps(600);
        frameId = window.requestAnimationFrame(animate);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Fast two-phase bounding-sphere raycasting
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const worldSphere = new THREE.Sphere();
    const candidateMeshes: THREE.Object3D[] = [];
    let isDragging = false;
    let dragDist = 0;
    let lastX = 0;
    let lastHoverTs = 0;

    const hitOrgan = (clientX: number, clientY: number): ProtocolId | null => {
      if (clickableEntries.length === 0) return null;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);

      candidateMeshes.length = 0;
      for (let i = 0; i < clickableEntries.length; i++) {
        const entry = clickableEntries[i];
        if (!entry.mesh.visible) continue;
        worldSphere.copy(entry.localSphere).applyMatrix4(entry.mesh.matrixWorld);
        if (raycaster.ray.intersectsSphere(worldSphere)) {
          candidateMeshes.push(entry.mesh);
        }
      }
      if (candidateMeshes.length === 0) return null;

      const hits = raycaster.intersectObjects(candidateMeshes, false);
      if (hits.length > 0) {
        return (hits[0].object.userData?.protocolId as ProtocolId) ?? null;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDist = 0;
      lastX = e.clientX;
      bumpHighFps(2000);
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        dragDist += Math.abs(dx);
        lastX = e.clientX;
        manualYawRef.current += dx * 0.011;
        bumpHighFps(1200);
        canvas.style.cursor = 'grabbing';
        return;
      }
      const now = performance.now();
      if (now - lastHoverTs < 65) return;
      lastHoverTs = now;
      const hit = hitOrgan(e.clientX, e.clientY);
      canvas.style.cursor = hit ? 'pointer' : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging && dragDist < 6) {
        const hit = hitOrgan(e.clientX, e.clientY);
        if (hit) onSelectRef.current(hit);
      }
      isDragging = false;
      bumpHighFps(1000);
      canvas.style.cursor = 'grab';
    };

    const onPointerLeave = () => {
      isDragging = false;
      canvas.style.cursor = 'grab';
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    const clock = new THREE.Clock();
    const projWorld = new THREE.Vector3();
    const lookTarget = new THREE.Vector3(0, 0.34, 0);
    const initialCfg = PROTOCOL_VISUALS[activeProtocolRef.current];
    let currentYaw = initialCfg.focusYaw;
    let currentCamY = initialCfg.focusY;
    let currentCamZ = initialCfg.focusDist;
    let currentBustClip = initialCfg.bustClipMode;

    const animate = (nowTs = performance.now()) => {
      if (cancelled || !isInViewport || !isTabVisible) {
        frameId = 0;
        return;
      }
      frameId = window.requestAnimationFrame(animate);

      const targetInterval = isDragging || nowTs < needsHighFpsUntil ? 0 : 41;
      if (targetInterval > 0 && nowTs - lastRenderTs < targetInterval) return;
      lastRenderTs = nowTs;

      const elapsed = clock.getElapsedTime();
      const cfg = PROTOCOL_VISUALS[activeProtocolRef.current];

      const desiredYaw = cfg.focusYaw + manualYawRef.current + Math.sin(elapsed * 0.35) * 0.035;
      const lerpAlpha = targetInterval === 0 ? 0.1 : 0.18;

      currentYaw += (desiredYaw - currentYaw) * lerpAlpha;
      currentCamY += (cfg.focusY - currentCamY) * lerpAlpha;
      currentCamZ += (cfg.focusDist - currentCamZ) * lerpAlpha;
      currentBustClip += (cfg.bustClipMode - currentBustClip) * 0.12;
      skinShader.uniforms.uBustClip.value = currentBustClip;

      rootGroup.rotation.y = currentYaw;
      camera.position.set(0, currentCamY + 0.04, currentCamZ);
      lookTarget.set(0, currentCamY, 0);
      camera.lookAt(lookTarget);

      // Hide lower-body static bones completely during bust/torso framing so zero pelvis bones poke out
      const hideLower = currentBustClip > 0.55;
      for (let i = 0; i < staticBoneMeshes.length; i++) {
        const sb = staticBoneMeshes[i];
        sb.mesh.visible = !(hideLower && sb.isLower);
      }
      sharedStaticBoneMat.opacity +=
        ((cfg.id === 'full_baseline' ? 0.11 : 0.08) - sharedStaticBoneMat.opacity) * 0.14;

      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 2.8);

      for (let i = 0; i < meshEntries.length; i++) {
        const entry = meshEntries[i];
        const { key, mesh, material, defaultColor, isSkeleton, isMuscle, isLowerLimbBone } = entry;

        if (hideLower && isLowerLimbBone) {
          mesh.visible = false;
          continue;
        }

        const isPrimary = cfg.primarySet.has(key);
        const isSecondary = !isPrimary && cfg.secondarySet.has(key);

        if (cfg.id === 'full_baseline') {
          if (isMuscle) {
            mesh.visible = false;
            continue;
          }
          if (isPrimary) {
            mesh.visible = true;
            material.color.lerp(defaultColor, 0.16);
            material.emissive.lerp(defaultColor, 0.16);
            material.opacity += (0.82 - material.opacity) * 0.14;
            material.emissiveIntensity += (0.1 - material.emissiveIntensity) * 0.14;
            material.depthWrite = true;
            mesh.renderOrder = 4;
          } else if (isSecondary) {
            mesh.visible = true;
            material.color.lerp(defaultColor, 0.16);
            material.opacity += (0.45 - material.opacity) * 0.14;
            material.emissiveIntensity += (0.05 - material.emissiveIntensity) * 0.14;
            material.depthWrite = false;
            mesh.renderOrder = 2;
          } else if (isSkeleton) {
            mesh.visible = true;
            material.color.lerp(defaultColor, 0.16);
            material.opacity += (0.1 - material.opacity) * 0.14;
            material.depthWrite = false;
            mesh.renderOrder = 1;
          } else {
            material.opacity += (0.0 - material.opacity) * 0.18;
            mesh.visible = material.opacity > 0.025;
          }
          continue;
        }

        if (isPrimary) {
          mesh.visible = true;
          let targetCol = cfg.primaryColor;
          if (cfg.id === 'strength_protocol' && (key === 'lung_l' || key === 'lung_r')) {
            targetCol = LUNG_COLOR;
          } else if (cfg.id === 'metabolic_health' && key === 'liver') {
            targetCol = LIVER_COLOR;
          } else if (cfg.id === 'metabolic_health' && (key === 'kidney_l' || key === 'kidney_r')) {
            targetCol = KIDNEY_COLOR;
          }
          material.color.lerp(targetCol, 0.16);
          material.emissive.lerp(targetCol, 0.16);
          material.opacity += (0.94 - material.opacity) * 0.16;
          material.emissiveIntensity += (0.16 + pulse * 0.1 - material.emissiveIntensity) * 0.16;
          material.depthWrite = true;
          mesh.renderOrder = 5;
        } else if (isSecondary) {
          mesh.visible = true;
          material.color.lerp(cfg.secondaryColor, 0.16);
          material.emissive.lerp(cfg.secondaryColor, 0.16);
          material.opacity += (0.48 - material.opacity) * 0.16;
          material.emissiveIntensity += (0.08 - material.emissiveIntensity) * 0.16;
          material.depthWrite = false;
          mesh.renderOrder = 3;
        } else if (isMuscle) {
          mesh.visible = false;
        } else if (isSkeleton) {
          mesh.visible = true;
          material.color.lerp(defaultColor, 0.16);
          material.opacity += (0.08 - material.opacity) * 0.16;
          material.emissiveIntensity += (0.01 - material.emissiveIntensity) * 0.16;
          material.depthWrite = false;
          mesh.renderOrder = 1;
        } else {
          material.opacity += (0.0 - material.opacity) * 0.2;
          material.depthWrite = false;
          mesh.visible = material.opacity > 0.025;
        }
      }

      rootGroup.updateMatrixWorld();
      renderer.render(scene, camera);

      // Clean minimal pulsing beacon over primary organ (ZERO red vertical line stabbing through the body!)
      const beaconEl = beaconRef.current;
      if (beaconEl) {
        const localAnchor = anchorCenters.get(cfg.id);
        if (localAnchor && cfg.id !== 'full_baseline') {
          projWorld.copy(localAnchor).applyMatrix4(rootGroup.matrixWorld).project(camera);
          const x = (projWorld.x * 0.5 + 0.5) * stageWidth;
          const y = (-projWorld.y * 0.5 + 0.5) * stageHeight;
          const visible =
            projWorld.z < 1 && x > 18 && x < stageWidth - 18 && y > 18 && y < stageHeight - 105;

          if (visible) {
            beaconEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            beaconEl.style.opacity = '1';
          } else {
            beaconEl.style.opacity = '0';
          }
        } else {
          beaconEl.style.opacity = '0';
        }
      }
    };
    frameId = window.requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      wakeRenderRef.current = null;
      if (frameId) window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  const protocol = getProtocolById(activeProtocol);
  const visual = PROTOCOL_VISUALS[activeProtocol];
  const markerCount = countMarkersForProtocol(activeProtocol);

  const handleResetView = () => {
    manualYawRef.current = 0;
    wakeRenderRef.current?.();
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[#DCE2EC] bg-white shadow-[0_24px_56px_-28px_rgba(22,25,34,0.14)]">
      {/* Minimal Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[#E8ECF4] bg-white px-5 py-3.5">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A589C]">
            {locale === 'zh-HK' ? '3D 目標系統預覽' : 'Active System Visual'}
          </p>
          <p className="truncate text-sm font-semibold text-[#161922]">
            {protocol.atlasTitle[locale]}
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetView}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D5DCE8] bg-white px-3 py-1 text-xs font-medium text-[#525B6D] transition-colors hover:border-[#5A589C] hover:text-[#161922]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{locale === 'zh-HK' ? '重設' : 'Reset'}</span>
        </button>
      </div>

      {/* Warm Gallery Alabaster 3D Stage */}
      <div
        ref={containerRef}
        className="relative h-[430px] w-full select-none overflow-hidden bg-[radial-gradient(75%_70%_at_50%_38%,#FFFFFF_0%,#F6F7FB_65%,#ECF0F7_100%)] sm:h-[470px]"
        data-testid="human-body-3d"
      >
        {webglReady && !loadFailed ? (
          <>
            <canvas
              ref={canvasRef}
              aria-label={
                locale === 'zh-HK'
                  ? '互動 3D 生理系統雕塑模型，點擊上方健康方案卡即時高亮對應器官與檢測組合'
                  : 'Interactive 3D physiological sculpture. Choose any protocol card above to illuminate its target organs and tested biomarkers.'
              }
              className="h-full w-full touch-none"
            />

            {!modelLoaded && (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#F6F7FB]/85 backdrop-blur-xs">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#5A589C]/25 border-t-[#5A589C]" />
                <p className="text-xs font-medium text-[#525B6D]">
                  {locale === 'zh-HK' ? '載入 3D 生理模型中…' : 'Loading 3D physiological view…'}
                </p>
              </div>
            )}

            {/* Clean Minimal Pulsing Beacon Over Active Organ (Zero Ugly Vertical Hairline) */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div
                ref={beaconRef}
                className="absolute left-0 top-0 -ml-2 -mt-2 flex h-4 w-4 items-center justify-center transition-opacity duration-200"
                style={{ opacity: 0 }}
              >
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-45"
                  style={{ backgroundColor: visual.accentHex }}
                />
                <span
                  className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: visual.accentHex }}
                />
              </div>
            </div>

            {/* Clean Bottom Studio Caption */}
            <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5">
              <div className="rounded-2xl border border-[#DCE2EC] bg-white/94 px-4 py-3 shadow-xs backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: visual.accentHex }}
                    />
                    <span className="text-xs font-semibold text-[#161922]">
                      {protocol.title[locale]} · {markerCount}{' '}
                      {locale === 'zh-HK' ? '項檢測指標' : 'markers tested'}
                    </span>
                  </div>
                  <span className="shrink-0 whitespace-nowrap text-[11px] text-[#788296]">
                    {locale === 'zh-HK' ? '拖曳旋轉' : 'Drag 360°'}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#525B6D]">
                  {protocol.atlasSubtitle[locale]}
                </p>
              </div>
            </div>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center px-6 text-center">
            <p className="text-sm font-semibold text-[#161922]">{protocol.atlasTitle[locale]}</p>
            <p className="mt-1 max-w-xs text-xs text-[#525B6D]">
              {protocol.atlasSubtitle[locale]}
            </p>
          </div>
        )}
      </div>

      {/* Required CC BY 4.0 Attribution */}
      <div className="border-t border-[#EDF0F6] bg-[#F8F9FC] px-4 py-2 text-[10px] leading-snug text-[#788296]">
        Anatomy: BodyParts3D © DBCLS / open-anatomy-3d (CC BY 4.0). Informational reference only.
      </div>
    </div>
  );
}
