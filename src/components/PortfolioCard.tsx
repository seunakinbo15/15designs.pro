import { ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import { PortfolioItem } from '../data/portfolioData';
import { useApp } from '../context/AppContext';
import { PortfolioImage } from './PortfolioImage';

interface PortfolioCardProps {
  item: PortfolioItem;
  onSelect: (item: PortfolioItem) => void;
}

export function PortfolioCard({ item, onSelect }: PortfolioCardProps) {
  const { lang, t } = useApp();

  const summary =
    lang === 'fr' && item.summary_fr ? item.summary_fr : item.summary;
  const localizedCategory = t.work.filters[item.category] || item.category;
  const isVideo = item.category === 'AI Videos' || Boolean(item.youtubeId);

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[6px] border border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#0E0E11]/35 dark:hover:border-[#FFF000]/50 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
    >
      {/* Widescreen 16:10 Editorial Frame with Cinematic 700ms Zoom & Vignette */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#09090B]">
        <PortfolioImage
          src={item.thumbnail}
          alt={item.title}
          title={item.title}
          client={item.client}
          category={item.category}
          brandColors={item.brandColors}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        />

        {/* Measured Dark Gradient Legibility Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Crisp #FFF000 Category Tag over Vignette */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-[3px] bg-[#FFF000] px-2.5 py-1 font-display text-[11px] font-bold tracking-[0.01em] text-[#09090B]">
            {localizedCategory}
          </span>

          {item.liveUrl && !isVideo && (
            <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#09090B]/85 px-2.5 py-1 text-[11px] font-semibold text-[#FAFAFA] ring-1 ring-white/15 backdrop-blur-xs">
              <span>{t.work.liveBadge}</span>
              <ExternalLink
                className="h-3 w-3 text-[#FFF000]"
                aria-hidden="true"
              />
            </span>
          )}
        </div>

        {/* Prominent Cinema Play Badge on AI Videos Cards */}
        {isVideo && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-[4px] bg-[#FFF000] text-[#09090B] shadow-xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
              <Play
                className="h-5 w-5 fill-current ml-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        )}
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
            {item.client}
          </p>

          <h3 className="mt-2 font-display text-lg sm:text-xl font-bold leading-snug tracking-[-0.03em] text-[#0E0E11] dark:text-[#FAFAFA] group-hover:text-[#0E0E11] dark:group-hover:text-[#FFF000] transition-colors duration-200">
            {item.title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {summary}
          </p>
        </div>

        {/* Footer Action Affordance */}
        <div className="mt-5 flex items-center justify-between border-t border-[#E4E4E7] dark:border-white/[0.08] pt-4 text-xs font-semibold text-[#0E0E11] dark:text-[#FAFAFA]">
          <span className="inline-flex items-center gap-1.5">
            <span>{t.work.viewCaseStudy}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[#0E0E11] dark:text-[#FFF000] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>

          {item.brandColors && item.brandColors.length > 0 && (
            <span className="flex items-center gap-1" aria-hidden="true">
              {item.brandColors.slice(0, 4).map((hex) => (
                <span
                  key={hex}
                  style={{ backgroundColor: hex }}
                  className="h-2.5 w-2.5 rounded-[2px] ring-1 ring-black/15 dark:ring-white/25"
                />
              ))}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
