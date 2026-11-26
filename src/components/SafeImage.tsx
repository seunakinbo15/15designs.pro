import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EBEBE8] dark:bg-[#1A1A1F] text-[#52525B] dark:text-[#A1A1AA] p-6 text-center ${className}`}
      >
        <img
          src="/assets/aistudio/1_f63e5695.svg"
          alt=""
          aria-hidden="true"
          className="h-8 w-8 mb-3 opacity-80"
        />
        <span className="font-display text-sm font-bold tracking-tight text-[#0E0E11] dark:text-white">
          {fallbackLabel || alt}
        </span>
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
