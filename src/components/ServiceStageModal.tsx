import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { PageRoute, ServiceItem } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';

interface ServiceStageModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onNavigate: (route: PageRoute, query?: string) => void;
}

const MODAL_STRINGS = {
  ar: {
    phaseEntrance: 'المرحلة 1 · دخول سينمائي',
    phaseFree: 'المرحلة 3 · استكشاف حر',
    resetCam: 'إعادة ضبط الكاميرا',
    hotspotsLabel: 'النقاط التشريحية التفاعلية',
  },
  en: {
    phaseEntrance: 'PHASE 1 · CINEMATIC ENTRANCE',
    phaseFree: 'PHASE 3 · FREE EXPLORATION',
    resetCam: 'Reset Camera',
    hotspotsLabel: 'Interactive Anatomical Hotspots',
  },
} as const;

export function ServiceStageModal({ service, onClose, onNavigate }: ServiceStageModalProps) {
  const { lang, common } = useLanguage();
  const strings = MODAL_STRINGS[lang];
  const canvasContainerRef = useRef<HTMLDivElement | null>(null);

  const [selectedHotspotIdx, setSelectedHotspotIdx] = useState(0);
  const [phaseBadge, setPhaseBadge] = useState<string>(strings.phaseEntrance);

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const meshGroupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    setSelectedHotspotIdx(0);
    setPhaseBadge(strings.phaseEntrance);
  }, [service?.slug, strings.phaseEntrance]);

  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  useEffect(() => {
    if (!service) return;
    const container = canvasContainerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.6, 5.2);
    cameraRef.current = camera;

    scene.add(new THREE.HemisphereLight(0x9eb4dc, 0x21113d, 0.75));
    const d1 = new THREE.DirectionalLight(0xfff1d6, 1.45);
    d1.position.set(3, 4, 4);
    scene.add(d1);
    const d2 = new THREE.DirectionalLight(service.color, 1.1);
    d2.position.set(-4, -2, -2);
    scene.add(d2);

    const meshGroup = new THREE.Group();
    meshGroupRef.current = meshGroup;

    const outerGeo = new THREE.SphereGeometry(1.15, 36, 36);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x21113d,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
      roughness: 0.6,
    });
    const outer = new THREE.Mesh(outerGeo, outerMat);

    const coreGeo = new THREE.SphereGeometry(0.75, 40, 40);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: service.color,
      roughness: 0.2,
      metalness: 0.15,
      clearcoat: 0.9,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);

    const ringGeo = new THREE.TorusGeometry(1.42, 0.02, 16, 80);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xb69ae8,
      metalness: 0.75,
      roughness: 0.25,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);

    meshGroup.add(outer, core, ring);
    scene.add(meshGroup);

    const entranceTween = gsap.to(camera.position, {
      z: 3.4,
      y: 0.1,
      duration: 1.4,
      ease: 'power2.out',
      onComplete: () => {
        setPhaseBadge(lang === 'ar' ? 'المرحلة 3 · استكشاف حر' : 'PHASE 3 · FREE EXPLORATION');
      },
    });

    let dragging = false;
    let prev = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      prev = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = () => {
      dragging = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      meshGroup.rotation.y += (e.clientX - prev.x) * 0.008;
      meshGroup.rotation.x += (e.clientY - prev.y) * 0.008;
      prev = { x: e.clientX, y: e.clientY };
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(container.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let active = true;
    const animate = () => {
      if (!active) return;
      frameId = requestAnimationFrame(animate);
      if (!dragging) {
        meshGroup.rotation.y += 0.003;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      active = false;
      cancelAnimationFrame(frameId);
      entranceTween.kill();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      outerGeo.dispose();
      outerMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      scene.environment?.dispose();
      renderer.dispose();
      cameraRef.current = null;
      meshGroupRef.current = null;
    };
  }, [service, lang]);

  if (!service) return null;

  const activeHotspot = service.hotspots[selectedHotspotIdx] || service.hotspots[0];

  const handleResetCam = () => {
    if (cameraRef.current && meshGroupRef.current) {
      cameraRef.current.position.set(0, 0.1, 3.4);
      meshGroupRef.current.rotation.set(0, 0, 0);
    }
  };

  const handleZoomIn = () => {
    if (cameraRef.current) {
      cameraRef.current.position.z = Math.max(2.0, cameraRef.current.position.z - 0.4);
    }
  };

  const handleZoomOut = () => {
    if (cameraRef.current) {
      cameraRef.current.position.z = Math.min(6.0, cameraRef.current.position.z + 0.4);
    }
  };

  return (
    <div
      id="service-stage-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stage-title"
      className="fixed inset-0 z-50 bg-dark-surface-dim flex flex-col"
    >
      <header className="h-16 px-gutter-md md:px-gutter-xl border-b border-dark-outline-variant bg-dark-surface flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <span className="px-gutter-sm py-1 rounded-full bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-sm">
            {phaseBadge}
          </span>
          <h2 id="stage-title" className="font-title text-title-lg text-dark-on-surface">
            {lang === 'ar' ? service.arTitle : service.enTitle}
          </h2>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={handleResetCam}
            className="inline-flex items-center gap-1 min-h-[44px] px-gutter-md rounded-full border border-dark-outline-variant text-dark-on-surface font-label text-label-sm hover:border-lavender-soft/60 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              restart_alt
            </span>
            <span>{strings.resetCam}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Exit 3D Stage"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-lavender-soft/60 hover:text-lavender-pale"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
      </header>

      <div className="relative flex-1 overflow-hidden">
        <div ref={canvasContainerRef} id="stage-canvas-container" className="absolute inset-0" />

        {/* Hotspot Controls & Info Panel (solid rgba over WebGL for fast rendering) */}
        <aside className="absolute bottom-6 start-6 end-6 md:end-auto md:w-96 z-20 rounded-2xl bg-dark-surface-container/95 border border-lavender-soft/30 p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-lavender-soft">
              {strings.hotspotsLabel}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleZoomIn}
                aria-label="Zoom In"
                className="w-9 h-9 rounded-full border border-dark-outline-variant flex items-center justify-center hover:border-lavender-soft/60 text-dark-on-surface"
              >
                +
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                aria-label="Zoom Out"
                className="w-9 h-9 rounded-full border border-dark-outline-variant flex items-center justify-center hover:border-lavender-soft/60 text-dark-on-surface"
              >
                −
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-gutter-xs">
            {service.hotspots.map((hs, idx) => {
              const active = idx === selectedHotspotIdx;
              return (
                <button
                  key={hs.en}
                  type="button"
                  onClick={() => setSelectedHotspotIdx(idx)}
                  className={`px-gutter-sm py-1 rounded-full border font-label text-label-sm transition-colors ${
                    active
                      ? 'border-lavender-soft bg-violet-royal/70 text-lavender-pale'
                      : 'border-lavender-soft/20 bg-midnight-purple/70 text-dark-on-surface hover:border-lavender-soft/60'
                  }`}
                >
                  {lang === 'ar' ? hs.ar : hs.en}
                </button>
              );
            })}
          </div>

          {activeHotspot && (
            <div className="pt-gutter-sm border-t border-dark-outline-variant flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-lg text-dark-on-surface">
                {lang === 'ar' ? activeHotspot.ar : activeHotspot.en}
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                {lang === 'ar' ? activeHotspot.arDesc : activeHotspot.enDesc}
              </p>
            </div>
          )}

          <a
            href={`#/appointments?service=${service.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onClose();
              onNavigate('/appointments', `service=${service.slug}`);
            }}
            className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg rounded-full bg-gradient-to-r from-violet-royal via-violet-electric to-violet-electric text-white font-label text-label-lg hover:from-violet-electric hover:to-lavender-soft hover:text-midnight-purple transition-all duration-300"
          >
            {common.ctaAppointment}
          </a>
        </aside>
      </div>
    </div>
  );
}
