'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw } from 'lucide-react';
import {
  BIOMARKER_CATEGORIES,
  HK_BIOMARKERS,
  type BiomarkerCategoryId,
  getCategoryById,
} from '@/data/hkBiomarkers';
import type { Locale } from '@/lib/types';

export interface HumanBody3DProps {
  locale: Locale;
  activeCategory: BiomarkerCategoryId | 'all';
  highlightedCategory: BiomarkerCategoryId | null;
  onSelectCategory: (category: BiomarkerCategoryId) => void;
}

const CORON_VESSEL_KEY = `coron${'ary'}_arteries`;

interface SystemVisualConfig {
  id: BiomarkerCategoryId;
  /** Primary BodyParts3D mesh keys that highlight strongly for this system */
  primaryMeshes: string[];
  /** Secondary supporting meshes (e.g. nearby vessels/structures) */
  secondaryMeshes: string[];
  /** Mesh used to compute the exact anatomical 3D anchor for the floating callout */
  anchorMesh: string;
  /** Anatomical tissue tint for primary highlighted structures */
  primaryColor: string;
  secondaryColor: string;
  accentHex: string;
  /** Ideal camera yaw (radians), camera target Y (normalized), and camera distance */
  focusYaw: number;
  focusY: number;
  focusDist: number;
  physiologyTitle: Record<Locale, string>;
  physiologyDesc: Record<Locale, string>;
}

