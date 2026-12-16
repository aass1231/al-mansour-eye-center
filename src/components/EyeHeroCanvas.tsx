import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CLINIC_IMAGES, CLINIC_PHONES, PageRoute } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface EyeHeroCanvasProps {
  onNavigate: (route: PageRoute) => void;
  onScrollToGallery: () => void;
  onBackdropOpacityChange: (opacity: number) => void;
}

interface AnatomicalLabel {
  id: string;
  ar: string;
  en: string;
  pos: THREE.Vector3;
  minP: number;
  maxP: number;
}

const ANATOMICAL_STRUCTURES: AnatomicalLabel[] = [
  { id: 'cornea', ar: 'القرنية', en: 'Cornea', pos: new THREE.Vector3(0, 0.35, 1.38), minP: 0.05, maxP: 0.72 },
  { id: 'iris', ar: 'القزحية', en: 'Iris', pos: new THREE.Vector3(0.48, 0.22, 1.05), minP: 0.15, maxP: 0.75 },
  { id: 'pupil', ar: 'البؤبؤ', en: 'Pupil', pos: new THREE.Vector3(0, 0, 1.08), minP: 0.2, maxP: 0.68 },
  { id: 'lens', ar: 'العدسة', en: 'Lens', pos: new THREE.Vector3(-0.35, -0.18, 0.68), minP: 0.42, maxP: 0.85 },
  { id: 'vitreous', ar: 'الجسم الزجاجي', en: 'Vitreous Body', pos: new THREE.Vector3(0.35, -0.3, -0.1), minP: 0.48, maxP: 0.88 },
  { id: 'retina', ar: 'الشبكية', en: 'Retina', pos: new THREE.Vector3(-0.45, 0.35, -0.92), minP: 0.5, maxP: 0.9 },
  { id: 'choroid', ar: 'المشيمية', en: 'Choroid', pos: new THREE.Vector3(0.55, 0.45, -0.85), minP: 0.52, maxP: 0.9 },
  { id: 'optic-nerve', ar: 'العصب البصري', en: 'Optic Nerve', pos: new THREE.Vector3(0, -0.1, -1.35), minP: 0.55, maxP: 0.92 },
];

const HOME_COPY = {
  ar: {
    heroBadge: 'المنصور · حي المتنبي · بغداد',
    heroTitle: 'ما وراء العين — رعاية تخصصية متكاملة لطب وجراحة العيون',
    heroDesc:
      'نجمع في مركز المنصور التخصصي بين الفحوصات التشخيصية الدقيقة، جراحة المياه البيضاء، وتقنيات تصحيح البصر (SMILE Pro، VISX، عدسات ICL) وجراحة الشبكية والجفون.',
    ctaExploreGallery: 'استكشف التخصصات ثلاثية الأبعاد',
    phase1Label: 'نظرة خارجية — تشريح العين الكامل',
    phase2Label: 'الاقتراب من القزحية والدخول عبر البؤبؤ',
    phase3Label: 'استكشاف التشريح الداخلي للعين',
    phase4Label: 'الخروج والانتقال إلى التخصصات الطبية',
    scrollHint: 'مرّر للأسفل للدخول عبر البؤبؤ',
    fallbackTitle: 'استعراض التشريح البصري للعين',
    fallbackDesc:
      'عرض مبسط متاح للأجهزة التي تفضل تقليل الحركة أو لا تدعم WebGL. جميع التخصصات والمعلومات الطبية متاحة بالكامل أدناه.',
  },
  en: {
    heroBadge: 'Al Mansour · Al-Mutanabbi District · Baghdad',
    heroTitle: 'Beyond the Eye — Specialized Ophthalmology & Eye Surgery',
    heroDesc:
      'At Al Mansour Specialized Eye Center, we provide comprehensive eye examinations, cataract surgery, vision correction (SMILE Pro, VISX, ICL lenses), retina, eyelid, and dry eye care.',
    ctaExploreGallery: 'Explore 3D Medical Gallery',
    phase1Label: 'Exterior View — Complete Human Eye',
    phase2Label: 'Approaching Iris & Entering the Pupil',
    phase3Label: 'Internal Anatomical Exploration',
    phase4Label: 'Exit Transition to Medical Services',
    scrollHint: 'Scroll to enter through the pupil',
    fallbackTitle: 'Ocular Anatomy Overview',
    fallbackDesc:
      'Simplified view active for reduced-motion preferences or non-WebGL devices. All clinical services remain fully accessible below.',
  },
} as const;

function createIrisTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const cx = 256;
  const cy = 256;

  ctx.fillStyle = '#10091F';
  ctx.fillRect(0, 0, 512, 512);

  const grad = ctx.createRadialGradient(cx, cy, 45, cx, cy, 240);
  grad.addColorStop(0, '#090512');
  grad.addColorStop(0.26, '#8052C8');
  grad.addColorStop(0.45, '#492477');
  grad.addColorStop(0.82, '#21113D');
  grad.addColorStop(1, '#10091F');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 245, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 360; i++) {
    const ang = (i * Math.PI) / 180;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(182, 154, 232, 0.34)' : 'rgba(128, 82, 200, 0.22)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * 68, cy + Math.sin(ang) * 68);
    ctx.lineTo(cx + Math.cos(ang + 0.04) * 235, cy + Math.sin(ang + 0.04) * 235);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createScleraTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#eef1f6';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(180, 55, 65, 0.18)';
  ctx.lineWidth = 1;

  for (let i = 0; i < 42; i++) {
    ctx.beginPath();
    let x = (i * 37) % 512;
    let y = (i * 71) % 512;
    ctx.moveTo(x, y);
    for (let s = 0; s < 5; s++) {
      x += Math.sin(i + s) * 24;
      y += Math.cos(i * s) * 24;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

interface CameraFraming {
  fov: number;
  startX: number;
  startY: number;
  startZ: number;
  exitZ: number;
}

function computeCameraFraming(width: number, height: number, lang: 'ar' | 'en'): CameraFraming {
  const aspect = width / Math.max(height, 1);
  const isDesktop = width >= 1024;
  const isPortrait = aspect < 1;
  const isShortLandscape = !isDesktop && height < 480;

  let fov = 40;
  if (aspect < 0.68) fov = 56;
  else if (aspect < 0.9) fov = 50;
  else if (isPortrait) fov = 46;
  else if (isShortLandscape) fov = 44;

  let startX = 0;
  let startY = 0.1;
  let startZ = 4.8;

  if (isDesktop) {
    // Mirror eye horizontally so the eye sits opposite the text column in both Arabic (RTL) and English (LTR)
    const sign = lang === 'ar' ? 1 : -1;
    startX = sign * (width >= 1600 ? 1.45 : 1.3);
    startY = 0.12;
    startZ = width >= 1600 ? 4.9 : 4.75;
  } else if (isPortrait) {
    // Center eye in upper-middle viewport above bottom-docked editorial card
    startX = 0;
    startY = -0.34;
    startZ = aspect < 0.65 ? 5.65 : 5.15;
  } else {
    // Landscape phone or tablet (<1024px)
    startX = lang === 'ar' ? 0.55 : -0.55;
    startY = -0.08;
    startZ = isShortLandscape ? 5.2 : 4.8;
  }

  const exitZ = isPortrait ? 5.0 : 4.4;
  return { fov, startX, startY, startZ, exitZ };
}

export function EyeHeroCanvas({
  onNavigate,
  onScrollToGallery,
  onBackdropOpacityChange,
}: EyeHeroCanvasProps) {
  const { lang, common } = useLanguage();
  const copy = HOME_COPY[lang];
  const langRef = useRef<'ar' | 'en'>(lang);
  langRef.current = lang;

  const trackRef = useRef<HTMLElement | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const trackBgRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const labelsLayerRef = useRef<HTMLDivElement | null>(null);
  const syncFramingRef = useRef<(() => void) | null>(null);

  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(1);

  const onBackdropChangeRef = useRef(onBackdropOpacityChange);
  onBackdropChangeRef.current = onBackdropOpacityChange;

  useEffect(() => {
    const labelLayer = labelsLayerRef.current;
    if (labelLayer) {
      Array.from(labelLayer.children).forEach((child, idx) => {
        const st = ANATOMICAL_STRUCTURES[idx];
        if (st) {
          child.textContent = lang === 'ar' ? st.ar : st.en;
        }
      });
    }
    syncFramingRef.current?.();
  }, [lang]);

  useEffect(() => {
    const container = canvasContainerRef.current;
    const track = trackRef.current;
    const labelsLayer = labelsLayerRef.current;
    if (!container || !track || !labelsLayer) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setWebglUnavailable(true);
      onBackdropChangeRef.current(1);
      return;
    }

    const isSoftwareGl = detectSoftwareGl();
    const isNarrowViewport = window.innerWidth < 768;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: isNarrowViewport ? 'default' : 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      onBackdropChangeRef.current(1);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    const maxDpr = isSoftwareGl ? 1 : isNarrowViewport ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    let framing = computeCameraFraming(
      container.clientWidth,
      Math.max(container.clientHeight, 1),
      langRef.current
    );

    const camera = new THREE.PerspectiveCamera(
      framing.fov,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(framing.startX, framing.startY, framing.startZ);

    // Three-point + warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight(0xaec8ff, 0x2a144a, 0.75);
    scene.add(hemiLight);
    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.45);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x8052c8, 1.05);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);
    const innerLight = new THREE.PointLight(0xb69ae8, 1.3, 6);
    innerLight.position.set(0, 0, -0.3);
    scene.add(innerLight);

    const eyeGroup = new THREE.Group();
    scene.add(eyeGroup);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const scleraTex = createScleraTexture(maxAniso);
    const irisTex = createIrisTexture(maxAniso);

    const seg = isNarrowViewport ? 32 : 48;
    const innerSeg = isNarrowViewport ? 28 : 40;

    // 1. Sclera Outer Globe (open anterior aperture for pupil entry)
    const scleraGeo = new THREE.SphereGeometry(1.3, seg, seg, 0, Math.PI * 2, 0.36, Math.PI - 0.36);
    scleraGeo.rotateX(Math.PI / 2);
    const scleraMat = new THREE.MeshStandardMaterial({
      map: scleraTex,
      roughness: 0.38,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    eyeGroup.add(new THREE.Mesh(scleraGeo, scleraMat));

    // 2. Choroid Inner Shell
    const choroidGeo = new THREE.SphereGeometry(1.23, innerSeg, innerSeg, 0, Math.PI * 2, 0.42, Math.PI - 0.42);
    choroidGeo.rotateX(Math.PI / 2);
    const choroidMat = new THREE.MeshStandardMaterial({
      color: 0x3b1822,
      roughness: 0.65,
      metalness: 0.05,
      side: THREE.BackSide,
    });
    eyeGroup.add(new THREE.Mesh(choroidGeo, choroidMat));

    // 3. Retina Inner Neural Layer
    const retinaGeo = new THREE.SphereGeometry(1.18, innerSeg, innerSeg, 0, Math.PI * 2, 0.48, Math.PI - 0.48);
    retinaGeo.rotateX(Math.PI / 2);
    const retinaMat = new THREE.MeshStandardMaterial({
      color: 0x9e4234,
      emissive: 0x260b07,
      roughness: 0.72,
      side: THREE.BackSide,
    });
    eyeGroup.add(new THREE.Mesh(retinaGeo, retinaMat));

    // 4. Iris Ring
    const irisGeo = new THREE.RingGeometry(0.19, 0.56, isNarrowViewport ? 48 : 64);
    const irisMat = new THREE.MeshStandardMaterial({
      map: irisTex,
      roughness: 0.45,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
    const irisMesh = new THREE.Mesh(irisGeo, irisMat);
    irisMesh.position.z = 1.07;
    eyeGroup.add(irisMesh);

    // 5. Cornea Dome
    const corneaGeo = new THREE.SphereGeometry(0.62, innerSeg, 28, 0, Math.PI * 2, 0, 1.05);
    corneaGeo.rotateX(Math.PI / 2);
    const corneaMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: isSoftwareGl ? 0.28 : 0.24,
      roughness: 0.05,
      metalness: 0.0,
      clearcoat: 1.0,
      ior: 1.38,
      depthWrite: false,
    });
    const corneaMesh = new THREE.Mesh(corneaGeo, corneaMat);
    corneaMesh.position.z = 0.85;
    corneaMesh.renderOrder = 3;
    eyeGroup.add(corneaMesh);

    // 6. Crystalline Lens
    const lensGeo = new THREE.SphereGeometry(0.34, 28, 22);
    lensGeo.scale(1, 1, 0.48);
    const lensMat = new THREE.MeshPhysicalMaterial({
      color: 0xfef3c7,
      transparent: true,
      opacity: 0.48,
      roughness: 0.12,
      clearcoat: 0.8,
      ior: 1.41,
    });
    const lensMesh = new THREE.Mesh(lensGeo, lensMat);
    lensMesh.position.z = 0.72;
    eyeGroup.add(lensMesh);

    // 7. Optic Nerve Stalk
    const nerveGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.9, 20);
    nerveGeo.rotateX(Math.PI / 2);
    const nerveMat = new THREE.MeshStandardMaterial({
      color: 0xd9c2a3,
      roughness: 0.7,
      metalness: 0.02,
    });
    const nerveMesh = new THREE.Mesh(nerveGeo, nerveMat);
    nerveMesh.position.set(0, -0.08, -1.55);
    eyeGroup.add(nerveMesh);

    // Floating Label DOM Elements (no backdrop-filter over WebGL)
    labelsLayer.innerHTML = '';
    const labelNodes: HTMLDivElement[] = ANATOMICAL_STRUCTURES.map((st) => {
      const el = document.createElement('div');
      el.className =
        'absolute px-2 sm:px-gutter-sm py-0.5 sm:py-1 rounded-full bg-midnight-purple/95 border border-lavender-soft/45 text-dark-on-surface font-label text-[11px] sm:text-label-sm transition-opacity duration-state-change opacity-0 whitespace-nowrap shadow-md';
      el.textContent = langRef.current === 'ar' ? st.ar : st.en;
      labelsLayer.appendChild(el);
      return el;
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let journeyProgress = 0;
    let heroVisible = true;
    const _projVec = new THREE.Vector3();

    const updateJourney = (p: number) => {
      journeyProgress = p;
      const overlay = overlayRef.current;

      if (p < 0.25) {
        const t = p / 0.25;
        camera.position.set(
          THREE.MathUtils.lerp(framing.startX, 0, t),
          THREE.MathUtils.lerp(framing.startY, 0, t),
          THREE.MathUtils.lerp(framing.startZ, 2.3, t)
        );
        camera.lookAt(0, 0, 0);
        if (overlay) {
          const op = Math.max(0, 1 - t * 1.6);
          overlay.style.opacity = String(op);
          overlay.style.pointerEvents = op <= 0.05 ? 'none' : '';
        }
        setPhaseIndex(1);
      } else if (p < 0.55) {
        const t = (p - 0.25) / 0.3;
        camera.position.set(0, 0, THREE.MathUtils.lerp(2.3, 0.2, t));
        camera.lookAt(0, 0, -1.2);
        if (overlay) {
          overlay.style.opacity = '0';
          overlay.style.pointerEvents = 'none';
        }
        setPhaseIndex(2);
      } else if (p < 0.8) {
        const t = (p - 0.55) / 0.25;
        camera.position.set(
          Math.sin(t * Math.PI) * 0.35,
          Math.cos(t * Math.PI) * 0.15,
          THREE.MathUtils.lerp(0.2, -0.35, t)
        );
        camera.lookAt(0, 0, -1.2);
        if (overlay) {
          overlay.style.opacity = '0';
          overlay.style.pointerEvents = 'none';
        }
        setPhaseIndex(3);
      } else {
        const t = (p - 0.8) / 0.2;
        camera.position.set(0, 0, THREE.MathUtils.lerp(-0.35, framing.exitZ, t));
        camera.lookAt(0, 0, 0);
        if (overlay) {
          overlay.style.opacity = '0';
          overlay.style.pointerEvents = 'none';
        }
        setPhaseIndex(4);
      }

      if (p >= 0.82 || !heroVisible) {
        const fade = !heroVisible ? 1 : Math.min(1, (p - 0.82) / 0.18);
        onBackdropChangeRef.current(fade);
        container.style.opacity = String(Math.max(0, 1 - fade));
        if (trackBgRef.current) trackBgRef.current.style.opacity = String(Math.max(0, 1 - fade));
      } else {
        onBackdropChangeRef.current(0);
        container.style.opacity = '1';
        if (trackBgRef.current) trackBgRef.current.style.opacity = '1';
      }
    };

    const proxy = { p: 0 };
    const scrollTween = gsap.to(proxy, {
      p: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: track,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.1,
        invalidateOnRefresh: true,
      },
      onUpdate: () => updateJourney(proxy.p),
    });

    const obs = new IntersectionObserver((entries) => {
      heroVisible = entries[0].isIntersecting;
      if (!heroVisible) {
        onBackdropChangeRef.current(1);
        container.style.opacity = '0';
        if (trackBgRef.current) trackBgRef.current.style.opacity = '0';
      }
    });
    obs.observe(track);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      framing = computeCameraFraming(w, h, langRef.current);
      camera.fov = framing.fov;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const nextNarrow = window.innerWidth < 768;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGl ? 1 : nextNarrow ? 1.5 : 2));
      renderer.setSize(w, h);
      updateJourney(journeyProgress);
    };
    syncFramingRef.current = handleResize;
    window.addEventListener('resize', handleResize);

    const updateLeaderLines = () => {
      const svg = svgRef.current;
      if (!svg || !container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      const compact = w < 640;
      const edgePad = compact ? 10 : 28;
      const minY = compact ? 16 : 36;
      const maxY = Math.max(minY + 40, h - (compact ? 92 : 96));

      interface PlacedLabel {
        idx: number;
        el: HTMLDivElement;
        ax: number;
        ay: number;
        lx: number;
        ly: number;
        lw: number;
        lh: number;
      }

      const activeLabels: PlacedLabel[] = [];

      ANATOMICAL_STRUCTURES.forEach((st, idx) => {
        const el = labelNodes[idx];
        const active =
          journeyProgress >= st.minP &&
          journeyProgress <= st.maxP &&
          !(journeyProgress < 0.14 && w < 1024);
        if (!active) {
          el.style.opacity = '0';
          return;
        }
        _projVec.copy(st.pos).applyMatrix4(eyeGroup.matrixWorld).project(camera);
        if (_projVec.z > 1) {
          el.style.opacity = '0';
          return;
        }
        const ax = (_projVec.x * 0.5 + 0.5) * w;
        const ay = (-_projVec.y * 0.5 + 0.5) * h;
        const lw = Math.max(el.offsetWidth, compact ? 76 : 96);
        const lh = Math.max(el.offsetHeight, 26);

        const spreadX = compact ? 52 : w < 1024 ? 84 : 120;
        const goLeft = idx % 2 === 0;
        const rawLx = goLeft ? ax - spreadX - lw * 0.5 : ax + spreadX - lw * 0.5;
        const rawLy = ay + (idx - 3.5) * (compact ? 18 : 26);

        const lx = Math.min(Math.max(rawLx, edgePad), Math.max(edgePad, w - lw - edgePad));
        const ly = Math.min(Math.max(rawLy, minY), maxY);

        activeLabels.push({ idx, el, ax, ay, lx, ly, lw, lh });
      });

      // Collision-free vertical separation pass
      activeLabels.sort((a, b) => a.ly - b.ly);
      for (let i = 1; i < activeLabels.length; i++) {
        const prev = activeLabels[i - 1];
        const curr = activeLabels[i];
        const horizOverlap = curr.lx < prev.lx + prev.lw + 8 && curr.lx + curr.lw + 8 > prev.lx;
        if (horizOverlap && curr.ly < prev.ly + prev.lh + 6) {
          curr.ly = Math.min(maxY, prev.ly + prev.lh + 6);
        }
      }

      let linesHtml = '';
      activeLabels.forEach((item) => {
        item.el.style.left = `${Math.round(item.lx)}px`;
        item.el.style.top = `${Math.round(item.ly)}px`;
        item.el.style.opacity = '1';
        const anchorToX = item.ax < item.lx ? item.lx : item.ax > item.lx + item.lw ? item.lx + item.lw : item.lx + item.lw / 2;
        const anchorToY = item.ly + item.lh / 2;
        linesHtml += `<line x1="${item.ax.toFixed(1)}" y1="${item.ay.toFixed(1)}" x2="${anchorToX.toFixed(1)}" y2="${anchorToY.toFixed(1)}" stroke="#B69AE8" stroke-width="1" stroke-opacity="0.75" />`;
        linesHtml += `<circle cx="${item.ax.toFixed(1)}" cy="${item.ay.toFixed(1)}" r="3" fill="#B69AE8" />`;
      });

      svg.innerHTML = linesHtml;
    };

    let frameId = 0;
    const startTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    const tick = () => {
      if (heroVisible) {
        const t = performance.now() - startTime;
        eyeGroup.rotation.y = Math.sin(t * 0.0005) * 0.08;
        eyeGroup.rotation.x = Math.cos(t * 0.0004) * 0.04;
        renderer.render(scene, camera);
        updateLeaderLines();
      }
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };
    tick();

    return () => {
      syncFramingRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      obs.disconnect();
      scrollTween.scrollTrigger?.kill();
      scrollTween.kill();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      scleraGeo.dispose();
      scleraMat.dispose();
      choroidGeo.dispose();
      choroidMat.dispose();
      retinaGeo.dispose();
      retinaMat.dispose();
      irisGeo.dispose();
      irisMat.dispose();
      corneaGeo.dispose();
      corneaMat.dispose();
      lensGeo.dispose();
      lensMat.dispose();
      nerveGeo.dispose();
      nerveMat.dispose();
      scleraTex.dispose();
      irisTex.dispose();
      scene.environment?.dispose();
      renderer.dispose();
    };
  }, []);

  const phaseLabel =
    phaseIndex === 1
      ? copy.phase1Label
      : phaseIndex === 2
      ? copy.phase2Label
      : phaseIndex === 3
      ? copy.phase3Label
      : copy.phase4Label;

  return (
    <section
      ref={trackRef}
      id="cinematic-eye-track"
      className="relative z-10 min-h-[1850px] sm:min-h-[2150px] lg:min-h-[2600px]"
    >
      <div
        ref={trackBgRef}
        id="eye-track-bg"
        className="absolute inset-0 bg-dark-surface-dim pointer-events-none"
        aria-hidden="true"
      />
      <div className="sticky top-16 sm:top-20 h-[calc(100dvh-4rem)] sm:h-[calc(100dvh-5rem)] w-full overflow-hidden">
        {/* Fullscreen WebGL Canvas */}
        <div
          ref={canvasContainerRef}
          id="eye-canvas-container"
          className="absolute inset-0 z-0 transition-opacity duration-300"
          aria-hidden="true"
        />

        {/* SVG Leader Lines Overlay for 3D Anatomical Labels */}
        <svg
          ref={svgRef}
          id="anatomy-leader-svg"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
          aria-hidden="true"
        />

        {/* 3D Anatomical Floating Labels Container */}
        <div
          ref={labelsLayerRef}
          id="anatomy-labels-layer"
          className="absolute inset-0 pointer-events-none z-20"
        />

        {/* Hero Editorial Overlay */}
        <div
          ref={overlayRef}
          id="hero-editorial-overlay"
          className="relative z-30 max-w-7xl 2xl:max-w-[1440px] mx-auto h-full px-3 sm:px-gutter-md md:px-gutter-lg pb-14 sm:pb-16 lg:pb-0 flex items-end lg:items-center pointer-events-none transition-opacity duration-150"
        >
          <div className="w-full lg:w-1/2 max-h-[calc(100%-0.75rem)] overflow-y-auto lg:overflow-visible flex flex-col gap-3 sm:gap-gutter-md lg:gap-gutter-lg pointer-events-auto bg-dark-surface-dim/88 border border-lavender-soft/15 lg:border-0 lg:bg-transparent p-4 sm:p-gutter-lg lg:p-0 rounded-2xl shadow-2xl lg:shadow-none">
            <div className="inline-flex items-center gap-2 self-start px-3 sm:px-gutter-md py-1 sm:py-gutter-xs rounded-full border border-lavender-soft/35 bg-deep-aubergine/80">
              <span className="w-2 h-2 rounded-full bg-lavender-soft shrink-0" aria-hidden="true" />
              <span className="font-label text-[11px] sm:text-label-sm text-lavender-pale">
                {copy.heroBadge}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance leading-[1.15]">
              {copy.heroTitle}
            </h1>

            <p className="font-body text-body-md sm:text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              {copy.heroDesc}
            </p>

            <div className="flex flex-col xs:flex-row sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-gutter-md">
              <a
                href="#/appointments"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/appointments');
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-5 sm:px-gutter-xl py-2 sm:py-gutter-sm rounded-full bg-gradient-to-r from-violet-royal via-violet-electric to-violet-electric text-white font-label text-label-lg hover:from-violet-electric hover:to-lavender-soft hover:text-midnight-purple transition-all duration-300 shadow-lg shadow-violet-royal/25 whitespace-nowrap"
              >
                <span>{common.ctaAppointment}</span>
              </a>
              <button
                type="button"
                onClick={onScrollToGallery}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-gutter-lg py-2 sm:py-gutter-sm rounded-full border border-lavender-soft/35 text-lavender-pale bg-deep-aubergine/70 font-label text-label-lg hover:bg-violet-royal/60 hover:border-lavender-soft/70 transition-all duration-300 whitespace-nowrap"
              >
                <span>{copy.ctaExploreGallery}</span>
                <span className="material-symbols-outlined text-lavender-soft text-lg" aria-hidden="true">
                  arrow_downward
                </span>
              </button>
            </div>

            <div className="pt-2.5 sm:pt-gutter-md border-t border-violet-royal/25 flex flex-wrap items-center gap-x-4 gap-y-1.5 sm:gap-gutter-lg">
              {CLINIC_PHONES.map((phone, idx) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  className="inline-flex items-center gap-1.5 font-label text-label-sm text-dark-on-surface-variant hover:text-lavender-pale tabular-nums min-h-[32px]"
                >
                  {idx === 0 && (
                    <span className="material-symbols-outlined text-lavender-soft text-base" aria-hidden="true">
                      call
                    </span>
                  )}
                  <span dir="ltr">{phone}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Journey Phase HUD (Bottom Bar during Scroll) */}
        <div className="absolute bottom-3 sm:bottom-6 inset-x-0 z-30 max-w-7xl 2xl:max-w-[1440px] mx-auto px-3 sm:px-gutter-md md:px-gutter-lg flex items-center justify-between gap-2 pointer-events-none">
          <div className="px-3 sm:px-gutter-md py-1.5 sm:py-gutter-sm rounded-full bg-deep-aubergine/92 border border-violet-royal/40 pointer-events-auto flex items-center gap-2 sm:gap-gutter-md max-w-full min-w-0">
            <span className="font-label text-[11px] sm:text-label-sm text-lavender-soft tabular-nums shrink-0">
              {`0${phaseIndex} / 04`}
            </span>
            <span className="font-label text-[12px] sm:text-label-lg text-dark-on-surface truncate">
              {phaseLabel}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-deep-aubergine/90 border border-violet-royal/40 shrink-0">
            <span className="material-symbols-outlined text-lavender-soft text-base" aria-hidden="true">
              mouse
            </span>
            <span className="font-label text-label-sm text-dark-on-surface-variant">
              {copy.scrollHint}
            </span>
          </div>
        </div>

        {/* Reduced-Motion / No-WebGL Static Fallback Banner */}
        {webglUnavailable && (
          <div
            id="webgl-fallback"
            className="absolute inset-0 z-25 bg-dark-surface flex items-center justify-center p-4 sm:p-gutter-xl"
          >
            <img
              src={CLINIC_IMAGES.videoPoster}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-25 pointer-events-none"
            />
            <div className="relative max-w-2xl seamless-panel rounded-3xl p-6 sm:p-gutter-xl text-center flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile text-lavender-pale">
                {copy.fallbackTitle}
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                {copy.fallbackDesc}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
