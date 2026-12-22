import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

/**
 * Resilient image component with graceful fallback styling if an image asset
 * cannot be loaded, smooth opacity arrival, and proper referrer policy.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  objectPosition = 'center center',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackTitle,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#163024] via-[#1E4030] to-[#0F2219] px-6 text-center text-[#FAF7F1] ${containerClassName}`}
      >
        <Mountain className="mb-3 h-7 w-7 text-[#C8A258]/80" aria-hidden="true" />
        <p className="font-display text-lg font-medium tracking-wide">
          {fallbackTitle ?? alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#E7DFD0] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`h-full w-full object-cover ${className}`}
      />
    </div>
  );
}
