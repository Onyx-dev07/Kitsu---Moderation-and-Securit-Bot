interface KitsuMarkProps {
  className?: string;
}

/**
 * Transparent Kitsu logo mark rendered from the processed brand asset.
 */
export function KitsuMark({ className = 'w-6 h-6' }: KitsuMarkProps) {
  return (
    <img
      src="/assets/kitsu-logo.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`object-contain select-none ${className}`}
    />
  );
}
