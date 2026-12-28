'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ArrowDownRight, Pause, Play } from 'lucide-react';
import type { Locale, TierId } from '@/lib/types';

export type ProtocolChapter = 'blood' | 'dexa' | 'network' | 'timeline';

export interface LongevityProtocol3DProps {
  locale: Locale;
  selectedTier: TierId;
}

const PARTICLE_COUNT = 1600;

interface ChapterMeta {
  id: ProtocolChapter;
  index: string;
  keyLabel: Record<Locale, string>;
  hudTitle: Record<Locale, string>;
  readouts: (p: number) => Array<{
    code: string;
    value: string;
    unit: string;
    tag: string;
  }>;
}

function mix(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

const CHAPTERS: ChapterMeta[] = [
  {
    id: 'blood',
    index: '01',
    keyLabel: { en: 'BLOOD 100+', 'zh-HK': '血液 100+' },
    hudTitle: { en: 'BIOMARKER SPECTROMETER', 'zh-HK': '生物標記光譜模型' },
    readouts: (p) => [
      { code: 'APOB', value: String(Math.round(mix(98, 65, p))), unit: 'mg/dL', tag: p > 0.1 ? `−${Math.round(mix(0, 33, p))}` : 'M0' },
      { code: 'INSULIN', value: mix(7.6, 3.8, p).toFixed(1), unit: 'µIU/mL', tag: p > 0.1 ? `−${Math.round(mix(0, 50, p))}%` : 'M0' },
      { code: 'HS-CRP', value: mix(1.4, 0.32, p).toFixed(2), unit: 'mg/L', tag: p > 0.1 ? 'CALM' : 'M0' },
    ],
  },
  {
    id: 'dexa',
    index: '02',
    keyLabel: { en: 'DEXA + VO₂', 'zh-HK': 'DEXA + VO₂' },
    hudTitle: { en: 'PHYSIOLOGICAL ENVELOPE', 'zh-HK': '生理效能掃描' },
    readouts: (p) => [
      { code: 'VO2 MAX', value: mix(41.4, 52.1, p).toFixed(1), unit: 'mL/kg', tag: p > 0.1 ? `+${mix(0, 10.7, p).toFixed(1)}` : 'M0' },
      { code: 'VISCERAL', value: String(Math.round(mix(690, 395, p))), unit: 'g', tag: p > 0.1 ? `−${Math.round(mix(0, 43, p))}%` : 'M0' },
      { code: 'BMD', value: `+${mix(0.3, 0.9, p).toFixed(1)}`, unit: 'SD', tag: 'OPTIMAL' },
    ],
  },
  {
    id: 'network',
    index: '03',
    keyLabel: { en: 'HK ENDPOINTS', 'zh-HK': '香港實體據點' },
    hudTitle: { en: 'HK / SZ PHYSICAL TOPOGRAPHY', 'zh-HK': '港深實體服務網絡' },
    readouts: () => [
      { code: 'PATHOLOGY', value: '28', unit: 'LABS', tag: 'CENTRAL' },
      { code: 'TRAINING', value: '46', unit: 'SITES', tag: 'PHYSIO · PT' },
      { code: 'RECOVERY', value: '39', unit: 'SPACES', tag: 'SAUNA · DIET' },
    ],
  },
  {
    id: 'timeline',
    index: '04',
    keyLabel: { en: '12-MO ARC', 'zh-HK': '12 個月演變' },
    hudTitle: { en: 'COMPOUNDING BIO-AGE PACE', 'zh-HK': '縱向生物年齡曲線' },
    readouts: (p) => [
      { code: 'BIO PACE', value: `${mix(0.98, 0.81, p).toFixed(2)}×`, unit: 'YR/YR', tag: `−${mix(0, 3.8, p).toFixed(1)}Y` },
      { code: 'HRV', value: String(Math.round(mix(47, 76, p))), unit: 'ms', tag: `+${Math.round(mix(0, 62, p))}%` },
      { code: 'SCORE', value: String(Math.round(mix(61, 95, p))), unit: '/100', tag: `M${String(Math.round(p * 12)).padStart(2, '0')}` },
    ],
  },
];

// Custom GLSL Liquid-Titanium Biometric Sculpture Shaders
const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uTurbulence;
  uniform float uFrequency;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplacement;

  // Compact 3D Simplex-like harmonic field for silky organic breathing motion
  float field(vec3 p) {
    float n = sin(p.x * 1.9 + uTime * 0.55) * cos(p.y * 1.7 - uTime * 0.42) * sin(p.z * 2.1 + uTime * 0.38);
    float n2 = sin(p.x * 3.8 - uTime * 0.7) * sin(p.y * 3.4 + uTime * 0.5) * cos(p.z * 3.2 - uTime * 0.6);
    return n * 0.65 + n2 * 0.35;
  }

  void main() {
    vec3 pos = position;
    float d = field(pos * uFrequency);
    vDisplacement = d;
    vec3 displaced = pos + normal * (d * uTurbulence);

    // Approximate perturbed normal for studio-grade Fresnel sheen
    float eps = 0.06;
    float dx = field((pos + vec3(eps, 0.0, 0.0)) * uFrequency) - d;
    float dy = field((pos + vec3(0.0, eps, 0.0)) * uFrequency) - d;
    float dz = field((pos + vec3(0.0, 0.0, eps)) * uFrequency) - d;
    vec3 perturbedNormal = normalize(normal - vec3(dx, dy, dz) * (uTurbulence * 2.8));

    vNormal = normalize(normalMatrix * perturbedNormal);
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uProgress;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplacement;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.75);

    // Studio key + subtle indigo fill + muted rose subsurface rim
    vec3 L1 = normalize(vec3(0.65, 0.85, 0.75));
    vec3 L2 = normalize(vec3(-0.8, 0.2, 0.5));
    vec3 L3 = normalize(vec3(0.4, -0.75, 0.5));

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    float diff3 = max(dot(N, L3), 0.0);

    vec3 H1 = normalize(L1 + V);
    float spec = pow(max(dot(N, H1), 0.0), 42.0);

    // Brushed obsidian-titanium base transitioning toward calm luminous silver-indigo
    vec3 baseDark = vec3(0.09, 0.11, 0.15);
    vec3 silverTone = vec3(0.76, 0.80, 0.88);
    vec3 indigoTone = vec3(0.36, 0.38, 0.68);
    vec3 roseTone = vec3(0.79, 0.36, 0.44);

    vec3 col = baseDark;
    col += silverTone * diff1 * (0.42 + uProgress * 0.18);
    col += indigoTone * diff2 * (0.35 + uProgress * 0.25);
    col += roseTone * diff3 * (0.36 - uProgress * 0.14);

    // Anodized silver-rose Fresnel rim
    vec3 rimCol = mix(roseTone, silverTone, 0.45 + uProgress * 0.38);
    col += rimCol * fresnel * 0.92;
    col += vec3(0.95, 0.97, 1.0) * spec * 0.55;

    // Subtle elevation sheen
    col += indigoTone * smoothstep(0.15, 0.8, vDisplacement) * 0.16;

    gl_FragColor = vec4(col, 0.94);
  }