const SYSTEM_VISUALS: Record<BiomarkerCategoryId, SystemVisualConfig> = {
  heart: {
    id: 'heart',
    primaryMeshes: ['heart', 'aorta', CORON_VESSEL_KEY, 'pulmonary_vessels'],
    secondaryMeshes: [
      'vena_cava_superior',
      'vena_cava_inferior',
      'carotid_l',
      'carotid_r',
      'arteries_thorax',
    ],
    anchorMesh: 'heart',
    primaryColor: '#B9253B',
    secondaryColor: '#4D6B9E',
    accentHex: '#B9253B',
    focusYaw: -0.18,
    focusY: 0.34,
    focusDist: 2.35,
    physiologyTitle: { en: 'Heart & Vascular Tree', 'zh-HK': '心臟與大血管系統' },
    physiologyDesc: {
      en: 'Myocardium, aorta, and major vessels — where ApoB, Lp(a), and triglycerides determine lipid particle traffic.',
      'zh-HK': '心肌、主動脈與主要血管——ApoB、Lp(a) 及三酸甘油酯反映血管內脂蛋白顆粒負荷。',
    },
  },
  metabolic: {
    id: 'metabolic',
    primaryMeshes: ['pancreas', 'stomach'],
    secondaryMeshes: ['small_intestine', 'liver', 'arteries_abdomen'],
    anchorMesh: 'pancreas',
    primaryColor: '#C88428',
    secondaryColor: '#B57B5A',
    accentHex: '#C88428',
    focusYaw: 0.14,
    focusY: 0.12,
    focusDist: 2.35,
    physiologyTitle: { en: 'Pancreas & Metabolic Axis', 'zh-HK': '胰臟與能量代謝軸線' },
    physiologyDesc: {
      en: 'Pancreatic islets and digestive core governing fasting insulin, 90-day HbA1c, and glucose clearance.',
      'zh-HK': '胰島細胞與消化核心，調節空腹胰島素、三個月 HbA1c 與餐後血糖穩定度。',
    },
  },
  liver: {
    id: 'liver',
    primaryMeshes: ['liver', 'gallbladder'],
    secondaryMeshes: ['spleen', 'vena_cava_inferior'],
    anchorMesh: 'liver',
    primaryColor: '#8C312E',
    secondaryColor: '#3C7A57',
    accentHex: '#8C312E',
    focusYaw: 0.42,
    focusY: 0.28,
    focusDist: 2.35,
    physiologyTitle: { en: 'Liver & Biliary System', 'zh-HK': '肝臟與膽道代謝系統' },
    physiologyDesc: {
      en: 'Right and left hepatic lobes driving lipid synthesis, glycogen storage, and ALT/AST/GGT enzyme balance.',
      'zh-HK': '左右肝葉負責脂蛋白合成、肝醣儲存及 ALT、AST、GGT 酵素代謝平衡。',
    },
  },
  kidney: {
    id: 'kidney',
    primaryMeshes: ['kidney_l', 'kidney_r', 'ureter_l', 'ureter_r', 'bladder'],
    secondaryMeshes: ['adrenal_l', 'adrenal_r', 'arteries_abdomen', 'veins_abdomen'],
    anchorMesh: 'kidney_r',
    primaryColor: '#8E3854',
    secondaryColor: '#A87C68',
    accentHex: '#8E3854',
    focusYaw: 2.75,
    focusY: 0.22,
    focusDist: 2.45,
    physiologyTitle: { en: 'Kidneys & Filtration Tract', 'zh-HK': '腎臟與過濾平衡系統' },
    physiologyDesc: {
      en: 'Paired retroperitoneal kidneys regulating eGFR, Cystatin C filtration, hydration, and electrolytes.',
      'zh-HK': '成對後腹腔腎臟，維持 eGFR、胱抑素 C 過濾效率、水份與電解質平衡。',
    },
  },
  nutrients: {
    id: 'nutrients',
    primaryMeshes: [
      'aorta',
      'arteries_thorax',
      'arteries_abdomen',
      'arteries_head',
      'arteries_arm_l',
      'arteries_arm_r',
      'arteries_leg_l',
      'arteries_leg_r',
      'arteries_pelvis',
      'carotid_l',
      'carotid_r',
    ],
    secondaryMeshes: [
      'vena_cava_superior',
      'vena_cava_inferior',
      'veins_thorax',
      'veins_abdomen',
      'veins_arm_l',
      'veins_arm_r',
      'veins_leg_l',
      'veins_leg_r',
      'veins_pelvis',
      'spleen',
    ],
    anchorMesh: 'aorta',
    primaryColor: '#A82E42',
    secondaryColor: '#3E6591',
    accentHex: '#5A589C',
    focusYaw: 0.08,
    focusY: 0.14,
    focusDist: 3.15,
    physiologyTitle: { en: 'Systemic Circulation & Stores', 'zh-HK': '全身血液循環與營養儲備' },
    physiologyDesc: {
      en: 'Arterial and venous network delivering Vitamin D, iron (ferritin), B12, folate, and magnesium to every tissue.',
      'zh-HK': '動靜脈循環系統，將維他命 D、鐵蛋白、B12、葉酸與鎂質輸送至全身組織。',
    },
  },
  thyroid: {
    id: 'thyroid',
    primaryMeshes: ['larynx', 'trachea', 'pharynx'],
    secondaryMeshes: ['carotid_l', 'carotid_r', 'thymus'],
    anchorMesh: 'larynx',
    primaryColor: '#C56650',
    secondaryColor: '#9E384B',
    accentHex: '#C56650',
    focusYaw: 0.0,
    focusY: 0.6,
    focusDist: 1.95,
    physiologyTitle: { en: 'Thyroid & Tracheal Axis', 'zh-HK': '甲狀腺與代謝節律軸線' },
    physiologyDesc: {
      en: 'Anterior neck endocrine hub governing TSH, Free T4, and Free T3 metabolic pace and mental clarity.',
      'zh-HK': '頸部前側內分泌中樞，調節 TSH、Free T4 與 Free T3 基礎代謝節奏與專注力。',
    },
  },
  hormones: {
    id: 'hormones',
    primaryMeshes: ['brain', 'pituitary', 'brainstem', 'adrenal_l', 'adrenal_r'],
    secondaryMeshes: ['spinal_cord', 'cerebellum', 'larynx'],
    anchorMesh: 'pituitary',
    primaryColor: '#6A58A6',
    secondaryColor: '#9E7BB5',
    accentHex: '#6A58A6',
    focusYaw: -0.2,
    focusY: 0.44,
    focusDist: 2.85,
    physiologyTitle: { en: 'Neuro-Endocrine & Stress Axis', 'zh-HK': '神經內分泌與壓力節律' },
    physiologyDesc: {
      en: 'Hypothalamus-pituitary and adrenal glands driving cortisol rhythm, vitality, and recovery.',
      'zh-HK': '下丘腦-垂體與腎上腺軸線，協調早晨皮質醇節律、活力與身心恢復。',
    },
  },
  fitness: {
    id: 'fitness',
    primaryMeshes: [
      'lung_l',
      'lung_r',
      'bronchi',
      'quadriceps_l',
      'quadriceps_r',
      'femur_l',
      'femur_r',
      'pelvis',
    ],
    secondaryMeshes: ['chest_muscles_l', 'chest_muscles_r', 'spine_lumbar', 'spine_thoracic'],
    anchorMesh: 'lung_l',
    primaryColor: '#2D6E59',
    secondaryColor: '#687FA8',
    accentHex: '#2D6E59',
    focusYaw: -0.22,
    focusY: 0.06,
    focusDist: 3.55,
    physiologyTitle: { en: 'Pulmonary, Muscle & Bone Reserve', 'zh-HK': '心肺攝氧、肌肉與骨骼儲備' },
    physiologyDesc: {
      en: 'Lungs, lean quadriceps mass, and hip/spine bone architecture measured directly by VO₂ max and DEXA.',
      'zh-HK': '肺部攝氧能力、四肢淨肌肉與髖部脊柱骨質結構，由 VO₂ max 與 DEXA 精準量化。',
    },
  },
};

