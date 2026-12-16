import { useEffect, useRef, useState } from 'react';
import { CLINIC_IMAGES, CLINIC_VIDEO_SOURCES } from '../data/clinicData';

interface CinematicBackdropProps {
  opacity?: number;
}

export function CinematicBackdrop({ opacity = 1 }: CinematicBackdropProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [posterError, setPosterError] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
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
    const video = videoRef.current;
    if (!video || prefersReducedMotion || videoFailed) return;

    // Ensure muted/playsInline DOM properties are set before play() for iOS Safari & Chrome autoplay policy
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const shouldPlay = opacity > 0.01 && !document.hidden;

    const attemptPlay = () => {
      if (!video || prefersReducedMotion || videoFailed || opacity <= 0.01 || document.hidden) return;
      if (!video.paused) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay blocked (e.g., iOS Low Power Mode); retry on first user interaction
        });
      }
    };

    if (shouldPlay) {
      attemptPlay();
    } else if (!video.paused) {
      video.pause();
    }

    const onUserGesture = () => attemptPlay();
    const onVisibilityChange = () => {
      if (document.hidden) {
        if (!video.paused) video.pause();
      } else if (opacity > 0.01) {
        attemptPlay();
      }
    };

    window.addEventListener('touchstart', onUserGesture, { passive: true, once: true });
    window.addEventListener('pointerdown', onUserGesture, { passive: true, once: true });
    window.addEventListener('keydown', onUserGesture, { passive: true, once: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.removeEventListener('touchstart', onUserGesture);
      window.removeEventListener('pointerdown', onUserGesture);
      window.removeEventListener('keydown', onUserGesture);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [opacity, prefersReducedMotion, videoFailed]);

  const showPoster = prefersReducedMotion || videoFailed || !videoReady;

  return (
    <div
      id="cinematic-video-backdrop"
      aria-hidden="true"
      className="fixed inset-0 w-full h-dvh z-0 pointer-events-none overflow-hidden transition-opacity duration-500"
      style={{ opacity }}
    >
      {!prefersReducedMotion && !videoFailed && (
        <video
          ref={videoRef}
          id="cinematic-bg-video"
          className="absolute inset-0 w-full h-full object-cover object-[50%_46%] sm:object-center scale-[1.03]"
          poster={CLINIC_IMAGES.videoPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
        >
          {CLINIC_VIDEO_SOURCES.map((src, idx) => (
            <source
              key={src}
              src={src}
              type="video/mp4"
              onError={
                idx === CLINIC_VIDEO_SOURCES.length - 1
                  ? () => setVideoFailed(true)
                  : undefined
              }
            />
          ))}
        </video>
      )}

      {showPoster && (
        !posterError ? (
          <img
            id="cinematic-bg-poster"
            src={CLINIC_IMAGES.videoPoster}
            alt=""
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            onError={() => setPosterError(true)}
            className="absolute inset-0 w-full h-full object-cover object-[50%_46%] sm:object-center scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-midnight-purple via-deep-aubergine to-midnight-purple" />
        )
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-dark-surface-dim/55 via-dark-surface-dim/40 to-dark-surface-dim/65" />
    </div>
  );
}