`;

// Custom GLSL Soft Bokeh Volumetric Particle Shaders
const PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aColor;
  attribute float aSize;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(1.5, -mvPos.z);
    gl_PointSize = aSize * uPixelRatio * (18.0 / dist);
    vAlpha = clamp(1.15 - (dist - 3.2) * 0.14, 0.18, 0.92);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float r = length(uv);
    if (r > 0.5) discard;
    float soft = smoothstep(0.5, 0.08, r);
    gl_FragColor = vec4(vColor, soft * vAlpha);
  }
`;

function createVernierTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.44;

  ctx.clearRect(0, 0, size, size);

  // Outer & inner precision ring hairlines rendered via filled arcs (even-odd)
  ctx.fillStyle = 'rgba(205, 214, 232, 0.22)';
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.arc(cx, cy, radius - 2, 0, Math.PI * 2, true);
  ctx.fill();

  ctx.fillStyle = 'rgba(130, 142, 170, 0.14)';
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 20, 0, Math.PI * 2);
  ctx.arc(cx, cy, radius - 21.5, 0, Math.PI * 2, true);
  ctx.fill();

  // 120 precision machined radial degree ticks
  for (let i = 0; i < 120; i++) {
    const angle = (i / 120) * Math.PI * 2;
    const isMajor = i % 10 === 0;
    const isMid = i % 5 === 0;
    const len = isMajor ? 22 : isMid ? 13 : 7;
    const thickness = isMajor ? 2.6 : 1.3;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.fillStyle = isMajor
      ? i % 30 === 0
        ? 'rgba(209, 102, 120, 0.9)'
        : 'rgba(220, 227, 240, 0.7)'
      : 'rgba(165, 178, 202, 0.3)';
    ctx.fillRect(radius - len, -thickness / 2, len, thickness);
    ctx.restore();
  }

  // Cardinal technical micro-labels
  ctx.font = '600 18px monospace';
  ctx.fillStyle = 'rgba(218, 225, 238, 0.72)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const labels = ['000 // APOB', '090 // VO2', '180 // DEXA', '270 // HKG'];
  labels.forEach((label, idx) => {
    const a = idx * (Math.PI / 2) - Math.PI / 2;
    const lx = cx + Math.cos(a) * (radius + 26);
    const ly = cy + Math.sin(a) * (radius + 26);
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(label, 0, 0);
    ctx.restore();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function buildParticleFormation(
  chapter: ProtocolChapter,
  progress: number,
  count: number
): Float32Array {
  const out = new Float32Array(count * 3);
  const calm = 0.2 + progress * 0.8;

  for (let i = 0; i < count; i++) {
    const u = i / count;
    const golden = Math.PI * (1 + Math.sqrt(5)) * i;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const spread = (1 - calm) * 0.42;
    const jx = Math.sin(i * 19.13) * spread;
    const jy = Math.cos(i * 41.77) * spread;
    const jz = Math.sin(i * 73.31) * spread;

    let x = 0;
    let y = 0;
    let z = 0;

    if (chapter === 'blood') {
      // Sweeping orbital biomarker cloud + crisp helical ribbon
      if (i < count * 0.45) {
        const t = (i / (count * 0.45)) * Math.PI * 6 - Math.PI * 3;
        const strand = i % 2 === 0 ? 1 : -1;
        const r = 1.95 + Math.sin(t * 2) * 0.2;
        x = Math.cos(t) * r * strand;
        y = (i / (count * 0.45) - 0.5) * 3.8;
        z = Math.sin(t) * r * strand;
      } else {
        const r = 2.55 + ((i % 7) * 0.19);
        x = r * Math.sin(phi) * Math.cos(golden);
        y = r * Math.cos(phi) * 0.72;
        z = r * Math.sin(phi) * Math.sin(golden);
      }
    } else if (chapter === 'dexa') {
      // Sculpted volumetric ergonomic torso + radial VO2 cadence waves
      if (i < count * 0.6) {
        const h = (i / (count * 0.6)) * 2 - 1;
        const a = (i % 40) * ((Math.PI * 2) / 40) + h * 0.25;
        const w = 0.9 + 0.62 * Math.sin((h + 1) * Math.PI * 0.52) * (1 - Math.abs(h) * 0.22);
        x = Math.cos(a) * w * (0.95 + progress * 0.1);
        y = h * 2.25;
        z = Math.sin(a) * w * 0.64;
      } else {
        const ringIdx = i % 3;
        const a = ((i - count * 0.6) / (count * 0.4)) * Math.PI * 2;
        const r = 2.4 + ringIdx * 0.48 + Math.sin(a * 8) * (0.08 + progress * 0.12);
        x = Math.cos(a) * r;
        y = (ringIdx - 1) * 0.45 + Math.sin(a * 4) * 0.15;
        z = Math.sin(a) * r;
      }
    } else if (chapter === 'network') {
      // Sweeping 3D isometric Hong Kong Harbour topography with 5 illuminated endpoint spires
      const cols = 40;
      const rows = Math.ceil(count / cols);
      const col = i % cols;
      const row = Math.floor(i / cols);
      const gx = (col / (cols - 1) - 0.5) * 6.8;
      const gz = (row / (rows - 1) - 0.5) * 5.0;
      const hubs = [
        [-1.8, -0.5], // Central Pathology
        [-0.5, 0.75], // Admiralty DEXA/VO2
        [0.9, -0.3], // Causeway Bay Training
        [2.0, 0.8], // Thermal Sauna / Wellness
        [0.15, -1.7], // SZ Cross-border Imaging
      ];
      let gy = Math.sin(gx * 0.9) * Math.cos(gz * 0.9) * 0.18 - 0.85;
      for (const [hx, hz] of hubs) {
        const d = Math.hypot(gx - hx, gz - hz);
        if (d < 0.72) {
          gy += (0.72 - d) * (2.4 + progress * 0.9);
        }
      }
      x = gx;
      y = gy;
      z = gz;
    } else {
      // Full-bleed golden harmonic 12-month trajectory ribbon
      const t = u * Math.PI * 4.5;
      const ribbon = ((i % 16) - 7.5) * 0.11;
      x = (u - 0.5) * 6.8;
      y = Math.sin(t) * (0.85 - progress * 0.32) + (u - 0.4) * (1.1 + progress * 0.85) + ribbon * 0.45;
      z = Math.cos(t) * (1.45 - progress * 0.25) + ribbon;
    }

    out[i * 3] = x + jx;
    out[i * 3 + 1] = y + jy;
    out[i * 3 + 2] = z + jz;
  }

  return out;
}

export function LongevityProtocol3D({
  locale,
  selectedTier,
}: LongevityProtocol3DProps) {
  const [chapter, setChapter] = useState<ProtocolChapter>('blood');
  const [month, setMonth] = useState<number>(9);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const [webglReady, setWebglReady] = useState<boolean>(true);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const chapterRef = useRef<ProtocolChapter>(chapter);
  const progressRef = useRef<number>(month / 12);
  const targetOrbitRef = useRef({ x: 0.16, y: 0.28 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });

  useEffect(() => {
    chapterRef.current = chapter;
  }, [chapter]);

  useEffect(() => {
    progressRef.current = month / 12;
  }, [month]);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setMonth((prev) => (prev >= 12 ? 0 : Number((prev + 0.25).toFixed(2))));
    }, 100);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  useEffect(() => {
    const container = stageRef.current;
    if (!container || typeof window === 'undefined') return;

    if (/jsdom/i.test(window.navigator.userAgent)) {
      setWebglReady(false);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) {
        setWebglReady(false);
        return;
      }
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 720;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Real studio reflections via PMREM RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 6.8);

    const rig = new THREE.Group();
    // Offset slightly right on desktop so left editorial typography has effortless negative space
    rig.position.set(width >= 1024 ? 1.15 : 0, 0.15, 0);
    scene.add(rig);

    // 1. Living Liquid-Titanium Biometric Sculpture (Custom GLSL ShaderMaterial)
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 48);
    const coreUniforms = {
      uTime: { value: 0 },
      uTurbulence: { value: 0.18 },
      uFrequency: { value: 1.35 },
      uProgress: { value: progressRef.current },
    };
    const coreMat = new THREE.ShaderMaterial({
      uniforms: coreUniforms,
      vertexShader: CORE_VERTEX_SHADER,
      fragmentShader: CORE_FRAGMENT_SHADER,
      transparent: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rig.add(coreMesh);

    // 2. Machined Anodized Titanium Gimbal Bezel (PBR reflecting RoomEnvironment)
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0xd4dbe8,
      metalness: 0.94,
      roughness: 0.16,
    });
    const roseAccentMat = new THREE.MeshStandardMaterial({
      color: 0xc96073,
      metalness: 0.72,
      roughness: 0.24,
    });

    const outerBezel = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.018, 24, 160), titaniumMat);
    outerBezel.rotation.set(Math.PI * 0.44, 0.14, 0);
    rig.add(outerBezel);

    const innerBezel = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.011, 20, 128), roseAccentMat);
    innerBezel.rotation.set(-Math.PI * 0.34, Math.PI * 0.28, 0);
    rig.add(innerBezel);

    // 3. Precision Machined Degree-Vernier Dial Plane (High-DPI CanvasTexture)
    const vernierTex = createVernierTexture();
    const vernierGeo = new THREE.PlaneGeometry(4.9, 4.9);
    const vernierMat = new THREE.MeshBasicMaterial({
      map: vernierTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });
    const vernierMesh = new THREE.Mesh(vernierGeo, vernierMat);
    vernierMesh.rotation.x = Math.PI * 0.44;
    rig.add(vernierMesh);

    // 4. 1,600 Volumetric Soft-Bokeh Biomarker Particles (Custom GLSL)
    const initialPos = buildParticleFormation(chapterRef.current, progressRef.current, PARTICLE_COUNT);
    const currentPos = new Float32Array(initialPos);
    let targetPos: Float32Array = new Float32Array(initialPos);
    let lastChapter = chapterRef.current;
    let lastProgress = progressRef.current;

    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const cSilver = new THREE.Color('#E3E8F2');
    const cIndigo = new THREE.Color('#7A7ED4');
    const cRose = new THREE.Color('#D9697C');
    const tmp = new THREE.Color();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      if (i % 11 === 0) {
        tmp.copy(cRose);
        sizes[i] = 2.6;
      } else if (i % 3 === 0) {
        tmp.copy(cIndigo);
        sizes[i] = 1.9;
      } else {
        tmp.copy(cSilver);
        sizes[i] = 1.45;
      }
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(currentPos, 3));
    pGeo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    pGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

    const pMat = new THREE.ShaderMaterial({
      uniforms: {
        uPixelRatio: { value: pixelRatio },
      },
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particlePoints = new THREE.Points(pGeo, pMat);
    rig.add(particlePoints);

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const p = progressRef.current;

      if (chapterRef.current !== lastChapter || Math.abs(p - lastProgress) > 0.001) {
        targetPos = buildParticleFormation(chapterRef.current, p, PARTICLE_COUNT);
        lastChapter = chapterRef.current;
        lastProgress = p;
      }

      // Update living shader core smoothly
      coreUniforms.uTime.value = reducedMotion ? 0 : t;
      coreUniforms.uProgress.value += (p - coreUniforms.uProgress.value) * 0.08;
      const desiredTurb = chapterRef.current === 'network' ? 0.06 : 0.24 - p * 0.11;
      coreUniforms.uTurbulence.value += (desiredTurb - coreUniforms.uTurbulence.value) * 0.06;

      const targetCoreScale = chapterRef.current === 'network' ? 0.42 : 0.94 + p * 0.1;
      coreMesh.scale.x += (targetCoreScale - coreMesh.scale.x) * 0.06;
      coreMesh.scale.setScalar(coreMesh.scale.x);

      // Smooth morph of 1,600 volumetric particles
      const posAttr = pGeo.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const speed = reducedMotion ? 0.25 : 0.065;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const k = i * 3;
        arr[k] += (targetPos[k] - arr[k]) * speed;
        arr[k + 1] += (targetPos[k + 1] - arr[k + 1]) * speed;
        arr[k + 2] += (targetPos[k + 2] - arr[k + 2]) * speed;
      }
      posAttr.needsUpdate = true;

      // Whisper-quiet precision bezel rotation
      if (!reducedMotion) {
        outerBezel.rotation.z = t * 0.06;
        vernierMesh.rotation.z = -t * 0.035;
        innerBezel.rotation.y = Math.PI * 0.28 - t * 0.09;
        if (!dragRef.current.active) {
          targetOrbitRef.current.y += 0.0014;
        }
      }

      rig.rotation.y += (targetOrbitRef.current.y - rig.rotation.y) * 0.055;
      rig.rotation.x += (targetOrbitRef.current.x - rig.rotation.x) * 0.055;

      renderer?.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 720;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      rig.position.x = w >= 1024 ? 1.15 : 0;
    };

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    ro?.observe(container);

    return () => {
      window.cancelAnimationFrame(frameId);
      ro?.disconnect();
      coreGeo.dispose();
      coreMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      outerBezel.geometry.dispose();
      innerBezel.geometry.dispose();
      titaniumMat.dispose();
      roseAccentMat.dispose();
      vernierGeo.dispose();
      vernierMat.dispose();
      vernierTex?.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer?.dispose();
    };
  }, []);

  const activeChapter = useMemo(
    () => CHAPTERS.find((c) => c.id === chapter) ?? CHAPTERS[0],
    [chapter]
  );
  const readouts = useMemo(() => activeChapter.readouts(month / 12), [activeChapter, month]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    targetOrbitRef.current.y += dx * 0.0065;
    targetOrbitRef.current.x = Math.max(-0.55, Math.min(0.65, targetOrbitRef.current.x + dy * 0.005));
  };
  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const tierCode =
    selectedTier === 'essential' ? 'T01' : selectedTier === 'executive' ? 'T03' : 'T02';

  return (
    <section
      id="demo"
      data-testid="longevity-3d-deck"
      className="relative flex min-h-[86svh] flex-col justify-between overflow-hidden border-b border-[#232938] bg-[#0D1016] text-[#EEF1F7]"
    >
      {/* Full-Bleed Edge-to-Edge Three.js WebGL Canvas */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="absolute inset-0 cursor-grab select-none active:cursor-grabbing"
        style={{
          background:
            'radial-gradient(58% 62% at 64% 46%, rgba(88, 92, 166, 0.22) 0%, rgba(200, 92, 110, 0.08) 42%, rgba(13, 16, 22, 1) 78%)',
        }}
      >
        {!webglReady ? (
          <div className="flex h-full w-full items-center justify-end pr-16 opacity-40">
            <div className="h-72 w-72 rounded-full border border-dashed border-[#7A7ED4]" />
          </div>
        ) : null}
      </div>

      {/* Subtle Architectural Hairline Grid Overlay (Zero pointer interference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border-x border-white/[0.04] mx-auto max-w-7xl"
      />

      {/* Top Editorial Status Line */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E99B0] sm:px-8">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C85C6E] shadow-[0_0_8px_#C85C6E]" />
          <span>{activeChapter.index} {'//'} {activeChapter.hudTitle[locale]}</span>
        </span>
        <span className="hidden sm:inline">
          {tierCode} · {locale === 'zh-HK' ? '拖曳旋轉 3D 模型' : 'DRAG TO ORBIT · LIVE WEBGL'}
        </span>
      </div>

      {/* Center Hero Overlay — Massive Studio Typography + Floating Right Readouts */}
      <div className="pointer-events-none relative z-10 mx-auto my-auto grid w-full max-w-7xl items-end gap-8 px-5 py-10 sm:px-8 lg:grid-cols-12">
        <div className="pointer-events-auto lg:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A8B2C8]">
            {locale === 'zh-HK' ? '香港 2027 創始先導批次' : 'HONG KONG · 2027 FOUNDING COHORT'}
          </p>

          <h1 className="mt-4 text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.6rem]">
            {locale === 'zh-HK' ? (
              <>
                洞悉身體數據。
                <br />
                <span className="text-[#B8C1D6]">掌控長壽節奏。</span>
              </>
            ) : (
              <>
                Measure deeper.
                <br />
                <span className="text-[#A8B2C8]">Live longer.</span>
              </>
            )}
          </h1>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#B4BECE] sm:text-base">
            {locale === 'zh-HK'
              ? '100+ 血液生物標記、DEXA 及 VO₂ max — 直接對接香港實體化驗、訓練、膳食與桑拿復原據點。'
              : '100+ blood biomarkers, DEXA & VO₂ max — connected directly to real Hong Kong labs, training, diet & sauna.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#reserve"
              className="te-key inline-flex items-center gap-2.5 rounded-md bg-[#F2F4F8] px-6 py-3.5 text-sm font-semibold text-[#0D1016] shadow-[0_14px_36px_-12px_rgba(242,244,248,0.35)] hover:bg-white"
            >
              <span>
                {locale === 'zh-HK' ? '預留 2027 名額 — HK$500' : 'Reserve 2027 Spot — HK$500'}
              </span>
              <ArrowDownRight className="h-4 w-4 text-[#C85C6E]" aria-hidden="true" />
            </a>

            <a
              href="#workbench"
              className="te-key inline-flex items-center rounded-md border border-white/18 bg-white/[0.04] px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#DCE3F0] backdrop-blur-md hover:border-white/40 hover:text-white"
            >
              {locale === 'zh-HK' ? '探索系統' : 'EXPLORE PROTOCOL'}
            </a>
          </div>

          <p className="mt-3.5 font-mono text-[10px] tracking-wide text-[#7E89A0]">
            {locale === 'zh-HK'
              ? 'HK$500 100% 可退還訂金 · 7 個工作天退款 · 絕不自動扣款'
              : '100% refundable HK$500 deposit · 7-day refund · No auto-charge'}
          </p>
        </div>

        {/* Right Floating Minimalist Live Telemetry Strip */}
        <div className="lg:col-span-6 lg:flex lg:justify-end">
          <div className="grid w-full max-w-md grid-cols-3 divide-x divide-white/10 border border-white/12 bg-[#0D1016]/70 backdrop-blur-xl">
            {readouts.map((r) => (
              <div key={r.code} className="px-3.5 py-3">
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-[#7D889F]">
                  <span>{r.code}</span>
                  <span className="text-[#E08998]">{r.tag}</span>
                </div>
                <div className="mt-1.5 flex items-baseline gap-1 font-mono tabular-nums">
                  <span className="text-xl font-medium text-white sm:text-2xl">{r.value}</span>
                  <span className="text-[9px] text-[#8E99B0]">{r.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Docked Teenage Engineering Field Console Bar */}
      <div className="relative z-10 border-t border-white/12 bg-[#11151E]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-3.5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          {/* 4 Tactile Machined Mode Keycaps */}
          <div
            className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
            role="tablist"
            aria-label={locale === 'zh-HK' ? '3D 互動章節' : '3D protocol chapters'}
          >
            {CHAPTERS.map((c) => {
              const active = chapter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setChapter(c.id)}
                  className={`te-key flex cursor-pointer items-center justify-between gap-3 rounded-sm border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] ${
                    active
                      ? 'border-[#8B8EE0] bg-[#1E2436] text-white'
                      : 'border-white/10 bg-[#0D1016] text-[#8E99B0] hover:border-white/25 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        active ? 'bg-[#C85C6E] shadow-[0_0_6px_#C85C6E]' : 'bg-[#3C4558]'
                      }`}
                    />
                    <span>{c.keyLabel[locale]}</span>
                  </span>
                  <span className="text-[9px] text-[#646F87]">{c.index}</span>
                </button>
              );
            })}
          </div>

          {/* Machined 12-Month Fader + Play Demo */}
          <div className="flex flex-1 items-center gap-3 lg:max-w-md">
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="te-key inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-sm border border-white/15 bg-[#0D1016] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#DCE3F0] hover:border-[#8B8EE0]"
            >
              {autoPlay ? (
                <Pause className="h-3 w-3 text-[#C85C6E]" aria-hidden="true" />
              ) : (
                <Play className="h-3 w-3 text-[#989CE8]" aria-hidden="true" />
              )}
              <span>{autoPlay ? 'STOP' : 'PLAY'}</span>
            </button>

            <span className="font-mono text-[10px] text-[#7E89A0]">M0</span>
            <input
              type="range"
              min={0}
              max={12}
              step={0.5}
              value={month}
              aria-label={locale === 'zh-HK' ? '12 個月方案演變模擬' : '12-month protocol simulation'}
              onChange={(e) => {
                setAutoPlay(false);
                setMonth(Number(e.target.value));
              }}
              className="te-fader w-full cursor-pointer"
            />
            <span className="font-mono text-[10px] text-[#7E89A0]">M12</span>

            <span className="shrink-0 rounded-sm border border-white/12 bg-[#0D1016] px-2 py-1 font-mono text-[10px] tabular-nums text-[#E5E9F2]">
              2027·M{String(Math.round(month)).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
