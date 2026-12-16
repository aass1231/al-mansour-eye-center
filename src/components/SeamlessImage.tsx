import { useState } from 'react';

interface SeamlessImageProps {
  src: string;
  alt?: string;
  className?: string;
  ariaHidden?: boolean;
  fallbackIcon?: string;
}

export function SeamlessImage({
  src,
  alt = '',
  className = '',
  ariaHidden = true,
  fallbackIcon = 'visibility',
}: SeamlessImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-hidden={ariaHidden}
        className={`flex items-center justify-center bg-gradient-to-br from-deep-aubergine via-midnight-purple to-violet-royal/40 ${className}`}
      >
        <span className="material-symbols-outlined text-lavender-soft/35 text-5xl">
          {fallbackIcon}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={ariaHidden}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
