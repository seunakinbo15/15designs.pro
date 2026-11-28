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
      className="group flex flex-col overflow-hidden rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E0E11]/35 dark:hover:border-[#FFF000]/55 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
    >
      {/* 16:9 Preview Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#141417]">
        <PortfolioImage
          src={item.thumbnail}
          alt={item.title}
          title={item.title}
          client={item.client}
          category={item.category}
          brandColors={item.brandColors}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />

        {/* Prominent Play Badge on AI Videos Cards */}
        {isVideo && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0B0B0D]/20 transition-colors group-hover:bg-[#0B0B0D]/30">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-[4px] bg-[#FFF000] text-[#0B0B0D] shadow-lg transition-transform duration-200 group-hover:scale-105">
              <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
            </span>
          </div>
        )}

        {/* Live Site indicator badge on Websites */}
        {item.liveUrl && !isVideo && (
          <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-[4px] bg-[#0B0B0D]/80 px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ring-white/15">
            <span>{t.work.liveBadge}</span>
            <ExternalLink className="h-3 w-3 text-[#FFF000]" aria-hidden="true" />
          </span>
        )}
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {/* Clean Category Metadata */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold">
            <span className="text-[#0E0E11] dark:text-[#FFF000]">
              {localizedCategory}
            </span>
            <span
              aria-hidden="true"
              className="text-[#52525B] dark:text-[#A1A1AA]"
            >
              ·
            </span>
            <span className="font-medium text-[#52525B] dark:text-[#A1A1AA]">
              {item.client}
            </span>
          </div>

          {/* Project Title */}
          <h3 className="mt-2.5 font-display text-lg sm:text-xl font-bold leading-snug tracking-[-0.03em] text-[#0E0E11] dark:text-white group-hover:text-[#0E0E11] dark:group-hover:text-[#FFF000] transition-colors">
            {item.title}
          </h3>

          {/* 2-Line Excerpt */}
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {summary}
          </p>
        </div>

        {/* Footer Action Affordance */}
        <div className="mt-5 flex items-center justify-between border-t border-[#E4E4E7] dark:border-[#222227] pt-4 text-xs font-semibold text-[#0E0E11] dark:text-white">
          <span className="inline-flex items-center gap-1.5">
            <span>{t.work.viewCaseStudy}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