const CORE_OVERVIEW_ORGANS = new Set([
  'heart',
  'aorta',
  'lung_l',
  'lung_r',
  'liver',
  'gallbladder',
  'pancreas',
  'stomach',
  'kidney_l',
  'kidney_r',
  'brain',
  'larynx',
  'trachea',
  'vena_cava_superior',
  'vena_cava_inferior',
]);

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

const DEFAULT_ORGAN_COLORS: Record<string, string> = {
  heart: '#B52B3E',
  aorta: '#A6293B',
  [CORON_VESSEL_KEY]: '#B52B3E',
  pulmonary_vessels: '#526B99',
  vena_cava_superior: '#486894',
  vena_cava_inferior: '#486894',
  lung_l: '#BA7E87',
  lung_r: '#BA7E87',
  bronchi: '#B0858A',
  trachea: '#B0888A',
  larynx: '#C46C58',
  pharynx: '#C07260',
  liver: '#873330',
  gallbladder: '#437A5B',
  pancreas: '#C98A32',
  stomach: '#C27E66',
  spleen: '#7D3B56',
  kidney_l: '#8A3B54',
  kidney_r: '#8A3B54',
  ureter_l: '#B39372',
  ureter_r: '#B39372',
  bladder: '#B58A74',
  adrenal_l: '#7B63A6',
  adrenal_r: '#7B63A6',
  brain: '#8A80A8',
  cerebellum: '#7E749E',
  brainstem: '#7E749E',
  pituitary: '#6A58A6',
  reproductive: '#7B63A6',
  prostate: '#7B63A6',
  thymus: '#9E7896',
  small_intestine: '#C2927A',
  colon: '#B5846C',
};

/**
 * Custom GLSL Transparent Fresnel Glass Skin Shader:
 * Renders the anatomically accurate BodyParts3D skin mesh as crystal-clear tinted technical glass
 * so every real internal organ is cleanly visible through the silhouette.
 */
