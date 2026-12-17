import { useEffect, useState } from 'react';
import { CLINIC_IMAGES } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';

interface CinematicIntroLoaderProps {
  isContentReady: boolean;
  onComplete: () => void;
}

const INTRO_MIN_DURATION_MS = 3000;
const INTRO_FAILSAFE_MAX_MS = 14000;

export function CinematicIntroLoader({
  isContentReady,
  onComplete,
}: CinematicIntroLoaderProps) {
  const { lang, common } = useLanguage();
  const [entered, setEntered] = useState(false);
  const [minElapsed, setMinElapsed] = useState(false);
  const [failsafeElapsed, setFailsafeElapsed] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    setPrefersReducedMotion(mq.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    return undefined;
  }, []);

  useEffect(() => {
    const enterRaf = window.requestAnimationFrame(() => {
      setEntered(true);
    });

    const minTimer = window.setTimeout(() => {
      setMinElapsed(true);
    }, INTRO_MIN_DURATION_MS);

    const failsafeTimer = window.setTimeout(() => {
      setFailsafeElapsed(true);
    }, INTRO_FAILSAFE_MAX_MS);

    return () => {
      window.cancelAnimationFrame(enterRaf);
      window.clearTimeout(minTimer);
      window.clearTimeout(failsafeTimer);
    };
  }, []);

  useEffect(() => {
    if (!exiting && minElapsed && (isContentReady || failsafeElapsed)) {
      setExiting(true);
    }
  }, [exiting, minElapsed, isContentReady, failsafeElapsed]);

  useEffect(() => {
    if (!exiting) return;
    const fadeOutMs = prefersReducedMotion ? 220 : 650;
    const exitTimer = window.setTimeout(() => {
      onComplete();
    }, fadeOutMs);

    return () => window.clearTimeout(exitTimer);
  }, [exiting, prefersReducedMotion, onComplete]);

  const srStatus =
    lang === 'ar'
      ? 'جارٍ تحميل مركز المنصور التخصصي لطب وجراحة العيون'
      : 'Loading Al Mansour Specialized Eye Center';

  return (
    <div
      id="cinematic-intro-loader"
      role="status"
      aria-live="polite"
      aria-busy={!exiting}
      className={`fixed inset-0 z-[100] flex items-center justify-center intro-backdrop transition-opacity ease-out ${
        prefersReducedMotion ? 'duration-200' : 'duration-[650ms]'
      } ${exiting ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'}`}
    >
      <span className="sr-only">{srStatus}</span>

      <div className="relative flex flex-col items-center justify-center px-6">
        <div className="relative flex items-center justify-center w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64">
          {/* Soft ambient purple halo behind official logo */}
          <div
            aria-hidden="true"
            className="intro-aura absolute inset-3 rounded-full pointer-events-none"
          />

          {/* Subtle hairline circular frame */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-lavender-soft/15 pointer-events-none"
          />

          {/* Minimal orbital lavender light arc */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="intro-orbit absolute inset-0 w-full h-full pointer-events-none"
          >
            <defs>
              <linearGradient id="introArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#B69AE8" stopOpacity="0" />
                <stop offset="55%" stopColor="#B69AE8" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#8052C8" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            <circle
              cx="60"
              cy="60"
              r="58.5"
              fill="none"
              stroke="url(#introArcGrad)"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeDasharray="105 265"
            />
          </svg>

          {/* Official Al Mansour Eye Center logo (unmodified original asset) */}
          <div
            className={`relative z-10 flex items-center justify-center transition-all ease-[cubic-bezier(0.16,1,0.3,1)] ${
              prefersReducedMotion ? 'duration-200' : 'duration-[850ms]'
            } ${
              entered
                ? 'opacity-100 scale-100'
                : prefersReducedMotion
                ? 'opacity-0 scale-100'
                : 'opacity-0 scale-95'
            }`}
          >
            {!logoFailed ? (
              <img
                src={CLINIC_IMAGES.logo}
                alt={common.fullCenterName}
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                draggable={false}
                onError={() => setLogoFailed(true)}
                className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 object-contain select-none drop-shadow-[0_0_24px_rgba(182,154,232,0.28)]"
              />
            ) : (
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-lavender-pale text-6xl"
              >
                visibility
              </span>
            )}
          </div>
        </div>

        {/* Subtle minimalist purple/lavender progress bar beneath logo */}
        <div
          aria-hidden="true"
          className="mt-5 sm:mt-7 w-28 sm:w-36 h-[2px] rounded-full bg-violet-royal/30 overflow-hidden"
        >
          <div
            className={`w-full h-full rounded-full bg-gradient-to-r from-violet-electric via-lavender-soft to-violet-electric ${
              minElapsed ? 'intro-bar-holding' : 'intro-bar-fill'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
