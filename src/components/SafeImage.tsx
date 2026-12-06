import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  eager?: boolean;
}

/**
 * Resilient image component with graceful architectural fallback.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Kitsu',
  eager = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[#1E1E1E] border border-[#373532] text-[#A5A19B] ${className}`}
      >
        <span className="font-display text-lg font-semibold text-[#E9A16B]">K</span>
        <span className="text-xs tracking-wide">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