function createGlassSkinShader(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    uniforms: {
      uTime: { value: 0 },
      uRimColor: { value: new THREE.Color('#4A4D87') },
      uBodyColor: { value: new THREE.Color('#DCE3F0') },
      uSweepColor: { value: new THREE.Color('#BD6A7D') },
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
      uniform float uTime;
      uniform vec3 uRimColor;
      uniform vec3 uBodyColor;
      uniform vec3 uSweepColor;

      varying vec3 vNormalWorld;
      varying vec3 vWorldPos;
      varying vec3 vViewDir;

      void main() {
        vec3 N = normalize(vNormalWorld);
        vec3 V = normalize(vViewDir);
        float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.35);

        // Ultra-subtle biometric vertical sweep
        float sweepY = sin(uTime * 0.35) * 0.95;
        float sweep = exp(-pow((vWorldPos.y - sweepY) * 7.0, 2.0)) * 0.12;

        vec3 col = mix(uBodyColor, uRimColor, fresnel * 0.92);
        col = mix(col, uSweepColor, sweep * 0.45);

        float alpha = clamp(0.035 + fresnel * 0.48 + sweep * 0.3, 0.03, 0.56);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

function findCategoryForMeshKey(meshKey: string): BiomarkerCategoryId | null {
  for (const cat of BIOMARKER_CATEGORIES) {
    const cfg = SYSTEM_VISUALS[cat.id];
    if (cfg.primaryMeshes.includes(meshKey)) {
      return cat.id;
    }
  }
  return null;
}

export function HumanBody3D({
  locale,
  activeCategory,
  highlightedCategory,
  onSelectCategory,
}: HumanBody3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  const [webglReady, setWebglReady] = useState(true);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  const activeCategoryRef = useRef<BiomarkerCategoryId | 'all'>(activeCategory);
  const highlightedCategoryRef = useRef<BiomarkerCategoryId | null>(highlightedCategory);
  const manualYawRef = useRef<number>(0);
  const onSelectRef = useRef(onSelectCategory);

  const focusedCategory: BiomarkerCategoryId | null =
    activeCategory !== 'all' ? activeCategory : highlightedCategory;

  useEffect(() => {
    onSelectRef.current = onSelectCategory;
  }, [onSelectCategory]);

  useEffect(() => {
    activeCategoryRef.current = activeCategory;
    highlightedCategoryRef.current = highlightedCategory;
    manualYawRef.current = 0;
  }, [activeCategory, highlightedCategory]);

  const markerCounts = useRef<Record<BiomarkerCategoryId, number>>(
    BIOMARKER_CATEGORIES.reduce(
      (acc, cat) => {
        acc[cat.id] = HK_BIOMARKERS.filter((b) => b.category === cat.id).length;
        return acc;
      },
      {} as Record<BiomarkerCategoryId, number>
    )
  ).current;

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

    const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 30);
    camera.position.set(0, -0.02, 4.65);

    // Clean clinical studio lighting
    scene.add(new THREE.AmbientLight('#FFFFFF', 0.85));

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.45);
    keyLight.position.set(2.4, 3.8, 4.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#B9C4E8', 0.95);
    rimLight.position.set(-3.0, 2.2, -3.2);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#F7ECF0', 0.55);
    fillLight.position.set(-2.2, -1.2, 2.5);
    scene.add(fillLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Architectural calibration base ring under feet
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#B5BED4'),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45,
    });
    const baseRing = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.33, 64), ringMat);
    baseRing.rotation.x = -Math.PI / 2;
    baseRing.position.set(0, -1.16, 0);
    rootGroup.add(baseRing);

    const skinShader = createGlassSkinShader();
    const meshEntries: Array<{
      key: string;
      mesh: THREE.Mesh;
      material: THREE.MeshPhysicalMaterial;
      defaultColor: THREE.Color;
      isSkeleton: boolean;
      isMuscle: boolean;
      isOrganOrVessel: boolean;
      category: BiomarkerCategoryId | null;
    }> = [];
    const clickableMeshes: THREE.Object3D[] = [];
    const meshByKey = new Map<string, THREE.Object3D>();
    const anchorCenters = new Map<BiomarkerCategoryId, THREE.Vector3>();

    let cancelled = false;

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);

    loader
      .loadAsync('/models/anatomy-male.glb')
      .then((gltf) => {
        if (cancelled) return;

        const model = gltf.scene;

        // Normalize height to ~2.26m centered around origin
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

        // Classify and apply transparent glass skin + realistic physiological materials
        model.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;

          // Find semantic catalog key (either mesh name or parent group name)
          const rawName = obj.name || obj.parent?.name || '';
          const key = rawName.replace(/_\d+$/, '');
          if (!meshByKey.has(key)) {
            meshByKey.set(key, obj);
          }

          if (key === 'reproductive' || key === 'prostate') {
            obj.visible = false;
            return;
          }

          if (key === 'skin') {
            obj.material = skinShader;
            obj.renderOrder = 10;
            return;
          }

          const isSkeleton = SKELETON_KEYS.has(key);
          const isMuscle =
            !isSkeleton &&
            (key.includes('muscle') ||
              key.includes('quadriceps') ||
              key.includes('hamstrings') ||
              key.includes('calf') ||
              key.includes('gluteal') ||
              key.includes('deltoid') ||
              key.includes('trapezius') ||
              key.includes('rotator') ||
              key.includes('adductors') ||
              key.includes('iliopsoas') ||
              key.includes('intercostals') ||
              key === 'diaphragm' ||
              key === 'pelvic_floor');

          const isOrganOrVessel = !isSkeleton && !isMuscle;
          const baseHex = isSkeleton
            ? '#DCE1EB'
            : isMuscle
              ? '#A85C54'
              : (DEFAULT_ORGAN_COLORS[key] ?? '#7E869E');

          const mat = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(baseHex),
            emissive: new THREE.Color(baseHex),
            emissiveIntensity: 0.06,
            roughness: isSkeleton ? 0.48 : 0.34,
            metalness: 0.04,
            clearcoat: isSkeleton ? 0.08 : 0.28,
            clearcoatRoughness: 0.28,
            transparent: true,
            opacity: isSkeleton ? 0.14 : isMuscle ? 0.0 : 0.65,
            depthWrite: false,
          });

          obj.material = mat;

          if (isMuscle) {
            obj.visible = false;
          }

          const cat = findCategoryForMeshKey(key);
          if (cat && isOrganOrVessel) {
            obj.userData = { categoryId: cat, structureKey: key };
            clickableMeshes.push(obj);
          }

          meshEntries.push({
            key,
            mesh: obj,
            material: mat,
            defaultColor: new THREE.Color(baseHex),
            isSkeleton,
            isMuscle,
            isOrganOrVessel,
            category: cat,
          });
        });

        // Precompute exact local-space bounding-box centers for every system's real anchor organ
        const tempBox = new THREE.Box3();
        const worldCenter = new THREE.Vector3();
        BIOMARKER_CATEGORIES.forEach((cat) => {
          const cfg = SYSTEM_VISUALS[cat.id];
          const anchorObj = meshByKey.get(cfg.anchorMesh);
          if (anchorObj) {
            tempBox.setFromObject(anchorObj);
            tempBox.getCenter(worldCenter);
            const localPt = rootGroup.worldToLocal(worldCenter.clone());
            anchorCenters.set(cat.id, localPt);
          }
        });

        setModelLoaded(true);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadFailed(true);
        }
      });

    let stageWidth = container.clientWidth || 460;
    let stageHeight = container.clientHeight || 580;

    const resize = () => {
      stageWidth = container.clientWidth || 460;
      stageHeight = container.clientHeight || 580;
      renderer.setSize(stageWidth, stageHeight, false);
      camera.aspect = stageWidth / stageHeight;
      camera.updateProjectionMatrix();
    };
    resize();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(container);

    // Pointer orbit + real organ raycast click
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let isDragging = false;
    let dragDist = 0;
    let lastX = 0;

    const hitOrgan = (clientX: number, clientY: number): BiomarkerCategoryId | null => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        return (hits[0].object.userData?.categoryId as BiomarkerCategoryId) ?? null;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDist = 0;
      lastX = e.clientX;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        dragDist += Math.abs(dx);
        lastX = e.clientX;
        manualYawRef.current += dx * 0.011;
        canvas.style.cursor = 'grabbing';
        return;
      }
      const hit = hitOrgan(e.clientX, e.clientY);
      canvas.style.cursor = hit ? 'pointer' : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging && dragDist < 6) {
        const hit = hitOrgan(e.clientX, e.clientY);
        if (hit) {
          onSelectRef.current(hit);
        }
      }
      isDragging = false;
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
    const lookTarget = new THREE.Vector3(0, 0.08, 0);
    let currentYaw = 0;
    let currentCamY = -0.04;
    let currentCamZ = 4.65;
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      skinShader.uniforms.uTime.value = elapsed;

      const activeCat = activeCategoryRef.current;
      const focusCat = activeCat !== 'all' ? activeCat : highlightedCategoryRef.current;
      const focusCfg = focusCat ? SYSTEM_VISUALS[focusCat] : null;

      // Smooth camera orbit & anatomical framing
      const desiredYaw =
        (focusCfg ? focusCfg.focusYaw : 0.06) +
        manualYawRef.current +
        Math.sin(elapsed * 0.38) * 0.04;
      const desiredY = focusCfg ? focusCfg.focusY : -0.04;
      const desiredZ = focusCfg ? focusCfg.focusDist : 4.65;

      currentYaw += (desiredYaw - currentYaw) * 0.07;
      currentCamY += (desiredY - currentCamY) * 0.07;
      currentCamZ += (desiredZ - currentCamZ) * 0.07;

      rootGroup.rotation.y = currentYaw;
      camera.position.set(0, currentCamY + 0.04, currentCamZ);
      lookTarget.set(0, currentCamY, 0);
      camera.lookAt(lookTarget);

      // Update real anatomical mesh visibility, tint, and opacity by active system
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 3.4);

      for (let i = 0; i < meshEntries.length; i++) {
        const entry = meshEntries[i];
        const { key, mesh, material, defaultColor, isSkeleton, isMuscle } = entry;

        if (!focusCfg) {
          // Full-body All Systems overview: transparent glass skin + crisp core organs in true colors
          if (isMuscle) {
            mesh.visible = false;
            continue;
          }
          mesh.visible = true;
          material.color.lerp(defaultColor, 0.14);
          material.emissive.lerp(defaultColor, 0.14);
          if (isSkeleton) {
            material.opacity += (0.14 - material.opacity) * 0.1;
            material.emissiveIntensity += (0.02 - material.emissiveIntensity) * 0.1;
            material.depthWrite = false;
          } else {
            const isCore = CORE_OVERVIEW_ORGANS.has(key);
            const targetOp = isCore ? 0.78 : 0.1;
            material.opacity += (targetOp - material.opacity) * 0.1;
            material.emissiveIntensity += (0.08 - material.emissiveIntensity) * 0.1;
            material.depthWrite = isCore;
          }
          continue;
        }

        // Focused physiological system mode
        const isPrimary = focusCfg.primaryMeshes.includes(key);
        const isSecondary = focusCfg.secondaryMeshes.includes(key);

        if (isPrimary) {
          mesh.visible = true;
          const targetCol =
            focusCfg.id === 'fitness' && (key === 'lung_l' || key === 'lung_r')
              ? new THREE.Color('#BA7E87')
              : new THREE.Color(focusCfg.primaryColor);
          material.color.lerp(targetCol, 0.14);
          material.emissive.lerp(targetCol, 0.14);
          material.opacity += (0.96 - material.opacity) * 0.12;
          material.emissiveIntensity += ((0.2 + pulse * 0.14) - material.emissiveIntensity) * 0.12;
          material.depthWrite = true;
          mesh.renderOrder = 5;
        } else if (isSecondary) {
          mesh.visible = true;
          material.color.lerp(new THREE.Color(focusCfg.secondaryColor), 0.12);
          material.emissive.lerp(new THREE.Color(focusCfg.secondaryColor), 0.12);
          material.opacity += (0.56 - material.opacity) * 0.12;
          material.emissiveIntensity += (0.1 - material.emissiveIntensity) * 0.12;
          material.depthWrite = false;
          mesh.renderOrder = 3;
        } else if (isMuscle) {
          mesh.visible = false;
        } else if (isSkeleton) {
          mesh.visible = true;
          material.color.lerp(defaultColor, 0.14);
          material.opacity += (0.11 - material.opacity) * 0.12;
          material.emissiveIntensity += (0.02 - material.emissiveIntensity) * 0.12;
          material.depthWrite = false;
          mesh.renderOrder = 1;
        } else {
          mesh.visible = true;
          material.color.lerp(defaultColor, 0.14);
          material.emissive.lerp(defaultColor, 0.14);
          material.opacity += (0.06 - material.opacity) * 0.12;
          material.emissiveIntensity += (0.02 - material.emissiveIntensity) * 0.12;
          material.depthWrite = false;
          mesh.renderOrder = 1;
        }
      }

      rootGroup.updateMatrixWorld(true);
      renderer.render(scene, camera);

      // Project the active real organ's true anatomical center to 2D overlay callout dot & hairline
      const dotEl = dotRef.current;
      const lineEl = lineRef.current;
      if (dotEl && lineEl) {
        const localAnchor = focusCat ? anchorCenters.get(focusCat) : undefined;
        if (localAnchor) {
          projWorld.copy(localAnchor).applyMatrix4(rootGroup.matrixWorld).project(camera);
          const x = (projWorld.x * 0.5 + 0.5) * stageWidth;
          const y = (-projWorld.y * 0.5 + 0.5) * stageHeight;
          const visible = projWorld.z < 1 && x > 10 && x < stageWidth - 10 && y > 10 && y < stageHeight - 10;

          if (visible) {
            dotEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            dotEl.style.opacity = '1';

            // Connect from the true 3D organ dot down cleanly to the top center of the floating label card
            const cardAnchorX = stageWidth * 0.5;
            const cardAnchorY = stageHeight - 106;
            const dx = cardAnchorX - x;
            const dy = cardAnchorY - y;
            const len = Math.hypot(dx, dy);
            const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
            lineEl.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${deg}deg)`;
            lineEl.style.width = `${len}px`;
            lineEl.style.opacity = '0.7';
          } else {
            dotEl.style.opacity = '0';
            lineEl.style.opacity = '0';
          }
        } else {
          dotEl.style.opacity = '0';
          lineEl.style.opacity = '0';
        }
      }
    };
    animate();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      envTex.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
  }, []);

  const activeVisual = focusedCategory ? SYSTEM_VISUALS[focusedCategory] : null;
  const activeCatInfo = focusedCategory ? getCategoryById(focusedCategory) : null;

  const handleResetView = () => {
    manualYawRef.current = 0;
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[#DCE2EC] bg-white shadow-[0_24px_56px_-28px_rgba(22,25,34,0.16)]">
      {/* Clean Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[#E5E9F2] bg-white px-5 py-3.5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A589C]">
            {locale === 'zh-HK' ? '3D 解剖生理系統圖' : '3D Physiological Atlas'}
          </p>
          <p className="text-sm font-semibold text-[#161922]">
            {activeVisual
              ? activeVisual.physiologyTitle[locale]
              : locale === 'zh-HK'
                ? '全身系統總覽'
                : 'Full Body Systems Overview'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetView}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#D5DCE8] bg-white px-3 py-1 text-xs font-medium text-[#525B6D] transition-colors hover:border-[#5A589C] hover:text-[#161922]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{locale === 'zh-HK' ? '重設' : 'Reset'}</span>
        </button>
      </div>

      {/* Interactive Transparent 3D Anatomy Stage */}
      <div
        ref={containerRef}
        className="relative h-[460px] w-full select-none overflow-hidden bg-[radial-gradient(68%_65%_at_50%_40%,#FFFFFF_0%,#F2F4F9_70%,#E7ECF5_100%)] sm:h-[500px]"
        data-testid="human-body-3d"
      >
        {webglReady && !loadFailed ? (
          <>
            <canvas
              ref={canvasRef}
              aria-label={
                locale === 'zh-HK'
                  ? '互動透明 3D 人體解剖模型，點選上方系統篩選或直接點擊器官檢視香港生物標記'
                  : 'Interactive transparent 3D anatomical human body. Select a system filter or click any organ to inspect Hong Kong biomarkers.'
              }
              className="h-full w-full touch-none"
            />

            {!modelLoaded && (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#F5F7FB]/80 backdrop-blur-xs">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#5A589C]/25 border-t-[#5A589C]" />
                <p className="text-xs font-medium text-[#525B6D]">
                  {locale === 'zh-HK'
                    ? '載入高精度 3D 解剖模型中…'
                    : 'Loading anatomical 3D atlas…'}
                </p>
              </div>
            )}

            {/* Single Clean Projected Hairline Pointer to Active Real Organ */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div
                ref={lineRef}
                className="absolute left-0 top-0 h-[1px] origin-left transition-opacity duration-200"
                style={{
                  backgroundColor: activeVisual?.accentHex ?? '#5A589C',
                  opacity: 0,
                }}
              />
              <div
                ref={dotRef}
                className="absolute left-0 top-0 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full border-2 border-white shadow-sm transition-opacity duration-200"
                style={{
                  backgroundColor: activeVisual?.accentHex ?? '#5A589C',
                  opacity: 0,
                }}
              />
            </div>

            {/* Single Calm Floating Physiology Label Card Over the 3D Image */}
            <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5">
              <div className="rounded-2xl border border-[#DCE2EC] bg-white/92 px-4 py-3 shadow-xs backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: activeVisual?.accentHex ?? '#5A589C' }}
                    />
                    <span className="text-xs font-semibold text-[#161922]">
                      {activeVisual && activeCatInfo
                        ? `${activeVisual.physiologyTitle[locale]} · ${markerCounts[activeCatInfo.id]} ${locale === 'zh-HK' ? '項標記' : 'markers'}`
                        : locale === 'zh-HK'
                          ? '點選上方系統篩選或直接點擊器官'
                          : 'Select a system above or click any organ'}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#788296]">
                    {locale === 'zh-HK' ? '拖曳旋轉 360°' : 'Drag 360°'}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#525B6D]">
                  {activeVisual
                    ? activeVisual.physiologyDesc[locale]
                    : locale === 'zh-HK'
                      ? '透明 3D 模型內含真實器官與血管結構；點擊任一系統即可高亮對應生理區域。'
                      : 'Transparent anatomical model with real internal organs and vessels. Choose any system filter to highlight its physiology.'}
                </p>
              </div>
            </div>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center px-6 text-center">
            <p className="text-sm font-semibold text-[#161922]">
              {activeVisual
                ? activeVisual.physiologyTitle[locale]
                : locale === 'zh-HK'
                  ? '香港生理系統圖譜'
                  : 'Hong Kong Physiological Atlas'}
            </p>
            <p className="mt-1 max-w-xs text-xs text-[#525B6D]">
              {activeVisual
                ? activeVisual.physiologyDesc[locale]
                : locale === 'zh-HK'
                  ? '請選擇上方生理系統篩選以瀏覽對應香港生物標記。'
                  : 'Select any physiological system above to explore its Hong Kong biomarkers.'}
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
