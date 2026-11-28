import { UtensilsCrossed } from 'lucide-react';
import { memo, useEffect, useState } from 'react';

interface MenuImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export const MenuImage = memo(function MenuImage({
  src,
  alt,
  className = '',
  priority = false,
}: MenuImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2ECE1] via-[#E9DFCF] to-[#DFD1BC] text-[#675B52] p-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full bg-[#FAF7F2]/85 border border-[#D8CBB8] flex items-center justify-center mb-3">
          <UtensilsCrossed className="w-5 h-5 text-[#C43121]" aria-hidden="true" />
        </div>
        <span className="font-display text-sm font-semibold text-[#1A1512] line-clamp-2 max-w-[180px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
});
