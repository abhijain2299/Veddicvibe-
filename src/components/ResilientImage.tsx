import { useState } from 'react';
import { Sun } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'eager',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EAE5DC] text-[#56524B] p-6 text-center ${className}`}
      >
        <Sun className="w-7 h-7 stroke-[1.25] text-[#A35212] mb-3" aria-hidden="true" />
        <p className="font-display text-lg text-[#171614] leading-snug max-w-[24ch]">
          {fallbackLabel ?? alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
