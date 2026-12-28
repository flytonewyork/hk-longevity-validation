'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Eye, Layers, RotateCcw } from 'lucide-react';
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
  highlightedCategory: BiomarkerCategoryId;
  onSelectCategory: (category: BiomarkerCategoryId) => void;
}

interface OrganMeta {
  id: BiomarkerCategoryId;
  side: 'left' | 'right';
  slotIndex: number; // 0..3 top-to-bottom per side for zero-overlap callout cards
  anchorLocal: [number, number, number];
  accentHex: string;
  physiologyDesc: Record<Locale, string>;
}

const ORGAN_META: Record<BiomarkerCategoryId, OrganMeta> = {
  thyroid: {
    id: 'thyroid',
    side: 'right',
    slotIndex: 0,
    anchorLocal: [0.0, 0.89, 0.08],
    accentHex: '#C26D53',
    physiologyDesc: {
      en: 'Butterfly endocrine gland setting your basal metabolic rate, focus, and daily energy output.',
      'zh-HK': '蝴蝶狀內分泌腺體，主導基礎代謝率、專注力與日常能量輸出。',
    },
  },
  heart: {
    id: 'heart',
    side: 'right',
    slotIndex: 1,
    anchorLocal: [0.065, 0.55, 0.06],
    accentHex: '#B8293D',
    physiologyDesc: {
      en: 'Four-chamber cardiac pump; ApoB, Lp(a) & triglycerides measure lipid particle traffic in vessels.',
      'zh-HK': '四腔心臟泵血系統；ApoB、Lp(a) 及三酸甘油酯反映血管內脂蛋白顆粒負荷。',
    },
  },
  liver: {
    id: 'liver',
    side: 'left',
    slotIndex: 0,
    anchorLocal: [-0.115, 0.34, 0.06],
    accentHex: '#8E3530',
    physiologyDesc: {
      en: 'Primary metabolic processing hub managing glucose storage, lipid packaging, and enzyme balance.',
      'zh-HK': '核心代謝中樞，負責肝醣儲存、脂蛋白合成及酵素平衡調節。',
    },
  },
  metabolic: {
    id: 'metabolic',
    side: 'right',
    slotIndex: 2,
    anchorLocal: [0.03, 0.22, 0.05],
    accentHex: '#C4842D',
    physiologyDesc: {
      en: 'Pancreatic islet axis governing insulin signalling, 90-day HbA1c, and fuel switching.',
      'zh-HK': '胰島內分泌軸線，調節胰島素訊號、三個月 HbA1c 與細胞能量轉換。',
    },
  },
  nutrients: {
    id: 'nutrients',
    side: 'left',
    slotIndex: 1,
    anchorLocal: [-0.26, 0.42, 0.02],
    accentHex: '#3A6B8C',
    physiologyDesc: {
      en: 'Systemic arterial & venous circulation carrying Vitamin D, ferritin, B12, folate, and magnesium.',
      'zh-HK': '全身動靜脈循環網絡，負責運送維他命 D、鐵蛋白、B12、葉酸與鎂質。',
    },
  },
  kidney: {
    id: 'kidney',
    side: 'left',
    slotIndex: 2,
    anchorLocal: [-0.11, 0.17, -0.055],
    accentHex: '#8C3B58',
    physiologyDesc: {
      en: 'Paired retroperitoneal filtration units regulating eGFR, Cystatin C, hydration, and electrolytes.',
      'zh-HK': '成對後腹腔過濾器官，維持 eGFR、胱抑素 C、水份與電解質平衡。',
    },
  },
  hormones: {
    id: 'hormones',
    side: 'right',
    slotIndex: 3,
    anchorLocal: [0.0, -0.04, 0.06],
    accentHex: '#6B5694',
    physiologyDesc: {
      en: 'Neuro-endocrine & adrenal axis balancing morning cortisol, testosterone, estradiol, and recovery.',
      'zh-HK': '神經內分泌與腎上腺軸線，協調早晨皮質醇、荷爾蒙平衡與身心恢復。',
    },
  },
  fitness: {
    id: 'fitness',
    side: 'left',
    slotIndex: 3,
    anchorLocal: [-0.145, -0.46, 0.05],
    accentHex: '#24614A',
    physiologyDesc: {
      en: 'Pulmonary oxygen uptake & skeletal muscle-bone reserve benchmarked by VO₂ max and DEXA.',
      'zh-HK': '肺部攝氧效能與骨骼肌肉儲備，以 VO₂ max 與 DEXA 掃描量化基準。',
    },
  },
};

const LEFT_SLOTS: BiomarkerCategoryId[] = ['liver', 'nutrients', 'kidney', 'fitness'];
const RIGHT_SLOTS: BiomarkerCategoryId[] = ['thyroid', 'heart', 'metabolic', 'hormones'];

/**
 * Generates procedural organic tissue color + micro-vascular texture using pure fill operations.
 */
