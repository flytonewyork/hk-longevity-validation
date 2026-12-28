'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Pause, Play, RotateCcw } from 'lucide-react';
import type { Locale, TierId } from '@/lib/types';

export type ProtocolSceneMode = 'blood' | 'dexa' | 'network' | 'timeline';

export interface LongevityProtocol3DProps {
  locale: Locale;
  selectedTier: TierId;
}

const NODE_COUNT = 132;

interface ModeSpec {
  id: ProtocolSceneMode;
  code: string;
  label: Record<Locale, string>;
  tag: Record<Locale, string>;
  metrics: (progress: number) => Array<{
    code: string;
    label: Record<Locale, string>;
    value: string;
    unit: string;
    delta: string;
  }>;
  callout: Record<Locale, string>;
}

function lerpNum(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

const MODES: ModeSpec[] = [
  {
    id: 'blood',
    code: '01',
    label: { en: 'BLOOD 100+', 'zh-HK': '血液 100+' },
    tag: { en: 'BIOMARKER LATTICE', 'zh-HK': '生物標記矩陣' },
    metrics: (p) => [
      {
        code: 'APOB',
        label: { en: 'ApoB', 'zh-HK': 'ApoB 載脂蛋白' },
        value: Math.round(lerpNum(98, 66, p)).toString(),
        unit: 'mg/dL',
        delta: p > 0.1 ? `−${Math.round(lerpNum(0, 32, p))}` : 'BASE',
      },
      {
        code: 'INS',
        label: { en: 'Fasting Insulin', 'zh-HK': '空腹胰島素' },
        value: lerpNum(7.8, 3.9, p).toFixed(1),
        unit: 'µIU/mL',
        delta: p > 0.1 ? `−${Math.round(lerpNum(0, 50, p))}%` : 'BASE',
      },
      {
        code: 'CRP',
        label: { en: 'hs-CRP', 'zh-HK': '超敏 C 反應蛋白' },
        value: lerpNum(1.4, 0.35, p).toFixed(2),
        unit: 'mg/L',
        delta: p > 0.1 ? 'CALM' : 'BASE',
      },
    ],
    callout: {
      en: '104 blood markers mapped across 4 annual draws',
      'zh-HK': '全年追蹤 104 項血液與代謝標記趨勢',
    },
  },
  {
    id: 'dexa',
    code: '02',
    label: { en: 'DEXA + VO₂', 'zh-HK': 'DEXA + VO₂' },
    tag: { en: 'PHYSIOLOGY SHELL', 'zh-HK': '生理效能掃描' },
    metrics: (p) => [
      {
        code: 'VO2',
        label: { en: 'VO₂ Max', 'zh-HK': '最大攝氧量' },
        value: lerpNum(41.2, 51.8, p).toFixed(1),
        unit: 'mL/kg',
        delta: p > 0.1 ? `+${lerpNum(0, 10.6, p).toFixed(1)}` : 'BASE',
      },
      {
        code: 'VAT',
        label: { en: 'Visceral Fat', 'zh-HK': '內臟脂肪量' },
        value: Math.round(lerpNum(680, 410, p)).toString(),
        unit: 'g',
        delta: p > 0.1 ? `−${Math.round(lerpNum(0, 40, p))}%` : 'BASE',
      },
      {
        code: 'BMD',
        label: { en: 'Bone T-Score', 'zh-HK': '骨密度 T 值' },
        value: `+${lerpNum(0.3, 0.9, p).toFixed(1)}`,
        unit: 'SD',
        delta: p > 0.1 ? 'STRONG' : 'BASE',
      },
    ],
    callout: {
      en: 'Body composition, lean mass & aerobic ceiling',
      'zh-HK': '量化肌肉量、內臟脂肪與心肺適能上限',
    },
  },
  {
    id: 'network',
    code: '03',
    label: { en: 'HK ENDPOINTS', 'zh-HK': '香港實體據點' },
    tag: { en: 'PHYSICAL NETWORK', 'zh-HK': '實體服務網絡' },
    metrics: (p) => [
      {
        code: 'LAB',
        label: { en: 'Labs & Imaging', 'zh-HK': '化驗與影像' },
        value: '28',
        unit: 'HK/SZ',
        delta: 'CENTRAL',
      },
      {
        code: 'FIT',
        label: { en: 'Training & Physio', 'zh-HK': '訓練與物理' },
        value: '46',
        unit: 'SITES',
        delta: p > 0.5 ? 'ACTIVE' : 'MAPPED',
      },
      {
        code: 'REC',
        label: { en: 'Sauna & Diet', 'zh-HK': '桑拿與營養' },
        value: '39',
        unit: 'SITES',
        delta: '113 TOTAL',
      },
    ],
    callout: {
      en: 'Direct routing to HK pathology, training, diet & sauna',
      'zh-HK': '直連香港化驗所、訓練中心、營養師及桑拿復原',
    },
  },
  {
    id: 'timeline',
    code: '04',
    label: { en: '12-MO SIM', 'zh-HK': '12 個月模擬' },
    tag: { en: 'LONGEVITY ARC', 'zh-HK': '縱向優化曲線' },
    metrics: (p) => [
      {
        code: 'PACE',
        label: { en: 'Bio Age Pace', 'zh-HK': '生物年齡節奏' },
        value: `${lerpNum(0.98, 0.81, p).toFixed(2)}×`,
        unit: 'YR/YR',
        delta: p > 0.1 ? `−${lerpNum(0, 3.8, p).toFixed(1)}Y` : 'M0',
      },
      {
        code: 'HRV',
        label: { en: 'Nightly HRV', 'zh-HK': '夜間心率變異' },
        value: Math.round(lerpNum(48, 74, p)).toString(),
        unit: 'ms',
        delta: p > 0.1 ? `+${Math.round(lerpNum(0, 54, p))}%` : 'M0',
      },
      {
        code: 'SYNC',
        label: { en: 'Protocol Score', 'zh-HK': '方案同步度' },
        value: Math.round(lerpNum(62, 94, p)).toString(),
        unit: '/100',
        delta: `M${Math.round(p * 12)}`,
      },
    ],
    callout: {
      en: 'Scrub M0 → M12 to preview compounding baseline shifts',
      'zh-HK': '拖動時間軸預覽第 0 至 12 個月基準演變',
    },
  },
];

function computeTargetPositions(
  mode: ProtocolSceneMode,
  progress: number,
  count: number
): Float32Array {
  const out = new Float32Array(count * 3);
  const harmony = 0.25 + progress * 0.75; // higher progress = cleaner, tighter geometry

  for (let i = 0; i < count; i++) {
    const u = i / count;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    // Deterministic subtle dispersion that calms down as progress -> 1
    const jitter = (1 - harmony) * 0.28;
    const jx = Math.sin(i * 12.9898) * jitter;
    const jy = Math.cos(i * 78.233) * jitter;
    const jz = Math.sin(i * 45.164) * jitter;

    let x = 0;
    let y = 0;
    let z = 0;

    if (mode === 'blood') {
      // Structured biomarker double-helix + concentric spectrometer shell
      if (i < 76) {
        const t = (i / 76) * Math.PI * 4 - Math.PI * 2;
        const strand = i % 2 === 0 ? 1 : -1;
        const radius = 0.95 + (1 - harmony) * 0.18;
        x = Math.cos(t) * radius * strand;
        y = (i / 76 - 0.5) * 3.1;
        z = Math.sin(t) * radius * strand;
      } else {
        const r = 1.65 + ((i % 3) * 0.16);
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.cos(phi) * 0.88;
        z = r * Math.sin(phi) * Math.sin(theta);
      }
    } else if (mode === 'dexa') {
      // Sculpted anatomical ribcage/torso profile + VO2 aerobic cadence ring
      if (i < 96) {
        const h = (i / 96) * 2 - 1; // -1..1
        const angle = (i % 12) * ((Math.PI * 2) / 12) + h * 0.3;
        // Ribcage / torso contour envelope
        const torsoWidth = 0.62 + 0.42 * Math.sin((h + 1) * Math.PI * 0.55) * (1 - Math.abs(h) * 0.25);
        const torsoDepth = torsoWidth * 0.68;
        x = Math.cos(angle) * torsoWidth * (0.94 + progress * 0.08);
        y = h * 1.68;
        z = Math.sin(angle) * torsoDepth;
      } else {
        // Outer VO2 aerobic cadence ring
        const a = ((i - 96) / (count - 96)) * Math.PI * 2;
        const r = 1.72 + Math.sin(a * 6) * (0.06 + progress * 0.08);
        x = Math.cos(a) * r;
        y = Math.sin(a * 3) * 0.22;
        z = Math.sin(a) * r;
      }
    } else if (mode === 'network') {
      // 3D Isometric Hong Kong Harbor & Endpoint Beacons grid
      const cols = 12;
      const row = Math.floor(i / cols);
      const col = i % cols;
      const gx = (col / (cols - 1) - 0.5) * 3.5;
      const gz = (row / (Math.ceil(count / cols) - 1) - 0.5) * 2.8;
      // 5 HK/SZ physical endpoint hubs with vertical signal columns
      const hubs = [
        [-1.0, -0.35], // Central Pathology
        [-0.25, 0.45], // Admiralty DEXA/VO2
        [0.55, -0.2], // Causeway Bay Training
        [1.1, 0.5], // Wellness & Sauna
        [0.05, -0.95], // SZ Cross-border Imaging
      ];
      let lift = Math.sin(gx * 1.4) * Math.cos(gz * 1.4) * 0.14 - 0.45;
      for (const [hx, hz] of hubs) {
        const d = Math.hypot(gx - hx, gz - hz);
        if (d < 0.52) {
          lift += (0.52 - d) * (1.85 + progress * 0.75);
        }
      }
      x = gx;
      y = lift;
      z = gz;
    } else {
      // 12-Month ascending harmonic longevity wave ribbon
      const t = u * Math.PI * 3.2;
      const band = (i % 4) - 1.5;
      const r = 0.75 + u * 1.15;
      x = (u - 0.5) * 3.4;
      y = Math.sin(t) * (0.55 - progress * 0.2) + (u - 0.35) * (0.65 + progress * 0.55) + band * 0.16;
      z = Math.cos(t) * r * 0.55 + band * 0.14;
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
  const [mode, setMode] = useState<ProtocolSceneMode>('blood');
  const [month, setMonth] = useState<number>(8);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<ProtocolSceneMode>(mode);
  const progressRef = useRef<number>(month / 12);
  const targetRotRef = useRef({ x: 0.22, y: 0.45 });
  const dragStateRef = useRef({ active: false, lastX: 0, lastY: 0 });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    progressRef.current = month / 12;
  }, [month]);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setMonth((prev) => (prev >= 12 ? 0 : Number((prev + 0.25).toFixed(2))));
    }, 110);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container || typeof window === 'undefined') {
      return;
    }

    // Detect WebGL safely (graceful fallback in jsdom / headless tests)
    let renderer: THREE.WebGLRenderer | null = null;
    if (/jsdom/i.test(window.navigator.userAgent)) {
      setWebglReady(false);
      return;
    }
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') ||
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl');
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

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 5.4);

    // Subtle studio lighting — silver-slate key + indigo fill + muted rose rim
    const ambient = new THREE.AmbientLight(0xdbe3f0, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xeef2f9, 1.4);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const indigoLight = new THREE.PointLight(0x6e63b5, 2.2, 12);
    indigoLight.position.set(-3.5, 2.2, 2.5);
    scene.add(indigoLight);

    const roseLight = new THREE.PointLight(0xc96678, 1.8, 12);
    roseLight.position.set(3.4, -2.0, 2.2);
    scene.add(roseLight);

    // Master precision instrument group
    const rig = new THREE.Group();
    scene.add(rig);

    // 1. Translucent geodesic biometric core
    const coreGeo = new THREE.IcosahedronGeometry(0.68, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x262c3d,
      metalness: 0.45,
      roughness: 0.3,
      transparent: true,
      opacity: 0.52,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rig.add(coreMesh);

    const wireGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(0.73, 1));
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x9aa8c2,
      transparent: true,
      opacity: 0.32,
    });
    const coreWire = new THREE.LineSegments(wireGeo, wireMat);
    rig.add(coreWire);

    // 2. Three machined precision gimbal rings (Teenage Engineering hardware motif)
    const ringMatA = new THREE.MeshStandardMaterial({
      color: 0xbac4d6,
      metalness: 0.78,
      roughness: 0.26,
      transparent: true,
      opacity: 0.65,
    });
    const ringMatB = new THREE.MeshStandardMaterial({
      color: 0x7672bd,
      metalness: 0.65,
      roughness: 0.28,
      transparent: true,
      opacity: 0.72,
    });
    const ringMatC = new THREE.MeshStandardMaterial({
      color: 0xc9687b,
      metalness: 0.55,
      roughness: 0.32,
      transparent: true,
      opacity: 0.78,
    });

    const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.012, 16, 120), ringMatA);
    ringOuter.rotation.x = Math.PI * 0.42;
    rig.add(ringOuter);

    const ringMid = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.014, 16, 96), ringMatB);
    ringMid.rotation.set(Math.PI * 0.25, Math.PI * 0.18, 0);
    rig.add(ringMid);

    const ringInner = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.01, 14, 84), ringMatC);
    ringInner.rotation.set(-Math.PI * 0.32, Math.PI * 0.4, 0);
    rig.add(ringInner);

    // 3. Instanced 3D Biomarker Nodes (132 tactile matte spheres)
    const nodeGeo = new THREE.SphereGeometry(0.048, 14, 14);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.35,
      roughness: 0.25,
    });
    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, NODE_COUNT);

    const currentPositions = computeTargetPositions(modeRef.current, progressRef.current, NODE_COUNT);
    let targetPositions: Float32Array = new Float32Array(currentPositions);
    let lastMode = modeRef.current;
    let lastProgress = progressRef.current;

    const paletteSilver = new THREE.Color('#DCE3EF');
    const paletteIndigo = new THREE.Color('#7C76C9');
    const paletteRose = new THREE.Color('#D16D7E');
    const tempColor = new THREE.Color();
    const dummy = new THREE.Object3D();

    for (let i = 0; i < NODE_COUNT; i++) {
      if (i % 7 === 0) {
        tempColor.copy(paletteRose);
      } else if (i % 3 === 0) {
        tempColor.copy(paletteIndigo);
      } else {
        tempColor.copy(paletteSilver);
      }
      nodesMesh.setColorAt(i, tempColor);
    }
    if (nodesMesh.instanceColor) {
      nodesMesh.instanceColor.needsUpdate = true;
    }
    rig.add(nodesMesh);

    // 4. Precision filament connectors linking neighboring biomarker nodes
    const linkPairs: Array<[number, number]> = [];
    for (let i = 0; i < NODE_COUNT - 1; i++) {
      if (i % 2 === 0) {
        linkPairs.push([i, i + 1]);
      }
      if (i + 5 < NODE_COUNT && i % 4 === 0) {
        linkPairs.push([i, i + 5]);
      }
    }
    const linePositions = new Float32Array(linkPairs.length * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x8f9cb5,
      transparent: true,
      opacity: 0.22,
    });
    const linksMesh = new THREE.LineSegments(lineGeo, lineMat);
    rig.add(linksMesh);

    // Subtle ground coordinate hairline ring
    const baseGrid = new THREE.PolarGridHelper(2.45, 12, 4, 64, 0x3b4358, 0x262d3d);
    baseGrid.position.y = -1.78;
    const gridMaterials = Array.isArray(baseGrid.material)
      ? baseGrid.material
      : [baseGrid.material];
    for (const m of gridMaterials) {
      m.transparent = true;
      m.opacity = 0.28;
    }
    scene.add(baseGrid);

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const prog = progressRef.current;

      if (modeRef.current !== lastMode || Math.abs(prog - lastProgress) > 0.001) {
        targetPositions = computeTargetPositions(modeRef.current, prog, NODE_COUNT);
        lastMode = modeRef.current;
        lastProgress = prog;
      }

      // Smooth damped morphing of all 132 nodes
      const lerpFactor = reducedMotion ? 0.25 : 0.085;
      for (let i = 0; i < NODE_COUNT; i++) {
        const idx = i * 3;
        currentPositions[idx] += (targetPositions[idx] - currentPositions[idx]) * lerpFactor;
        currentPositions[idx + 1] +=
          (targetPositions[idx + 1] - currentPositions[idx + 1]) * lerpFactor;
        currentPositions[idx + 2] +=
          (targetPositions[idx + 2] - currentPositions[idx + 2]) * lerpFactor;

        const breath = reducedMotion ? 0 : Math.sin(elapsed * 1.15 + i * 0.22) * 0.028;
        dummy.position.set(
          currentPositions[idx],
          currentPositions[idx + 1] + breath,
          currentPositions[idx + 2]
        );
        const scale = (i % 7 === 0 ? 1.35 : 0.85) * (0.9 + prog * 0.16);
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        nodesMesh.setMatrixAt(i, dummy.matrix);
      }
      nodesMesh.instanceMatrix.needsUpdate = true;

      // Update filament lines
      const posAttr = lineGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let p = 0; p < linkPairs.length; p++) {
        const [a, b] = linkPairs[p];
        const aIdx = a * 3;
        const bIdx = b * 3;
        const o = p * 6;
        posAttr.array[o] = currentPositions[aIdx];
        posAttr.array[o + 1] = currentPositions[aIdx + 1];
        posAttr.array[o + 2] = currentPositions[aIdx + 2];
        posAttr.array[o + 3] = currentPositions[bIdx];
        posAttr.array[o + 4] = currentPositions[bIdx + 1];
        posAttr.array[o + 5] = currentPositions[bIdx + 2];
      }
      posAttr.needsUpdate = true;

      // Calm gimbal + breathing core motion
      const coreScale = 0.88 + prog * 0.16 + (reducedMotion ? 0 : Math.sin(elapsed * 1.4) * 0.025);
      coreMesh.scale.setScalar(modeRef.current === 'network' ? 0.38 : coreScale);
      coreWire.scale.setScalar(modeRef.current === 'network' ? 0.42 : coreScale * 1.08);
      coreWire.rotation.y = elapsed * 0.14;

      ringOuter.rotation.z = elapsed * 0.09;
      ringMid.rotation.y = -elapsed * 0.14;
      ringInner.rotation.x = -Math.PI * 0.32 + Math.sin(elapsed * 0.3) * 0.18;

      // Smooth damped camera/rig orbit + gentle auto-drift
      if (!dragStateRef.current.active && !reducedMotion) {
        targetRotRef.current.y += 0.0022;
      }
      rig.rotation.y += (targetRotRef.current.y - rig.rotation.y) * 0.07;
      rig.rotation.x += (targetRotRef.current.x - rig.rotation.x) * 0.07;

      // Shift subtle accent hue as 12-month simulation progresses
      roseLight.intensity = 2.1 - prog * 0.7;
      indigoLight.intensity = 1.7 + prog * 1.1;

      renderer?.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      ringOuter.geometry.dispose();
      ringMid.geometry.dispose();
      ringInner.geometry.dispose();
      ringMatA.dispose();
      ringMatB.dispose();
      ringMatC.dispose();
      renderer?.dispose();
    };
  }, []);

  const activeSpec = useMemo(
    () => MODES.find((m) => m.id === mode) ?? MODES[0],
    [mode]
  );
  const progress = month / 12;
  const metrics = useMemo(() => activeSpec.metrics(progress), [activeSpec, progress]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStateRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.lastX;
    const dy = e.clientY - dragStateRef.current.lastY;
    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastY = e.clientY;
    targetRotRef.current.y += dx * 0.008;
    targetRotRef.current.x = Math.max(-0.65, Math.min(0.75, targetRotRef.current.x + dy * 0.006));
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const tierCode =
    selectedTier === 'essential' ? 'T01' : selectedTier === 'executive' ? 'T03' : 'T02';

  return (
    <div
      data-testid="longevity-3d-deck"
      className="relative overflow-hidden rounded-[22px] border border-[#2A3142] bg-[#10131A] text-[#E6EBF3] shadow-[0_32px_90px_-34px_rgba(14,17,23,0.75)]"
    >
      {/* Top Precision Hardware Bezel */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#141822] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9AA6BC]">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2 w-2 rounded-full bg-[#D16D7E] shadow-[0_0_8px_#D16D7E]" />
          <span className="text-[#E9EEF7]">VELA-01 // {activeSpec.tag[locale]}</span>
        </div>
        <div className="flex items-center gap-3">
          <span>{tierCode}</span>
          <span className="text-[#788399]">|</span>
          <span className="text-[#B8C4DA]">
            {locale === 'zh-HK' ? '拖曳旋轉 3D' : 'DRAG TO ORBIT'}
          </span>
          <button
            type="button"
            onClick={() => {
              targetRotRef.current = { x: 0.22, y: 0.45 };
              setMonth(8);
              setAutoPlay(false);
            }}
            aria-label={locale === 'zh-HK' ? '重設視角' : 'Reset 3D view'}
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-white/12 bg-white/[0.04] px-1.5 py-0.5 text-[9px] text-[#C8D1E2] transition-colors hover:border-white/30 hover:text-white"
          >
            <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
            <span>RST</span>
          </button>
        </div>
      </div>

      {/* Main 3D WebGL Viewport */}
      <div className="relative">
        <div
          ref={canvasWrapRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={`relative h-[360px] w-full select-none sm:h-[430px] lg:h-[470px] ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{
            background:
              'radial-gradient(65% 60% at 50% 45%, rgba(92, 90, 158, 0.22) 0%, rgba(16, 19, 26, 0.96) 76%)',
          }}
        >
          {!webglReady ? (
            /* Clean architectural fallback for non-WebGL / test environments */
            <div className="flex h-full w-full items-center justify-center p-8">
              <div
                aria-label="3D longevity protocol schematic"
                className="relative flex h-52 w-52 items-center justify-center rounded-full border border-dashed border-[#7C76C9]/45"
              >
                <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#D16D7E]/50">
                  <div className="h-14 w-14 rounded-full border border-[#B7C3D9]/60 bg-[#5A589C]/35" />
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Floating Minimalist Telemetry HUD (Bottom-left of canvas) */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-col gap-2 sm:inset-x-4 sm:bottom-4">
          <div className="grid grid-cols-3 gap-2">
            {metrics.map((m) => (
              <div
                key={m.code}
                className="rounded-xl border border-white/12 bg-[#10131A]/80 px-3 py-2 backdrop-blur-md"
              >
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-[#8C98B0]">
                  <span>{m.code}</span>
                  <span className="text-[#E396A4]">{m.delta}</span>
                </div>
                <div className="mt-1 flex items-baseline gap-1 font-mono tabular-nums">
                  <span className="text-base font-semibold text-white sm:text-lg">{m.value}</span>
                  <span className="text-[10px] text-[#98A4BC]">{m.unit}</span>
                </div>
                <p className="truncate text-[10px] text-[#AEB8CC]">{m.label[locale]}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Subtle Corner Caption */}
        <div className="pointer-events-none absolute left-4 top-3 hidden rounded-md border border-white/10 bg-[#10131A]/75 px-2.5 py-1 font-mono text-[10px] text-[#C6D0E3] backdrop-blur-md sm:block">
          {activeSpec.callout[locale]}
        </div>
      </div>

      {/* Bottom Teenage Engineering Tactile Control Deck */}
      <div className="border-t border-white/10 bg-[#151923] p-3.5 sm:p-4">
        {/* 4 Tactile Hardware Mode Keys */}
        <div
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
          role="tablist"
          aria-label={locale === 'zh-HK' ? '3D 模式切換' : '3D protocol views'}
        >
          {MODES.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(m.id)}
                className={`group flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 text-left font-mono text-[11px] font-medium tracking-wide transition-all duration-200 ${
                  active
                    ? 'border-[#8A85D6] bg-[#212638] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                    : 'border-white/10 bg-[#10131A] text-[#9CA7BD] hover:border-white/25 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                      active ? 'bg-[#D16D7E] shadow-[0_0_6px_#D16D7E]' : 'bg-[#485269]'
                    }`}
                  />
                  <span className="truncate">{m.label[locale]}</span>
                </span>
                <span className="ml-1 text-[9px] text-[#6B768F]">{m.code}</span>
              </button>
            );
          })}
        </div>

        {/* Tactile 12-Month Protocol Simulation Scrubber */}
        <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-[#0E1118] px-3.5 py-2.5">
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/14 bg-[#191E2B] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#DCE3F0] transition-colors hover:border-[#8A85D6] hover:text-white"
          >
            {autoPlay ? (
              <Pause className="h-3 w-3 text-[#D16D7E]" aria-hidden="true" />
            ) : (
              <Play className="h-3 w-3 text-[#9B95E8]" aria-hidden="true" />
            )}
            <span>{autoPlay ? 'PAUSE' : 'DEMO'}</span>
          </button>

          <div className="flex min-w-[180px] flex-1 items-center gap-3">
            <span className="font-mono text-[10px] text-[#8E9BB2]">M0</span>
            <input
              type="range"
              min={0}
              max={12}
              step={0.5}
              value={month}
              aria-label={locale === 'zh-HK' ? '12 個月方案進度模擬' : '12-month protocol simulation'}
              onChange={(e) => {
                setAutoPlay(false);
                setMonth(Number(e.target.value));
              }}
              className="vela-scrubber h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#242B3C]"
            />
            <span className="font-mono text-[10px] text-[#8E9BB2]">M12</span>
          </div>

          <span className="rounded-md border border-[#7C76C9]/35 bg-[#5A589C]/20 px-2 py-1 font-mono text-[10px] tabular-nums text-[#E2DEF9]">
            {locale === 'zh-HK'
              ? `2027 · 第 ${Math.round(month)} 個月`
              : `2027 · MONTH ${String(Math.round(month)).padStart(2, '0')}`}
          </span>
        </div>
      </div>
    </div>
  );
}
