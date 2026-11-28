import { useEffect, useState } from 'react';
import { Film, Globe, Image as ImageIcon } from 'lucide-react';
import { PortfolioCategory } from '../data/portfolioData';

interface PortfolioImageProps {
  src: string;
  alt: string;
  title: string;
  client?: string;
  category?: PortfolioCategory;
  brandColors?: string[];
  className?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Renders local `/portfolio/...` images cleanly and gracefully falls back to an
 * intentional architectural preview plate if the local image file has not been
 * uploaded to `public/portfolio/` yet.
 */
export function PortfolioImage({
  src,
  alt,
  title,
  client,
  category,
  brandColors,
  className = '',
  loading = 'lazy',
}: PortfolioImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    const primarySwatch = brandColors?.[0] || '#141417';
    const accentSwatch = brandColors?.[1] || '#FFF000';
    const isVeryDarkBg =
      primarySwatch.toLowerCase() === '#060425' ||
      primarySwatch.toLowerCase() === '#0b0b0d' ||
      primarySwatch.toLowerCase() === '#0e0e11' ||
      primarySwatch.toLowerCase() === '#141417';

    return (
      <div
        role="img"
        aria-label={alt}
        style={{
          backgroundColor: isVeryDarkBg ? primarySwatch : '#141417',
        }}
        className={`relative flex flex-col justify-between overflow-hidden p-5 sm:p-6 text-white select-none ${className}`}
      >
        {/* Subtle architectural grid lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundSize: '32px 32px',
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)',
          }}
        />

        {/* Top accent strip */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{ backgroundColor: accentSwatch }}
        />

        {/* Top Row: Category & Icon */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="font-display text-[11px] font-bold tracking-[0.04em] uppercase text-white/75">
            {category || '15Designs'}
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-white/10 text-[#FFF000]">
            {category === 'AI Videos' ? (
              <Film className="h-4 w-4" aria-hidden="true" />
            ) : category === 'Websites' ? (
              <Globe className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ImageIcon className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
        </div>

        {/* Center / Bottom Editorial Label */}
        <div className="relative z-10 mt-auto pt-4">
          {client && (
            <p className="text-[11px] font-medium text-white/65">{client}</p>
          )}
          <p className="mt-1 font-display text-base sm:text-lg font-extrabold leading-tight tracking-[-0.03em] text-white line-clamp-2">
            {title}
          </p>

          {brandColors && brandColors.length > 0 && (
            <div className="mt-3 flex items-center gap-1.5">
              {brandColors.map((hex) => (
                <span
                  key={hex}
                  title={hex}
                  style={{ backgroundColor: hex }}
                  className="h-3.5 w-6 rounded-[2px] ring-1 ring-white/25"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={960}
      height={540}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