function createOrganicTissueTexture(
  baseColor: string,
  secondaryColor: string,
  veinColor: string,
  seed: number
): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, size, size);

  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  // Organic cellular lobules
  for (let i = 0; i < 160; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 6 + rand() * 24;
    const grad = ctx.createRadialGradient(x, y, 1, x, y, r);
    grad.addColorStop(0, secondaryColor);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.24;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine microvascular dot-chains (zero canvas path-outline calls)
  ctx.fillStyle = veinColor;
  for (let v = 0; v < 22; v++) {
    let x = rand() * size;
    let y = rand() * size;
    let angle = rand() * Math.PI * 2;
    ctx.globalAlpha = 0.22;
    for (let step = 0; step < 34; step++) {
      const r = 0.9 + (1 - step / 34) * 1.4;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      angle += (rand() - 0.5) * 0.45;
      x = (x + Math.cos(angle) * 3.2 + size) % size;
      y = (y + Math.sin(angle) * 3.2 + size) % size;
    }
  }

  ctx.globalAlpha = 1;
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Custom GLSL transparent technical glass-body Fresnel + MRI contour shader.
 */
function createTransparentBodyShader(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    uniforms: {
      uTime: { value: 0 },
      uRimColor: { value: new THREE.Color('#5A589C') },
      uCoreColor: { value: new THREE.Color('#E3E7F2') },
      uScanColor: { value: new THREE.Color('#BD6A7D') },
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
      uniform vec3 uCoreColor;
      uniform vec3 uScanColor;

      varying vec3 vNormalWorld;
      varying vec3 vWorldPos;
      varying vec3 vViewDir;

      void main() {
        vec3 N = normalize(vNormalWorld);
        vec3 V = normalize(vViewDir);
        float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.35);

        // Subtle anatomical horizontal topographic contour lines
        float contour = smoothstep(0.955, 0.995, abs(sin(vWorldPos.y * 44.0))) * 0.14;

        // Gentle biometric calibration sweep traveling vertically
        float sweepY = sin(uTime * 0.42) * 1.25;
        float sweep = exp(-pow((vWorldPos.y - sweepY) * 6.5, 2.0)) * 0.16;

        vec3 col = mix(uCoreColor, uRimColor, fresnel * 0.92);
        col = mix(col, uScanColor, sweep * 0.65);

        float alpha = clamp(0.045 + fresnel * 0.56 + contour + sweep * 0.45, 0.04, 0.68);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * Custom GLSL animated vascular bloodstream flow shader for arteries & veins.
 */
function createVascularFlowShader(
  baseHex: string,
  pulseHex: string,
  flowSpeed: number
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: true,
    uniforms: {
      uTime: { value: 0 },
      uBaseColor: { value: new THREE.Color(baseHex) },
      uPulseColor: { value: new THREE.Color(pulseHex) },
      uHighlight: { value: 0.25 },
      uOpacity: { value: 0.78 },
      uFlowSpeed: { value: flowSpeed },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vViewDir;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uBaseColor;
      uniform vec3 uPulseColor;
      uniform float uHighlight;
      uniform float uOpacity;
      uniform float uFlowSpeed;

      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vViewDir;

      void main() {
        float wave = 0.5 + 0.5 * sin(vUv.x * 26.0 - uTime * uFlowSpeed);
        float pulse = smoothstep(0.65, 0.98, wave);
        float ndotv = clamp(abs(dot(normalize(vNormalWorld), normalize(vViewDir))), 0.0, 1.0);
        float rim = pow(1.0 - ndotv, 1.8);

        vec3 col = mix(uBaseColor, uPulseColor, pulse * (0.45 + uHighlight * 0.55) + rim * 0.35);
        gl_FragColor = vec4(col, uOpacity);
      }
    `,
  });
}

/**
 * Builds the transparent glass anatomical outer shell + delicate internal skeletal frame.
 */
function buildTransparentAnatomyShell(shellMat: THREE.ShaderMaterial): THREE.Group {
  const shellGroup = new THREE.Group();

  // 1. Cranium + facial contour
  const craniumGeo = new THREE.SphereGeometry(0.18, 36, 28);
  craniumGeo.scale(0.86, 1.06, 0.95);
  const cranium = new THREE.Mesh(craniumGeo, shellMat);
  cranium.position.set(0, 1.24, 0.005);
  shellGroup.add(cranium);

  const jawGeo = new THREE.ConeGeometry(0.118, 0.16, 24);
  jawGeo.rotateX(Math.PI);
  jawGeo.scale(0.95, 1.0, 0.85);
  const jaw = new THREE.Mesh(jawGeo, shellMat);
  jaw.position.set(0, 1.09, 0.035);
  shellGroup.add(jaw);

  // 2. Cervical neck
  const neckGeo = new THREE.CylinderGeometry(0.068, 0.086, 0.2, 24);
  const neck = new THREE.Mesh(neckGeo, shellMat);
  neck.position.set(0, 0.96, -0.005);
  shellGroup.add(neck);

  // 3. Sculpted anatomical torso (pelvis -> waist -> ribcage -> shoulders)
  const torsoProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.01, -0.22),
    new THREE.Vector2(0.155, -0.19),
    new THREE.Vector2(0.242, -0.07),
    new THREE.Vector2(0.232, 0.05),
    new THREE.Vector2(0.192, 0.22),
    new THREE.Vector2(0.228, 0.42),
    new THREE.Vector2(0.28, 0.64),
    new THREE.Vector2(0.315, 0.8),
    new THREE.Vector2(0.215, 0.885),
    new THREE.Vector2(0.088, 0.92),
    new THREE.Vector2(0.01, 0.92),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoProfile, 48);
  torsoGeo.scale(1.06, 1.0, 0.64);
  const torso = new THREE.Mesh(torsoGeo, shellMat);
  shellGroup.add(torso);

  // 4. Arms & Legs transparent outer shell
  const deltoidGeo = new THREE.SphereGeometry(0.092, 22, 18);
  [-1, 1].forEach((side) => {
    const deltoid = new THREE.Mesh(deltoidGeo, shellMat);
    deltoid.position.set(side * 0.325, 0.78, 0);
    shellGroup.add(deltoid);

    const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.36, 10, 20), shellMat);
    upperArm.position.set(side * 0.375, 0.52, 0.01);
    upperArm.rotation.z = side * -0.11;
    shellGroup.add(upperArm);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.34, 10, 20), shellMat);
    forearm.position.set(side * 0.415, 0.14, 0.045);
    forearm.rotation.z = side * -0.06;
    forearm.rotation.x = -0.1;
    shellGroup.add(forearm);

    const handGeo = new THREE.SphereGeometry(0.048, 16, 14);
    handGeo.scale(0.82, 1.45, 0.52);
    const hand = new THREE.Mesh(handGeo, shellMat);
    hand.position.set(side * 0.43, -0.1, 0.07);
    shellGroup.add(hand);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.102, 0.46, 12, 24), shellMat);
    thigh.position.set(side * 0.145, -0.45, 0);
    thigh.rotation.z = side * 0.04;
    shellGroup.add(thigh);

    const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.48, 12, 24), shellMat);
    calf.position.set(side * 0.132, -1.02, -0.015);
    shellGroup.add(calf);

    const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.12, 8, 16), shellMat);
    foot.rotation.x = Math.PI / 2;
    foot.position.set(side * 0.135, -1.34, 0.065);
    shellGroup.add(foot);
  });

  // 5. Delicate translucent internal skeletal architecture (Spine, Ribcage, Clavicles, Pelvis, Femurs)
  const boneMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#CBD4DE'),
    roughness: 0.42,
    metalness: 0.08,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });

  // Articulated Vertebral Column (17 vertebrae)
  const vertebraGeo = new THREE.CylinderGeometry(0.028, 0.032, 0.038, 12);
  for (let i = 0; i < 17; i++) {
    const y = 0.88 - i * 0.058;
    const zCurve = -0.068 - Math.sin((i / 16) * Math.PI) * 0.022;
    const v = new THREE.Mesh(vertebraGeo, boneMat);
    v.position.set(0, y, zCurve);
    shellGroup.add(v);
  }

  // Sternum
  const sternum = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.24, 6, 12), boneMat);
  sternum.position.set(0, 0.62, 0.135);
  shellGroup.add(sternum);

  // Clavicles & 8 paired anatomical ribs
  [-1, 1].forEach((side) => {
    const clavCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.02, 0.82, 0.115),
      new THREE.Vector3(side * 0.14, 0.835, 0.105),
      new THREE.Vector3(side * 0.275, 0.81, 0.015),
    ]);
    shellGroup.add(new THREE.Mesh(new THREE.TubeGeometry(clavCurve, 16, 0.011, 8, false), boneMat));

    for (let r = 0; r < 8; r++) {
      const t = r / 7;
      const yBack = 0.77 - r * 0.056;
      const yFront = yBack - 0.038;
      const width = 0.195 + Math.sin(t * Math.PI * 0.85) * 0.058;
      const depthFront = r < 6 ? 0.132 - t * 0.015 : 0.06;
      const endX = r < 6 ? side * (0.02 + t * 0.035) : side * 0.15;

      const ribCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.022, yBack, -0.075),
        new THREE.Vector3(side * (width * 0.85), yBack - 0.012, -0.05),
        new THREE.Vector3(side * width, yBack - 0.025, 0.025),
        new THREE.Vector3(endX, yFront, depthFront),
      ]);
      shellGroup.add(new THREE.Mesh(new THREE.TubeGeometry(ribCurve, 20, 0.0085, 7, false), boneMat));
    }

    // Pelvic iliac crest arc
    const pelvisCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.03, -0.06),
      new THREE.Vector3(side * 0.17, 0.01, -0.02),
      new THREE.Vector3(side * 0.195, -0.09, 0.045),
      new THREE.Vector3(side * 0.04, -0.17, 0.06),
    ]);
    shellGroup.add(new THREE.Mesh(new THREE.TubeGeometry(pelvisCurve, 18, 0.018, 8, false), boneMat));

    // Femur & Tibia bone core
    const femur = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.44, 6, 12), boneMat);
    femur.position.set(side * 0.145, -0.45, -0.005);
    femur.rotation.z = side * 0.04;
    shellGroup.add(femur);

    const tibia = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.45, 6, 12), boneMat);
    tibia.position.set(side * 0.132, -1.01, -0.015);
    shellGroup.add(tibia);
  });

  // Subtle architectural studio calibration rings below feet
  const ringMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#B8C2CC'),
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.55,
  });
  const innerRing = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.362, 64), ringMat);
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.set(0, -1.39, 0);
  shellGroup.add(innerRing);

  const outerRing = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.506, 64), ringMat);
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.set(0, -1.39, 0);
  shellGroup.add(outerRing);

  return shellGroup;
}

interface OrganSystemBundle {
  id: BiomarkerCategoryId;
  group: THREE.Group;
  materials: THREE.MeshPhysicalMaterial[];
  shaderMaterials: THREE.ShaderMaterial[];
  anchor: THREE.Object3D;
  hitTarget: THREE.Mesh;
}

/**
 * Builds anatomically accurate internal physiological organs with procedural cellular textures & shaders.
 */
function buildAnatomyOrgans(
  rootGroup: THREE.Group,
  texturesToDispose: THREE.Texture[]
): {
  systems: OrganSystemBundle[];
  hitTargets: THREE.Object3D[];
  heartGroup: THREE.Group;
  lungsGroup: THREE.Group;
} {
  const systems: OrganSystemBundle[] = [];
  const hitTargets: THREE.Object3D[] = [];

  const registerTexture = (tex: THREE.CanvasTexture | null) => {
    if (tex) texturesToDispose.push(tex);
    return tex;
  };

  const makeOrganMat = (
    baseHex: string,
    emissiveHex: string,
    tex: THREE.CanvasTexture | null,
    roughness = 0.36,
    opacity = 0.94
  ) =>
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(baseHex),
      emissive: new THREE.Color(emissiveHex),
      emissiveIntensity: 0.12,
      map: tex ?? undefined,
      bumpMap: tex ?? undefined,
      bumpScale: 0.012,
      roughness,
      metalness: 0.04,
      clearcoat: 0.28,
      clearcoatRoughness: 0.25,
      transparent: true,
      opacity,
    });

  const makeHitTarget = (id: BiomarkerCategoryId, pos: [number, number, number], radius = 0.13) => {
    const hit = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 12, 12),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    hit.position.set(...pos);
    hit.userData = { categoryId: id };
    rootGroup.add(hit);
    hitTargets.push(hit);
    return hit;
  };

  const makeAnchor = (pos: [number, number, number]) => {
    const a = new THREE.Object3D();
    a.position.set(...pos);
    rootGroup.add(a);
    return a;
  };

  // --- 1. HEART & GREAT VESSELS ---
  const heartGroup = new THREE.Group();
  const heartTex = registerTexture(createOrganicTissueTexture('#A61C2E', '#D94B5C', '#4A0D18', 11));
  const heartMat = makeOrganMat('#B8293D', '#7F1D1D', heartTex, 0.3, 0.96);
  const vesselArteryMat = createVascularFlowShader('#A82436', '#F87171', 4.5);
  const vesselVeinMat = createVascularFlowShader('#355C82', '#93C5FD', 3.2);

  // Myocardium (tilted anatomical heart apex pointing down-left)
  const ventricleGeo = new THREE.SphereGeometry(0.088, 28, 24);
  ventricleGeo.scale(0.88, 1.18, 0.82);
  const ventricle = new THREE.Mesh(ventricleGeo, heartMat);
  ventricle.position.set(0.055, 0.545, 0.045);
  ventricle.rotation.z = 0.42;
  ventricle.rotation.x = 0.15;
  heartGroup.add(ventricle);

  const rightAtrium = new THREE.Mesh(new THREE.SphereGeometry(0.048, 20, 18), heartMat);
  rightAtrium.position.set(0.008, 0.605, 0.035);
  heartGroup.add(rightAtrium);

  // Aortic Arch
  const aorticArchCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.045, 0.6, 0.035),
    new THREE.Vector3(0.03, 0.695, 0.025),
    new THREE.Vector3(0.005, 0.72, -0.015),
    new THREE.Vector3(0.015, 0.64, -0.045),
    new THREE.Vector3(0.015, 0.45, -0.045),
  ]);
  heartGroup.add(
    new THREE.Mesh(new THREE.TubeGeometry(aorticArchCurve, 28, 0.018, 10, false), vesselArteryMat)
  );

  // Superior Vena Cava
  const svcCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.02, 0.61, 0.028),
    new THREE.Vector3(-0.025, 0.73, 0.02),
    new THREE.Vector3(-0.04, 0.81, 0.01),
  ]);
  heartGroup.add(
    new THREE.Mesh(new THREE.TubeGeometry(svcCurve, 16, 0.015, 8, false), vesselVeinMat)
  );

  rootGroup.add(heartGroup);
  systems.push({
    id: 'heart',
    group: heartGroup,
    materials: [heartMat],
    shaderMaterials: [vesselArteryMat, vesselVeinMat],
    anchor: makeAnchor(ORGAN_META.heart.anchorLocal),
    hitTarget: makeHitTarget('heart', [0.05, 0.56, 0.05], 0.125),
  });

  // --- 2. THYROID GLAND ---
  const thyroidGroup = new THREE.Group();
  const thyroidTex = registerTexture(createOrganicTissueTexture('#C26D53', '#E39A82', '#7A3A28', 23));
  const thyroidMat = makeOrganMat('#C87158', '#9A3412', thyroidTex, 0.34, 0.94);

  [-1, 1].forEach((side) => {
    const lobeGeo = new THREE.SphereGeometry(0.032, 20, 16);
    lobeGeo.scale(0.68, 1.35, 0.62);
    const lobe = new THREE.Mesh(lobeGeo, thyroidMat);
    lobe.position.set(side * 0.032, 0.895, 0.058);
    lobe.rotation.z = side * -0.18;
    thyroidGroup.add(lobe);
  });
  const isthmus = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.038, 6, 12), thyroidMat);
  isthmus.rotation.z = Math.PI / 2;
  isthmus.position.set(0, 0.885, 0.068);
  thyroidGroup.add(isthmus);

  rootGroup.add(thyroidGroup);
  systems.push({
    id: 'thyroid',
    group: thyroidGroup,
    materials: [thyroidMat],
    shaderMaterials: [],
    anchor: makeAnchor(ORGAN_META.thyroid.anchorLocal),
    hitTarget: makeHitTarget('thyroid', [0, 0.895, 0.065], 0.1),
  });

  // --- 3. LIVER & GALLBLADDER ---
  const liverGroup = new THREE.Group();
  const liverTex = registerTexture(createOrganicTissueTexture('#7D2A27', '#A6443F', '#421210', 37));
  const liverMat = makeOrganMat('#8A332F', '#6B1F1C', liverTex, 0.32, 0.95);
  const gallMat = makeOrganMat('#47785B', '#1F4F37', null, 0.28, 0.9);

  // Right hepatic lobe (viewer's left side = anatomical right)
  const rightHepaticGeo = new THREE.SphereGeometry(0.115, 28, 22);
  rightHepaticGeo.scale(1.12, 0.72, 0.78);
  const rightHepatic = new THREE.Mesh(rightHepaticGeo, liverMat);
  rightHepatic.position.set(-0.095, 0.345, 0.035);
  rightHepatic.rotation.z = 0.22;
  liverGroup.add(rightHepatic);

  // Tapered left hepatic lobe crossing midline
  const leftHepaticGeo = new THREE.ConeGeometry(0.065, 0.16, 22);
  leftHepaticGeo.rotateZ(-Math.PI / 2 + 0.18);
  leftHepaticGeo.scale(1.0, 0.65, 0.72);
  const leftHepatic = new THREE.Mesh(leftHepaticGeo, liverMat);
  leftHepatic.position.set(0.015, 0.365, 0.055);
  liverGroup.add(leftHepatic);

  // Gallbladder tucked beneath inferior liver margin
  const gallbladder = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, 0.032, 6, 12), gallMat);
  gallbladder.position.set(-0.085, 0.265, 0.062);
  gallbladder.rotation.z = 0.35;
  liverGroup.add(gallbladder);

  rootGroup.add(liverGroup);
  systems.push({
    id: 'liver',
    group: liverGroup,
    materials: [liverMat, gallMat],
    shaderMaterials: [],
    anchor: makeAnchor(ORGAN_META.liver.anchorLocal),
    hitTarget: makeHitTarget('liver', [-0.095, 0.34, 0.05], 0.13),
  });

  // --- 4. PANCREAS & METABOLIC AXIS ---
  const metabolicGroup = new THREE.Group();
  const pancreasTex = registerTexture(
    createOrganicTissueTexture('#C48632', '#E5B45C', '#7D4F16', 53)
  );
  const pancreasMat = makeOrganMat('#CA8C36', '#925B14', pancreasTex, 0.38, 0.94);
  const stomachMat = makeOrganMat('#C97B63', '#7C3E2D', null, 0.4, 0.42);

  // Lobulated pancreas curving across upper-mid abdomen
  const pancreasCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.045, 0.205, 0.025),
    new THREE.Vector3(0.015, 0.22, 0.038),
    new THREE.Vector3(0.085, 0.245, 0.015),
    new THREE.Vector3(0.14, 0.265, -0.015),
  ]);
  metabolicGroup.add(
    new THREE.Mesh(new THREE.TubeGeometry(pancreasCurve, 24, 0.026, 12, false), pancreasMat)
  );
  // Pancreatic head
  const pHead = new THREE.Mesh(new THREE.SphereGeometry(0.036, 18, 16), pancreasMat);
  pHead.position.set(-0.052, 0.198, 0.024);
  metabolicGroup.add(pHead);

  // Translucent stomach J-silhouette sitting slightly anterior-left
  const stomachCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.045, 0.37, 0.02),
    new THREE.Vector3(0.115, 0.33, 0.045),
    new THREE.Vector3(0.095, 0.235, 0.062),
    new THREE.Vector3(0.005, 0.23, 0.05),
  ]);
  metabolicGroup.add(
    new THREE.Mesh(new THREE.TubeGeometry(stomachCurve, 22, 0.042, 12, false), stomachMat)
  );

  rootGroup.add(metabolicGroup);
  systems.push({
    id: 'metabolic',
    group: metabolicGroup,
    materials: [pancreasMat, stomachMat],
    shaderMaterials: [],
    anchor: makeAnchor(ORGAN_META.metabolic.anchorLocal),
    hitTarget: makeHitTarget('metabolic', [0.035, 0.23, 0.05], 0.125),
  });

  // --- 5. PAIRED KIDNEYS & URETERS ---
  const kidneyGroup = new THREE.Group();
  const kidneyTex = registerTexture(createOrganicTissueTexture('#85364D', '#B55B74', '#4A1827', 71));
  const kidneyMat = makeOrganMat('#8F3C54', '#5E1E31', kidneyTex, 0.32, 0.94);
  const ureterMat = makeOrganMat('#B89C7A', '#7A6248', null, 0.45, 0.65);

  [
    { side: -1, y: 0.155 }, // Right kidney anatomically slightly lower under liver
    { side: 1, y: 0.195 }, // Left kidney slightly higher
  ].forEach(({ side, y }) => {
    const beanGeo = new THREE.CapsuleGeometry(0.032, 0.052, 10, 16);
    beanGeo.scale(0.85, 1.0, 0.68);
    const bean = new THREE.Mesh(beanGeo, kidneyMat);
    bean.position.set(side * 0.105, y, -0.048);
    bean.rotation.z = side * 0.18;
    kidneyGroup.add(bean);

    // Ureter descending toward pelvis
    const ureterCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.082, y - 0.01, -0.04),
      new THREE.Vector3(side * 0.065, 0.04, -0.025),
      new THREE.Vector3(side * 0.035, -0.1, 0.025),
    ]);
    kidneyGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(ureterCurve, 16, 0.006, 6, false), ureterMat)
    );
  });

  rootGroup.add(kidneyGroup);
  systems.push({
    id: 'kidney',
    group: kidneyGroup,
    materials: [kidneyMat, ureterMat],
    shaderMaterials: [],
    anchor: makeAnchor(ORGAN_META.kidney.anchorLocal),
    hitTarget: makeHitTarget('kidney', [-0.105, 0.165, -0.045], 0.13),
  });

  // --- 6. SYSTEMIC VASCULAR & MICRONUTRIENT STREAM ---
  const nutrientsGroup = new THREE.Group();
  const systemicArteryMat = createVascularFlowShader('#9E2A3B', '#F87171', 5.2);
  const systemicVeinMat = createVascularFlowShader('#355B7D', '#93C5FD', 3.8);

  // Descending abdominal aorta -> iliac -> femoral arteries
  const descAorta = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.015, 0.46, -0.042),
    new THREE.Vector3(0.01, 0.22, -0.035),
    new THREE.Vector3(0.008, 0.02, -0.02),
  ]);
  nutrientsGroup.add(
    new THREE.Mesh(new THREE.TubeGeometry(descAorta, 20, 0.014, 8, false), systemicArteryMat)
  );

  // Inferior Vena Cava
  const ivc = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.022, 0.5, -0.032),
    new THREE.Vector3(-0.022, 0.22, -0.03),
    new THREE.Vector3(-0.018, 0.02, -0.02),
  ]);
  nutrientsGroup.add(
    new THREE.Mesh(new THREE.TubeGeometry(ivc, 20, 0.015, 8, false), systemicVeinMat)
  );

  [-1, 1].forEach((side) => {
    // Carotid artery up to brain
    const carotid = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.015, 0.72, 0.01),
      new THREE.Vector3(side * 0.034, 0.94, 0.012),
      new THREE.Vector3(side * 0.038, 1.15, 0.005),
    ]);
    nutrientsGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(carotid, 14, 0.0075, 7, false), systemicArteryMat)
    );

    // Subclavian -> Brachial vessel down arm
    const brachial = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.03, 0.73, 0.01),
      new THREE.Vector3(side * 0.24, 0.77, 0.005),
      new THREE.Vector3(side * 0.365, 0.52, 0.012),
      new THREE.Vector3(side * 0.408, 0.16, 0.042),
    ]);
    nutrientsGroup.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(brachial, 22, 0.008, 7, false),
        side < 0 ? systemicArteryMat : systemicVeinMat
      )
    );

    // Iliac -> Femoral vessel into legs
    const femoral = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.01, 0.02, -0.02),
      new THREE.Vector3(side * 0.125, -0.15, 0.015),
      new THREE.Vector3(side * 0.14, -0.52, 0.015),
      new THREE.Vector3(side * 0.132, -0.95, 0.0),
    ]);
    nutrientsGroup.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(femoral, 22, 0.009, 7, false),
        side < 0 ? systemicArteryMat : systemicVeinMat
      )
    );
  });

  rootGroup.add(nutrientsGroup);
  systems.push({
    id: 'nutrients',
    group: nutrientsGroup,
    materials: [],
    shaderMaterials: [systemicArteryMat, systemicVeinMat],
    anchor: makeAnchor(ORGAN_META.nutrients.anchorLocal),
    hitTarget: makeHitTarget('nutrients', [-0.26, 0.44, 0.02], 0.13),
  });

  // --- 7. ENDOCRINE & HORMONES AXIS (Hypothalamus-Pituitary + Adrenals + Pelvic) ---
  const hormonesGroup = new THREE.Group();
  const hormoneTex = registerTexture(
    createOrganicTissueTexture('#6D5696', '#9D88C4', '#3F2D63', 89)
  );
  const hormoneMat = makeOrganMat('#735B9E', '#4C1D95', hormoneTex, 0.3, 0.92);
  const axisMat = createVascularFlowShader('#6B5694', '#C4B5FD', 3.0);

  // Translucent brain lobes + glowing pituitary core
  const brainMat = makeOrganMat('#8B7FA6', '#4C1D95', null, 0.48, 0.34);
  [-1, 1].forEach((side) => {
    const hemi = new THREE.SphereGeometry(0.088, 22, 18);
    hemi.scale(0.68, 0.88, 1.08);
    const mesh = new THREE.Mesh(hemi, brainMat);
    mesh.position.set(side * 0.044, 1.275, -0.005);
    hormonesGroup.add(mesh);

    // Suprarenal (adrenal) gland caps atop kidneys
    const adrenal = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.032, 14), hormoneMat);
    adrenal.position.set(side * 0.102, side < 0 ? 0.22 : 0.258, -0.044);
    hormonesGroup.add(adrenal);
  });

  const pituitary = new THREE.Mesh(new THREE.SphereGeometry(0.024, 16, 14), hormoneMat);
  pituitary.position.set(0, 1.21, 0.018);
  hormonesGroup.add(pituitary);

  // Pelvic endocrine core
  const pelvicNode = new THREE.Mesh(new THREE.SphereGeometry(0.042, 18, 16), hormoneMat);
  pelvicNode.scale.set(1.15, 0.78, 0.85);
  pelvicNode.position.set(0, -0.055, 0.035);
  hormonesGroup.add(pelvicNode);

  // HPA signaling axis filament
  const hpaCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.2, 0.015),
    new THREE.Vector3(0, 0.7, -0.025),
    new THREE.Vector3(0, 0.24, -0.032),
    new THREE.Vector3(0, -0.05, 0.03),
  ]);
  hormonesGroup.add(new THREE.Mesh(new THREE.TubeGeometry(hpaCurve, 26, 0.006, 6, false), axisMat));

  rootGroup.add(hormonesGroup);
  systems.push({
    id: 'hormones',
    group: hormonesGroup,
    materials: [hormoneMat, brainMat],
    shaderMaterials: [axisMat],
    anchor: makeAnchor(ORGAN_META.hormones.anchorLocal),
    hitTarget: makeHitTarget('hormones', [0, -0.05, 0.04], 0.13),
  });

  // --- 8. CARDIOPULMONARY (LUNGS) & MUSCULOSKELETAL (DEXA + VO2 MAX) ---
  const fitnessGroup = new THREE.Group();
  const lungsGroup = new THREE.Group();
  const lungTex = registerTexture(createOrganicTissueTexture('#B6767D', '#D9A0A7', '#7A4248', 101));
  const lungMat = makeOrganMat('#BA7D84', '#7F3F48', lungTex, 0.44, 0.56);
  const muscleTex = registerTexture(
    createOrganicTissueTexture('#2F6F58', '#52967D', '#184233', 113)
  );
  const muscleMat = makeOrganMat('#2B6B53', '#164232', muscleTex, 0.36, 0.84);

  // Right lung (3 lobes, slightly fuller) & Left lung (slightly recessed cardiac notch)
  const rightLungGeo = new THREE.CapsuleGeometry(0.088, 0.175, 14, 22);
  rightLungGeo.scale(0.85, 1.0, 0.78);
  const rightLung = new THREE.Mesh(rightLungGeo, lungMat);
  rightLung.position.set(-0.12, 0.585, -0.005);
  rightLung.rotation.z = -0.1;
  lungsGroup.add(rightLung);

  const leftLungGeo = new THREE.CapsuleGeometry(0.08, 0.165, 14, 22);
  leftLungGeo.scale(0.8, 1.0, 0.76);
  const leftLung = new THREE.Mesh(leftLungGeo, lungMat);
  leftLung.position.set(0.125, 0.59, -0.01);
  leftLung.rotation.z = 0.12;
  lungsGroup.add(leftLung);

  // Trachea & primary bronchi
  const trachea = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.24, 14), lungMat);
  trachea.position.set(0, 0.82, 0.018);
  lungsGroup.add(trachea);

  fitnessGroup.add(lungsGroup);

  // Sculpted quadriceps anatomical muscle bundle in thigh (DEXA lean mass benchmark)
  [-1, 1].forEach((side) => {
    const quadGeo = new THREE.CapsuleGeometry(0.052, 0.32, 10, 18);
    quadGeo.scale(0.9, 1.0, 0.85);
    const quad = new THREE.Mesh(quadGeo, muscleMat);
    quad.position.set(side * 0.145, -0.45, 0.022);
    quad.rotation.z = side * 0.04;
    fitnessGroup.add(quad);
  });

  rootGroup.add(fitnessGroup);
  systems.push({
    id: 'fitness',
    group: fitnessGroup,
    materials: [lungMat, muscleMat],
    shaderMaterials: [],
    anchor: makeAnchor(ORGAN_META.fitness.anchorLocal),
    hitTarget: makeHitTarget('fitness', [-0.145, -0.46, 0.04], 0.14),
  });

  return { systems, hitTargets, heartGroup, lungsGroup };
}

interface ProjectedAnchor {
  x: number;
  y: number;
  visible: boolean;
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
  const [isolateActive, setIsolateActive] = useState(false);

  // Live DOM refs for 60fps leader-line projection without React re-render churn
  const lineRefs = useRef<Partial<Record<BiomarkerCategoryId, HTMLDivElement | null>>>({});
  const dotRefs = useRef<Partial<Record<BiomarkerCategoryId, HTMLDivElement | null>>>({});

  const highlightedRef = useRef<BiomarkerCategoryId>(highlightedCategory);
  const isolateRef = useRef<boolean>(isolateActive);
  const targetYawRef = useRef<number>(getCategoryById(highlightedCategory).focusYaw);
  const manualYawOffsetRef = useRef<number>(0);
  const onSelectRef = useRef(onSelectCategory);

  useEffect(() => {
    onSelectRef.current = onSelectCategory;
  }, [onSelectCategory]);

  useEffect(() => {
    isolateRef.current = isolateActive;
  }, [isolateActive]);

  useEffect(() => {
    highlightedRef.current = highlightedCategory;
    targetYawRef.current = getCategoryById(highlightedCategory).focusYaw;
    manualYawOffsetRef.current = 0;
  }, [highlightedCategory]);

  const countsByCategory = useRef<Record<BiomarkerCategoryId, number>>(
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
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
    camera.position.set(0, 0.02, 5.45);
    camera.lookAt(0, -0.04, 0);

    // Gallery clinical lighting rig
    scene.add(new THREE.AmbientLight('#FFFFFF', 0.82));

    const keyLight = new THREE.DirectionalLight('#FAF9F6', 1.45);
    keyLight.position.set(2.5, 3.8, 4.4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#CBD8E6', 1.05);
    rimLight.position.set(-3.0, 2.0, -3.0);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#FFF5EB', 0.55);
    fillLight.position.set(-2.2, -1.5, 2.8);
    scene.add(fillLight);

    const rootGroup = new THREE.Group();
    const texturesToDispose: THREE.Texture[] = [];

    const bodyShellMat = createTransparentBodyShader();
    const bodyShell = buildTransparentAnatomyShell(bodyShellMat);
    const { systems, hitTargets, heartGroup, lungsGroup } = buildAnatomyOrgans(
      rootGroup,
      texturesToDispose
    );
    // Add transparent shell after organs so alpha blending layers cleanly
    rootGroup.add(bodyShell);
    scene.add(rootGroup);

    let stageWidth = container.clientWidth || 500;
    let stageHeight = container.clientHeight || 520;

    const resize = () => {
      stageWidth = container.clientWidth || 500;
      stageHeight = container.clientHeight || 520;
      renderer.setSize(stageWidth, stageHeight, false);
      camera.aspect = stageWidth / stageHeight;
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
    const projVec = new THREE.Vector3();
    let frameId = 0;

    // Label dock positions in container pixels (left column & right column)
    const getLabelDock = (meta: OrganMeta): { x: number; y: number } => {
      const topPad = 70;
      const bottomPad = 148;
      const usableH = Math.max(200, stageHeight - topPad - bottomPad);
      const y = topPad + (meta.slotIndex / 3) * usableH;
      const x = meta.side === 'left' ? 128 : stageWidth - 128;
      return { x, y };
    };

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      bodyShellMat.uniforms.uTime.value = elapsed;

      const desiredYaw =
        targetYawRef.current + manualYawOffsetRef.current + Math.sin(elapsed * 0.45) * 0.055;
      currentYaw += (desiredYaw - currentYaw) * 0.08;
      rootGroup.rotation.y = currentYaw;
      rootGroup.position.y = Math.sin(elapsed * 0.8) * 0.012;

      // Physiological 64 BPM dual-beat cardiac cycle
      const beatPhase = (elapsed * 1.07) % 1.0;
      const systole1 = Math.exp(-Math.pow((beatPhase - 0.12) * 18, 2));
      const systole2 = Math.exp(-Math.pow((beatPhase - 0.28) * 20, 2)) * 0.55;
      const heartPulse = 1 + (systole1 + systole2) * 0.055;
      heartGroup.scale.setScalar(heartPulse);

      // Gentle 14 breaths/min pulmonary expansion
      const breath = 1 + Math.sin(elapsed * 1.45) * 0.022;
      lungsGroup.scale.set(breath, 1 + Math.sin(elapsed * 1.45) * 0.01, breath);

      const activeId = highlightedRef.current;
      const isIsolated = isolateRef.current;

      systems.forEach((sys) => {
        const isActive = sys.id === activeId;
        const targetOpacity = isActive ? 0.98 : isIsolated ? 0.1 : 0.42;
        const targetEmissive = isActive ? 0.45 + Math.sin(elapsed * 3.6) * 0.16 : 0.08;

        sys.materials.forEach((mat) => {
          const baseMax = mat.opacity < 0.5 && !isActive && !isIsolated ? mat.opacity : targetOpacity;
          mat.opacity += (baseMax - mat.opacity) * 0.1;
          mat.emissiveIntensity += (targetEmissive - mat.emissiveIntensity) * 0.1;
        });

        sys.shaderMaterials.forEach((sMat) => {
          sMat.uniforms.uTime.value = elapsed;
          sMat.uniforms.uHighlight.value += ((isActive ? 1.0 : 0.15) - sMat.uniforms.uHighlight.value) * 0.1;
          const shaderTargetOp = isActive ? 0.96 : isIsolated ? 0.12 : 0.48;
          sMat.uniforms.uOpacity.value += (shaderTargetOp - sMat.uniforms.uOpacity.value) * 0.1;
        });
      });

      rootGroup.updateMatrixWorld(true);
      renderer.render(scene, camera);

      // Update 2D projected callout dots & leader lines
      if (stageWidth >= 420) {
        systems.forEach((sys) => {
          const meta = ORGAN_META[sys.id];
          sys.anchor.getWorldPosition(projVec);
          projVec.project(camera);

          const projected: ProjectedAnchor = {
            x: (projVec.x * 0.5 + 0.5) * stageWidth,
            y: (-projVec.y * 0.5 + 0.5) * stageHeight,
            visible: projVec.z < 1,
          };

          const dotEl = dotRefs.current[sys.id];
          const lineEl = lineRefs.current[sys.id];

          if (dotEl) {
            dotEl.style.transform = `translate3d(${projected.x}px, ${projected.y}px, 0)`;
            dotEl.style.opacity = projected.visible ? '1' : '0';
          }

          if (lineEl) {
            const dock = getLabelDock(meta);
            const dx = dock.x - projected.x;
            const dy = dock.y - projected.y;
            const len = Math.hypot(dx, dy);
            const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
            lineEl.style.transform = `translate3d(${projected.x}px, ${projected.y}px, 0) rotate(${deg}deg)`;
            lineEl.style.width = `${len}px`;
            lineEl.style.opacity = projected.visible
              ? sys.id === activeId
                ? '0.9'
                : '0.32'
              : '0';
          }
        });
      }
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      texturesToDispose.forEach((t) => t.dispose());
      envTex.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
  }, []);

  const currentFocusId = hoveredCategory ?? highlightedCategory;
  const currentCat = getCategoryById(currentFocusId);
  const currentMeta = ORGAN_META[currentFocusId];

  const handleResetView = () => {
    manualYawOffsetRef.current = 0;
    targetYawRef.current = getCategoryById(highlightedCategory).focusYaw;
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[#DCE2EC] bg-[#F5F6F8] shadow-[0_24px_56px_-28px_rgba(22,25,34,0.16)]">
      {/* Technical Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E7F0] bg-white/95 px-5 py-3.5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A589C]">
            {locale === 'zh-HK'
              ? '3D 透明生理結構圖 · 即時投影標註'
              : 'Transparent 3D Physiology · Live Callouts'}
          </p>
          <p className="text-sm font-semibold text-[#161922]">
            {currentCat.organName[locale]}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsolateActive((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              isolateActive
                ? 'border-[#5A589C] bg-[#5A589C] text-white'
                : 'border-[#D5DCE8] bg-white text-[#525B6D] hover:border-[#5A589C] hover:text-[#161922]'
            }`}
          >
            {isolateActive ? (
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {isolateActive
                ? locale === 'zh-HK'
                  ? '僅顯示此系統'
                  : 'Isolated'
                : locale === 'zh-HK'
                  ? '全部器官'
                  : 'All Organs'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleResetView}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D5DCE8] bg-white px-3 py-1 text-xs font-medium text-[#525660] transition-colors hover:border-[#5A589C] hover:text-[#161922]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === 'zh-HK' ? '重設' : 'Reset'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Transparent 3D Anatomy Stage with Projected Labels & Leader Lines */}
      <div
        ref={containerRef}
        className="relative h-[480px] w-full select-none overflow-hidden bg-[radial-gradient(65%_65%_at_50%_42%,#FFFFFF_0%,#F1F3F8_68%,#E8ECF5_100%)] sm:h-[540px]"
        data-testid="human-body-3d"
      >
        {webglReady ? (
          <>
            <canvas
              ref={canvasRef}
              aria-label={
                locale === 'zh-HK'
                  ? '透明 3D 人體生理與器官結構圖，拖曳旋轉或點擊器官標籤檢視香港生物標記'
                  : 'Transparent 3D anatomical human body with internal organs. Drag to rotate or click any organ label to inspect Hong Kong biomarkers.'
              }
              className="h-full w-full touch-none"
            />

            {/* 60fps Projected Leader Lines & Anchor Dots (Desktop / Tablet) */}
            <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden="true">
              {BIOMARKER_CATEGORIES.map((cat) => {
                const isSelected = cat.id === currentFocusId;
                const meta = ORGAN_META[cat.id];
                return (
                  <div key={cat.id}>
                    <div
                      ref={(el) => {
                        lineRefs.current[cat.id] = el;
                      }}
                      className="absolute left-0 top-0 h-[1px] origin-left transition-opacity duration-200"
                      style={{
                        backgroundColor: isSelected ? meta.accentHex : '#64748B',
                        opacity: 0,
                      }}
                    />
                    <div
                      ref={(el) => {
                        dotRefs.current[cat.id] = el;
                      }}
                      className="absolute left-0 top-0 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full border-2 border-white shadow-xs transition-opacity duration-200"
                      style={{
                        backgroundColor: meta.accentHex,
                        opacity: 0,
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Left Column Floating Anatomical Labels */}
            <div className="pointer-events-none absolute bottom-[132px] left-3 top-[52px] hidden w-[122px] flex-col justify-between sm:flex">
              {LEFT_SLOTS.map((id) => {
                const cat = getCategoryById(id);
                const meta = ORGAN_META[id];
                const isSelected = id === currentFocusId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectCategory(id)}
                    onMouseEnter={() => setHoveredCategory(id)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    className={`pointer-events-auto cursor-pointer rounded-xl border px-2.5 py-2 text-left backdrop-blur-md transition-all ${
                      isSelected
                        ? 'border-[#5A589C] bg-white/95 shadow-sm'
                        : 'border-[#DDE2EA]/90 bg-white/75 hover:border-[#5A589C]/50 hover:bg-white/95'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: meta.accentHex }}
                      />
                      <span className="truncate text-xs font-semibold text-[#181A1F]">
                        {cat.shortLabel[locale]}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#64748B] tabular-nums">
                      {countsByCategory[id]} {locale === 'zh-HK' ? '項指標' : 'markers'}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Column Floating Anatomical Labels */}
            <div className="pointer-events-none absolute bottom-[132px] right-3 top-[52px] hidden w-[122px] flex-col justify-between sm:flex">
              {RIGHT_SLOTS.map((id) => {
                const cat = getCategoryById(id);
                const meta = ORGAN_META[id];
                const isSelected = id === currentFocusId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectCategory(id)}
                    onMouseEnter={() => setHoveredCategory(id)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    className={`pointer-events-auto cursor-pointer rounded-xl border px-2.5 py-2 text-left backdrop-blur-md transition-all ${
                      isSelected
                        ? 'border-[#5A589C] bg-white/95 shadow-sm'
                        : 'border-[#DDE2EA]/90 bg-white/75 hover:border-[#5A589C]/50 hover:bg-white/95'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: meta.accentHex }}
                      />
                      <span className="truncate text-xs font-semibold text-[#181A1F]">
                        {cat.shortLabel[locale]}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#64748B] tabular-nums">
                      {countsByCategory[id]} {locale === 'zh-HK' ? '項指標' : 'markers'}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Bottom Floating Physiology Description Overlay Card */}
            <div className="pointer-events-none absolute inset-x-3 bottom-3">
              <div className="rounded-xl border border-[#DCE0E5] bg-white/90 px-4 py-3 shadow-xs backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: currentMeta.accentHex }}
                    />
                    <span className="text-xs font-semibold text-[#181A1F]">
                      {currentCat.organName[locale]}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-[#64748B]">
                    {locale === 'zh-HK' ? '拖曳旋轉 360°' : 'Drag to rotate 360°'}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  {currentMeta.physiologyDesc[locale]}
                </p>
              </div>
            </div>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center px-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D8D5CD] bg-white text-sm font-semibold text-[#181A1F]">
              {currentCat.shortLabel[locale]}
            </div>
            <p className="mt-3 text-sm font-semibold text-[#181A1F]">
              {currentCat.organName[locale]}
            </p>
            <p className="mt-1 max-w-xs text-xs text-[#525660]">
              {currentMeta.physiologyDesc[locale]}
            </p>
          </div>
        )}
      </div>

      {/* Mobile & Quick Organ Legend Bar */}
      <div className="border-t border-[#E5E3DC] bg-white px-4 py-3 sm:hidden">
        <div className="flex flex-wrap gap-1.5">
          {BIOMARKER_CATEGORIES.map((cat) => {
            const meta = ORGAN_META[cat.id];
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
                    : 'border border-[#E5E3DC] bg-[#FAF9F6] text-[#525660]'
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: isSelected ? '#FFFFFF' : meta.accentHex }}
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
