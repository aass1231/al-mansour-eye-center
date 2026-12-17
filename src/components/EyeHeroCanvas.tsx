import { useEffect, useRef, useState } from 'react';
import type * as THREE from 'three';
import { CLINIC_IMAGES, CLINIC_PHONES, PageRoute } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';

interface EyeHeroCanvasProps {
  onNavigate: (route: PageRoute) => void;
  onScrollToGallery: () => void;
  onBackdropOpacityChange: (opacity: number) => void;
  onSceneReady?: () => void;
}

interface AnatomicalLabel {
  id: string;
  ar: string;
  en: string;
  coords: [number, number, number];
  minP: number;
  maxP: number;
}

const ANATOMICAL_STRUCTURES: AnatomicalLabel[] = [
  { id: 'cornea', ar: 'القرنية', en: 'Cornea', coords: [0, 0.34, 1.24], minP: 0.05, maxP: 0.72 },
  { id: 'iris', ar: 'القزحية', en: 'Iris', coords: [0.42, 0.16, 0.8], minP: 0.14, maxP: 0.75 },
  { id: 'pupil', ar: 'البؤبؤ', en: 'Pupil', coords: [0, 0, 0.78], minP: 0.18, maxP: 0.68 },
  { id: 'lens', ar: 'العدسة', en: 'Lens', coords: [-0.34, -0.14, 0.5], minP: 0.4, maxP: 0.85 },
  { id: 'vitreous', ar: 'الجسم الزجاجي', en: 'Vitreous Body', coords: [0.28, -0.22, -0.12], minP: 0.48, maxP: 0.88 },
  { id: 'retina', ar: 'الشبكية', en: 'Retina', coords: [0.42, 0.28, -0.92], minP: 0.5, maxP: 0.9 },
  { id: 'choroid', ar: 'المشيمية', en: 'Choroid', coords: [-0.48, 0.38, -0.88], minP: 0.52, maxP: 0.9 },
  { id: 'optic-nerve', ar: 'العصب البصري', en: 'Optic Nerve', coords: [-0.28, 0.03, -1.06], minP: 0.55, maxP: 0.92 },
];

