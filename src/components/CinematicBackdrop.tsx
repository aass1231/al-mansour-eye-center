import { useState } from 'react';
import { CLINIC_IMAGES } from '../data/clinicData';

interface CinematicBackdropProps {
  opacity?: number;
}

export function CinematicBackdrop({ opacity = 1 }: CinematicBackdropProps) {
  const [posterError, setPosterError] = useState(false);

  return (
    <div
      id="cinematic-video-backdrop"
      aria-hidden="true"
      className="fixed inset-0 w-full h-dvh z-0 pointer-events-none overflow-hidden transition-opacity duration-500"
      style={{ opacity }}
    >
      {!posterError ? (
        <img
          src={CLINIC_IMAGES.videoPoster}
          alt=""
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          onError={() => setPosterError(true)}
          className="w-full h-full object-cover object-[50%_46%] sm:object-center scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-midnight-purple via-deep-aubergine to-midnight-purple" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-surface-dim/55 via-dark-surface-dim/40 to-dark-surface-dim/65" />
    </div>
  );
}
