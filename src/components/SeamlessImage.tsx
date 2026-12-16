import { useEffect, useState } from 'react';

interface SeamlessImageProps {
  src: string;
  alt?: string;
  className?: string;
  ariaHidden?: boolean;
  fallbackIcon?: string;
  priority?: boolean;
}

export function SeamlessImage({
  src,
  alt = '',
  className = '',
  ariaHidden = true,
  fallbackIcon = 'visibility',
  priority = false,
}: SeamlessImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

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
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      draggable={false}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