const HOME_COPY = {
  ar: {
    heroBadge: 'المنصور · حي المتنبي · بغداد',
    heroTitle: 'ما وراء العين — رعاية تخصصية متكاملة لطب وجراحة العيون',
    heroDesc:
      'نجمع في مركز المنصور التخصصي بين الفحوصات التشخيصية الدقيقة، جراحة المياه البيضاء، وتقنيات تصحيح البصر (SMILE Pro، VISX، عدسات ICL) وجراحة الشبكية والجفون.',
    ctaExploreGallery: 'استكشف التخصصات الطبية',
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
    ctaExploreGallery: 'Explore Medical Specialties',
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
  lookX: number;
  lookY: number;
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
  let lookX = 0;
  let lookY = 0;

  if (isDesktop) {
    const sign = lang === 'ar' ? 1 : -1;
    startX = sign * (width >= 1600 ? 2.1 : 1.95);
    startY = 0.16;
    startZ = width >= 1600 ? 5.0 : 4.85;
    lookX = sign * (width >= 1600 ? 1.28 : 1.18);
    lookY = 0.04;
  } else if (isPortrait) {
    startX = 0.25;
    startY = -0.6;
    startZ = aspect < 0.65 ? 5.85 : 5.25;
    lookX = 0;
    lookY = aspect < 0.65 ? -1.18 : -0.95;
  } else {
    const sign = lang === 'ar' ? 1 : -1;
    startX = sign * 1.15;
    startY = 0.08;
    startZ = isShortLandscape ? 5.2 : 4.85;
    lookX = sign * 0.85;
    lookY = 0;
  }

  const exitZ = isPortrait ? 5.0 : 4.4;
  return { fov, startX, startY, startZ, lookX, lookY, exitZ };
}

export function EyeHeroCanvas({
  onNavigate,
  onScrollToGallery,
  onBackdropOpacityChange,
  onSceneReady,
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
  const labelSizesDirtyRef = useRef(true);

  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(1);

  const onBackdropChangeRef = useRef(onBackdropOpacityChange);
  onBackdropChangeRef.current = onBackdropOpacityChange;
  const onSceneReadyRef = useRef(onSceneReady);
  onSceneReadyRef.current = onSceneReady;

  useEffect(() => {
    const labelLayer = labelsLayerRef.current;
    if (labelLayer) {
      Array.from(labelLayer.children).forEach((child, idx) => {
        const st = ANATOMICAL_STRUCTURES[idx];
        if (st) {
          child.textContent = lang === 'ar' ? st.ar : st.en;
        }
      });
      labelSizesDirtyRef.current = true;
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
      onSceneReadyRef.current?.();
      return;
    }

    let cancelled = false;
    let cleanupFn: (() => void) | null = null;

    // Yield one animation frame so initial hero UI commits and paints before loading WebGL modules
    const bootTimer = requestAnimationFrame(async () => {
      if (cancelled) return;

      try {
        const [
          THREE,
          { RoomEnvironment },
          gsapModule,
          scrollTriggerModule,
          { buildHumanEyeModelAsync },
        ] = await Promise.all([
          import('three'),
          import('three/examples/jsm/environments/RoomEnvironment.js'),
          import('gsap'),
          import('gsap/ScrollTrigger'),
          import('./three/buildHumanEyeModel'),
        ]);

        if (cancelled) return;

        const gsap = gsapModule.default;
        const { ScrollTrigger } = scrollTriggerModule;
        gsap.registerPlugin(ScrollTrigger);

        const isSoftwareGl = detectSoftwareGl();
        const isNarrowViewport = window.innerWidth < 768;
        const lowCoreDevice =
          typeof navigator !== 'undefined' &&
          typeof navigator.hardwareConcurrency === 'number' &&
          navigator.hardwareConcurrency <= 4;
        const qualityTier = isSoftwareGl || isNarrowViewport || lowCoreDevice ? 'compact' : 'hd';
        const dpr = window.devicePixelRatio || 1;
        const maxDpr = isSoftwareGl ? 1 : qualityTier === 'compact' ? 1.5 : 2;
        const useAntialias = !isSoftwareGl;

        let renderer: THREE.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: useAntialias,
            alpha: true,
            powerPreference: qualityTier === 'compact' ? 'default' : 'high-performance',
            stencil: false,
          });
        } catch {
          setWebglUnavailable(true);
          onBackdropChangeRef.current(1);
          onSceneReadyRef.current?.();
          return;
        }

        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.shadowMap.enabled = !isSoftwareGl;
        renderer.shadowMap.type =
          qualityTier === 'compact' ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
        renderer.shadowMap.autoUpdate = false;
        renderer.shadowMap.needsUpdate = true;
        renderer.setPixelRatio(Math.min(dpr, maxDpr));
        renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const pmremGenerator = new THREE.PMREMGenerator(renderer);
        const roomEnv = new RoomEnvironment();
        const envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
        scene.environment = envRenderTarget.texture;
        roomEnv.dispose();
        pmremGenerator.dispose();

        let framing = computeCameraFraming(
          container.clientWidth,
          Math.max(container.clientHeight, 1),
          langRef.current
        );

        const camera = new THREE.PerspectiveCamera(
          framing.fov,
          container.clientWidth / Math.max(container.clientHeight, 1),
          0.04,
          60
        );
        camera.position.set(framing.startX, framing.startY, framing.startZ);
        camera.lookAt(framing.lookX, framing.lookY, 0);

        const hemiLight = new THREE.HemisphereLight(0xf2efe9, 0x26143e, 0.55);
        scene.add(hemiLight);

        const keyLight = new THREE.DirectionalLight(0xfff9f2, 1.55);
        keyLight.position.set(3.2, 3.8, 4.8);
        if (!isSoftwareGl) {
          keyLight.castShadow = true;
          const shadowSize = qualityTier === 'compact' ? 512 : 1024;
          keyLight.shadow.mapSize.set(shadowSize, shadowSize);
          keyLight.shadow.camera.left = -2.0;
          keyLight.shadow.camera.right = 2.0;
          keyLight.shadow.camera.top = 2.0;
          keyLight.shadow.camera.bottom = -2.0;
          keyLight.shadow.camera.near = 0.5;
          keyLight.shadow.camera.far = 12;
          keyLight.shadow.bias = -0.0005;
          keyLight.shadow.normalBias = 0.02;
        }
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xe6ecf2, 0.6);
        fillLight.position.set(-3.8, -1.2, 2.5);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xcab6f2, 0.55);
        rimLight.position.set(-2.8, 2.2, -4.0);
        scene.add(rimLight);

        const innerLight = new THREE.PointLight(0xffdfc2, 0.35, 5.5, 1.4);
        innerLight.position.set(0, 0.08, 0.12);
        scene.add(innerLight);

        const maxAniso = renderer.capabilities.getMaxAnisotropy();
        const eyeRig = await buildHumanEyeModelAsync({
          maxAnisotropy: maxAniso,
          tier: qualityTier,
          isCancelled: () => cancelled,
        });

        if (cancelled || !eyeRig) {
          eyeRig?.dispose();
          envRenderTarget.dispose();
          renderer.dispose();
          container.innerHTML = '';
          return;
        }

        const { eyeGroup, corneaMat, scleraMat } = eyeRig;
        scene.add(eyeGroup);

        // Pre-compile WebGL programs off a GPU-capable context without blocking software GL
        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }

        // Pre-build label nodes and measure dimensions once (never inside frame loop)
        labelsLayer.innerHTML = '';
        const labelNodes: HTMLDivElement[] = ANATOMICAL_STRUCTURES.map((st) => {
          const el = document.createElement('div');
          el.className =
            'absolute px-2 sm:px-gutter-sm py-0.5 sm:py-1 rounded-full bg-midnight-purple/95 border border-lavender-soft/45 text-dark-on-surface font-label text-[11px] sm:text-label-sm transition-opacity duration-state-change opacity-0 whitespace-nowrap shadow-md';
          el.textContent = langRef.current === 'ar' ? st.ar : st.en;
          labelsLayer.appendChild(el);
          return el;
        });
        const cachedLabelSizes = labelNodes.map(() => ({ w: 96, h: 26 }));
        const labelWorldPositions = ANATOMICAL_STRUCTURES.map(
          (st) => new THREE.Vector3(st.coords[0], st.coords[1], st.coords[2])
        );
        labelSizesDirtyRef.current = true;

        let journeyProgress = 0;
        let lastPhase = 1;
        let heroVisible = true;
        let tabHidden = document.hidden;
        let contextLost = false;
        let dirty = true;
        let loopScheduled = false;
        let frameId = 0;
        let lastLinesHtml = '';
        let activeMotionFrames = 0;

        let animClockOffset = 0;
        let lastTickTs = performance.now();

        const _projVec = new THREE.Vector3();
        const _lookTarget = new THREE.Vector3();

        const measureLabelSizesIfNeeded = (compact: boolean) => {
          if (!labelSizesDirtyRef.current) return;
          for (let i = 0; i < labelNodes.length; i++) {
            const el = labelNodes[i];
            cachedLabelSizes[i].w = Math.max(el.offsetWidth, compact ? 76 : 96);
            cachedLabelSizes[i].h = Math.max(el.offsetHeight, 26);
          }
          labelSizesDirtyRef.current = false;
        };

        const clearLeaderLinesIfNeeded = () => {
          if (lastLinesHtml !== '') {
            if (svgRef.current) svgRef.current.innerHTML = '';
            lastLinesHtml = '';
            for (let i = 0; i < labelNodes.length; i++) {
              labelNodes[i].style.opacity = '0';
            }
          }
        };

        const updateLeaderLines = () => {
          const svg = svgRef.current;
          if (!svg || !container) return;
          if (journeyProgress < 0.05 || journeyProgress > 0.92) {
            clearLeaderLinesIfNeeded();
            return;
          }

          const w = container.clientWidth;
          const h = container.clientHeight;
          const compact = w < 640;
          measureLabelSizesIfNeeded(compact);

          const edgePad = compact ? 10 : 28;
          const minY = compact ? 16 : 36;
          const maxY = Math.max(minY + 40, h - (compact ? 92 : 96));

          interface PlacedLabel {
            el: HTMLDivElement;
            ax: number;
            ay: number;
            lx: number;
            ly: number;
            lw: number;
            lh: number;
          }

          const activeLabels: PlacedLabel[] = [];

          for (let idx = 0; idx < ANATOMICAL_STRUCTURES.length; idx++) {
            const st = ANATOMICAL_STRUCTURES[idx];
            const el = labelNodes[idx];
            const active =
              journeyProgress >= st.minP &&
              journeyProgress <= st.maxP &&
              !(journeyProgress < 0.14 && w < 1024);
            if (!active) {
              if (el.style.opacity !== '0') el.style.opacity = '0';
              continue;
            }
            _projVec.copy(labelWorldPositions[idx]).applyMatrix4(eyeGroup.matrixWorld).project(camera);
            if (_projVec.z > 1) {
              if (el.style.opacity !== '0') el.style.opacity = '0';
              continue;
            }
            const ax = (_projVec.x * 0.5 + 0.5) * w;
            const ay = (-_projVec.y * 0.5 + 0.5) * h;
            const lw = cachedLabelSizes[idx].w;
            const lh = cachedLabelSizes[idx].h;

            const spreadX = compact ? 52 : w < 1024 ? 84 : 120;
            const goLeft = idx % 2 === 0;
            const rawLx = goLeft ? ax - spreadX - lw * 0.5 : ax + spreadX - lw * 0.5;
            const rawLy = ay + (idx - 3.5) * (compact ? 18 : 26);

            const lx = Math.min(Math.max(rawLx, edgePad), Math.max(edgePad, w - lw - edgePad));
            const ly = Math.min(Math.max(rawLy, minY), maxY);

            activeLabels.push({ el, ax, ay, lx, ly, lw, lh });
          }

          activeLabels.sort((a, b) => a.ly - b.ly);
          for (let i = 1; i < activeLabels.length; i++) {
            const prev = activeLabels[i - 1];
            const curr = activeLabels[i];
            const horizOverlap =
              curr.lx < prev.lx + prev.lw + 8 && curr.lx + curr.lw + 8 > prev.lx;
            if (horizOverlap && curr.ly < prev.ly + prev.lh + 6) {
              curr.ly = Math.min(maxY, prev.ly + prev.lh + 6);
            }
          }

          let linesHtml = '';
          for (let i = 0; i < activeLabels.length; i++) {
            const item = activeLabels[i];
            item.el.style.left = `${Math.round(item.lx)}px`;
            item.el.style.top = `${Math.round(item.ly)}px`;
            if (item.el.style.opacity !== '1') item.el.style.opacity = '1';
            const anchorToX =
              item.ax < item.lx
                ? item.lx
                : item.ax > item.lx + item.lw
                ? item.lx + item.lw
                : item.lx + item.lw / 2;
            const anchorToY = item.ly + item.lh / 2;
            linesHtml += `<line x1="${item.ax.toFixed(1)}" y1="${item.ay.toFixed(1)}" x2="${anchorToX.toFixed(1)}" y2="${anchorToY.toFixed(1)}" stroke="#B69AE8" stroke-width="1" stroke-opacity="0.75" />`;
            linesHtml += `<circle cx="${item.ax.toFixed(1)}" cy="${item.ay.toFixed(1)}" r="3" fill="#B69AE8" />`;
          }

          if (linesHtml !== lastLinesHtml) {
            svg.innerHTML = linesHtml;
            lastLinesHtml = linesHtml;
          }
        };

        const computeMotionDamp = (p: number) => {
          const entryDamp = THREE.MathUtils.clamp(1 - (p - 0.14) / 0.1, 0, 1);
          const exitRestore = THREE.MathUtils.clamp((p - 0.88) / 0.1, 0, 1);
          return Math.max(entryDamp, exitRestore);
        };

        const afterDraw = (cb: () => void) => {
          const gl = renderer.getContext() as WebGL2RenderingContext;
          if (gl && typeof gl.fenceSync === 'function') {
            const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
            gl.flush();
            const poll = () => {
              if (cancelled || tabHidden || !heroVisible || contextLost) {
                if (sync) gl.deleteSync(sync);
                loopScheduled = false;
                return;
              }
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
        };

        const scheduleRender = () => {
          if (cancelled || loopScheduled || tabHidden || !heroVisible || contextLost) return;
          loopScheduled = true;
          frameId = requestAnimationFrame(tick);
        };

        const tick = (nowTs: number) => {
          loopScheduled = false;
          if (cancelled || tabHidden || !heroVisible || contextLost) return;

          const dt = Math.min(Math.max(nowTs - lastTickTs, 0), 64);
          lastTickTs = nowTs;
          animClockOffset += dt;

          const motionDamp = computeMotionDamp(journeyProgress);
          const isIdleAnimating = motionDamp > 0.001 && journeyProgress < 0.99;

          if (dirty || isIdleAnimating) {
            if (isIdleAnimating) {
              eyeGroup.rotation.y = Math.sin(animClockOffset * 0.0005) * 0.08 * motionDamp;
              eyeGroup.rotation.x = Math.cos(animClockOffset * 0.0004) * 0.04 * motionDamp;
              eyeGroup.position.y = Math.sin(animClockOffset * 0.00085) * 0.035 * motionDamp;
            } else {
              eyeGroup.rotation.set(0, 0, 0);
              eyeGroup.position.y = 0;
            }

            // Refresh shadow map initially, on dirty changes, and every 4th active frame on desktop GPU
            if (!isSoftwareGl && (dirty || (qualityTier === 'hd' && activeMotionFrames % 4 === 0))) {
              renderer.shadowMap.needsUpdate = true;
            }
            activeMotionFrames++;

            renderer.render(scene, camera);
            updateLeaderLines();
            dirty = false;
          }

          // Demand-based sleep when camera is paused inside the eye (0.24 <= p <= 0.88) or faded out
          if (isIdleAnimating) {
            if (isSoftwareGl) {
              loopScheduled = true;
              afterDraw(() => {
                loopScheduled = false;
                scheduleRender();
              });
            } else {
              scheduleRender();
            }
          }
        };

        const updateJourney = (p: number) => {
          journeyProgress = p;
          const overlay = overlayRef.current;
          let nextPhase = 4;

          if (p < 0.25) {
            const t = p / 0.25;
            camera.position.set(
              THREE.MathUtils.lerp(framing.startX, 0, t),
              THREE.MathUtils.lerp(framing.startY, 0, t),
              THREE.MathUtils.lerp(framing.startZ, 1.82, t)
            );
            _lookTarget.set(
              THREE.MathUtils.lerp(framing.lookX, 0, t),
              THREE.MathUtils.lerp(framing.lookY, 0, t),
              THREE.MathUtils.lerp(0, 0.78, t)
            );
            camera.lookAt(_lookTarget);
            corneaMat.opacity = THREE.MathUtils.lerp(0.24, 0.09, t);
            scleraMat.opacity = THREE.MathUtils.lerp(1.0, 0.96, t);
            innerLight.intensity = THREE.MathUtils.lerp(0.35, 0.55, t);
            if (overlay) {
              const op = Math.max(0, 1 - t * 1.6);
              overlay.style.opacity = String(op);
              overlay.style.pointerEvents = op <= 0.05 ? 'none' : '';
            }
            nextPhase = 1;
          } else if (p < 0.55) {
            const t = (p - 0.25) / 0.3;
            camera.position.set(
              THREE.MathUtils.lerp(0, 0.04, t),
              THREE.MathUtils.lerp(0, 0.01, t),
              THREE.MathUtils.lerp(1.82, 0.34, t)
            );
            _lookTarget.set(
              THREE.MathUtils.lerp(0, -0.06, t),
              THREE.MathUtils.lerp(0, 0.01, t),
              THREE.MathUtils.lerp(0.78, -0.95, t)
            );
            camera.lookAt(_lookTarget);
            corneaMat.opacity = THREE.MathUtils.lerp(0.09, 0.03, t);
            scleraMat.opacity = THREE.MathUtils.lerp(0.96, 0.82, t);
            innerLight.intensity = THREE.MathUtils.lerp(0.55, 1.45, t);
            if (overlay) {
              overlay.style.opacity = '0';
              overlay.style.pointerEvents = 'none';
            }
            nextPhase = 2;
          } else if (p < 0.8) {
            const t = (p - 0.55) / 0.25;
            camera.position.set(
              0.04 + Math.sin(t * Math.PI) * 0.22,
              0.01 + Math.sin(t * Math.PI * 2) * 0.08,
              THREE.MathUtils.lerp(0.34, -0.42, t)
            );
            _lookTarget.set(
              THREE.MathUtils.lerp(-0.06, -0.22, t),
              THREE.MathUtils.lerp(0.01, 0.02, t),
              THREE.MathUtils.lerp(-0.95, -1.1, t)
            );
            camera.lookAt(_lookTarget);
            corneaMat.opacity = 0.03;
            scleraMat.opacity = THREE.MathUtils.lerp(0.82, 0.72, t);
            innerLight.intensity = THREE.MathUtils.lerp(1.45, 1.85, t);
            if (overlay) {
              overlay.style.opacity = '0';
              overlay.style.pointerEvents = 'none';
            }
            nextPhase = 3;
          } else {
            const t = (p - 0.8) / 0.2;
            if (t < 0.35) {
              const leg = t / 0.35;
              camera.position.set(
                THREE.MathUtils.lerp(0.04, 0, leg),
                THREE.MathUtils.lerp(0.01, 0, leg),
                THREE.MathUtils.lerp(-0.42, 0.82, leg)
              );
            } else {
              const leg = (t - 0.35) / 0.65;
              camera.position.set(0, 0, THREE.MathUtils.lerp(0.82, framing.exitZ, leg));
            }
            _lookTarget.set(
              THREE.MathUtils.lerp(-0.22, 0, t),
              THREE.MathUtils.lerp(0.02, 0, t),
              THREE.MathUtils.lerp(-1.1, 0, t)
            );
            camera.lookAt(_lookTarget);
            corneaMat.opacity = THREE.MathUtils.lerp(0.03, 0.24, t);
            scleraMat.opacity = THREE.MathUtils.lerp(0.72, 1.0, t);
            innerLight.intensity = THREE.MathUtils.lerp(1.85, 0.35, t);
            if (overlay) {
              overlay.style.opacity = '0';
              overlay.style.pointerEvents = 'none';
            }
            nextPhase = 4;
          }

          if (nextPhase !== lastPhase) {
            lastPhase = nextPhase;
            setPhaseIndex(nextPhase);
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

          dirty = true;
          scheduleRender();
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
          const isIntersecting = entries[0].isIntersecting;
          heroVisible = isIntersecting;
          if (!heroVisible) {
            onBackdropChangeRef.current(1);
            container.style.opacity = '0';
            if (trackBgRef.current) trackBgRef.current.style.opacity = '0';
            cancelAnimationFrame(frameId);
            clearTimeout(frameId);
            loopScheduled = false;
          } else {
            lastTickTs = performance.now();
            updateJourney(journeyProgress);
          }
        });
        obs.observe(track);

        const handleVisibilityChange = () => {
          tabHidden = document.hidden;
          if (tabHidden) {
            cancelAnimationFrame(frameId);
            clearTimeout(frameId);
            loopScheduled = false;
          } else if (heroVisible && !contextLost) {
            lastTickTs = performance.now();
            dirty = true;
            scheduleRender();
          }
        };
        document.addEventListener('visibilitychange', handleVisibilityChange);

        const handleContextLost = (e: Event) => {
          e.preventDefault();
          contextLost = true;
          cancelAnimationFrame(frameId);
          clearTimeout(frameId);
          loopScheduled = false;
          setWebglUnavailable(true);
        };
        const handleContextRestored = () => {
          contextLost = false;
          setWebglUnavailable(false);
          if (!isSoftwareGl) {
            renderer.compile(scene, camera);
          }
          renderer.shadowMap.needsUpdate = true;
          lastTickTs = performance.now();
          dirty = true;
          scheduleRender();
        };
        renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
        renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

        const handleResize = () => {
          if (!container) return;
          const w = container.clientWidth;
          const h = Math.max(container.clientHeight, 1);
          framing = computeCameraFraming(w, h, langRef.current);
          camera.fov = framing.fov;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          const curDpr = window.devicePixelRatio || 1;
          const nextMaxDpr = isSoftwareGl ? 1 : w < 768 ? 1.5 : 2;
          renderer.setPixelRatio(Math.min(curDpr, nextMaxDpr));
          renderer.setSize(w, h);
          labelSizesDirtyRef.current = true;
          updateJourney(journeyProgress);
        };
        syncFramingRef.current = handleResize;
        window.addEventListener('resize', handleResize);

        // Render initial frame cleanly, reveal canvas, and notify parent that video may warm-buffer
        updateJourney(0);
        renderer.render(scene, camera);
        setSceneReady(true);
        onSceneReadyRef.current?.();
        scheduleRender();

        cleanupFn = () => {
          syncFramingRef.current = null;
          cancelAnimationFrame(frameId);
          clearTimeout(frameId);
          window.removeEventListener('resize', handleResize);
          document.removeEventListener('visibilitychange', handleVisibilityChange);
          obs.disconnect();
          scrollTween.scrollTrigger?.kill();
          scrollTween.kill();
          renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
          renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

          eyeRig.dispose();
          envRenderTarget.dispose();
          scene.clear();
          renderer.dispose();
          container.innerHTML = '';
        };
      } catch {
        if (!cancelled) {
          setWebglUnavailable(true);
          onBackdropChangeRef.current(1);
          onSceneReadyRef.current?.();
        }
      }
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(bootTimer);
      cleanupFn?.();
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
        {/* Subtle Matching Purple Radial Atmosphere while 3D Eye Loads */}
        {!webglUnavailable && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 ${
              sceneReady ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              background: `radial-gradient(circle at ${
                lang === 'ar' ? '30% 45%' : '70% 45%'
              }, rgba(128, 82, 200, 0.22) 0%, rgba(73, 36, 119, 0.1) 34%, transparent 66%)`,
            }}
          />
        )}

        {/* Fullscreen WebGL Canvas */}
        <div
          ref={canvasContainerRef}
          id="eye-canvas-container"
          className={`absolute inset-0 z-0 transition-opacity duration-300 ${
            sceneReady ? 'opacity-100' : 'opacity-0'
          }`}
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
