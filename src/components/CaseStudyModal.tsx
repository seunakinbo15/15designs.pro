import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  MessageCircle,
  Play,
  X,
} from 'lucide-react';
import { PortfolioItem } from '../data/portfolioData';
import { useApp } from '../context/AppContext';
import { buildWhatsAppUrl } from '../data/translations';
import { PortfolioImage } from './PortfolioImage';

interface CaseStudyModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ item, onClose }: CaseStudyModalProps) {
  const { lang, t } = useApp();
  const [activeSlide, setActiveSlide] = useState(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setActiveSlide(0);
    setCopiedHex(null);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const slides = item.gallery?.length ? item.gallery : [item.thumbnail];
        if (slides.length > 1) {
          setActiveSlide((prev) => (prev + 1) % slides.length);
        }
      } else if (e.key === 'ArrowLeft') {
        const slides = item.gallery?.length ? item.gallery : [item.thumbnail];
        if (slides.length > 1) {
          setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  const challenge =
    lang === 'fr' && item.challenge_fr ? item.challenge_fr : item.challenge;
  const strategy =
    lang === 'fr' && item.strategy_fr ? item.strategy_fr : item.strategy;
  const summary =
    lang === 'fr' && item.summary_fr ? item.summary_fr : item.summary;
  const deliverables =
    lang === 'fr' && item.deliverables_fr?.length
      ? item.deliverables_fr
      : item.deliverables;
  const localizedCategory = t.work.filters[item.category] || item.category;

  const slides =
    item.gallery && item.gallery.length > 0 ? item.gallery : [item.thumbnail];
  const hasMultipleSlides = slides.length > 1;
  const hasYouTube = Boolean(item.youtubeId && item.youtubeId.trim().length > 0);
  const hasStrategyBreakdown = Boolean(challenge || strategy);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Clipboard fallback ignored gracefully
    }
    setCopiedHex(hex);
    setTimeout(() => {
      setCopiedHex((curr) => (curr === hex ? null : curr));
    }, 1800);
  };

  const whatsappMessage =
    lang === 'fr'
      ? `Bonjour 15Designs, j'ai consulté « ${item.title} » dans votre portfolio et je souhaite réserver un appel Stratégie & Projet pour mon entreprise.`
      : `Hello 15Designs, I saw "${item.title}" in your Work showcase and would like to book a Strategy & Project Call for my business.`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
      className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/85 p-3 sm:p-6 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-panel-enter relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[6px] border border-[#E4E4E7] dark:border-white/[0.1] bg-[#F8F8F6] dark:bg-[#09090B] text-[#0E0E11] dark:text-[#FAFAFA] shadow-2xl"
      >
        {/* Top Modal Header Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center rounded-[3px] bg-[#FFF000] px-2 py-0.5 font-display text-[11px] font-bold text-[#09090B]">
                {localizedCategory}
              </span>
              <span className="text-[#52525B] dark:text-[#A1A1AA]">
                {item.client}
              </span>
            </div>
            <h2
              id="case-study-modal-title"
              className="mt-2 font-display text-xl sm:text-2xl font-extrabold leading-tight tracking-[-0.03em] text-[#0E0E11] dark:text-[#FAFAFA]"
            >
              {item.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.work.modal.close}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-[#E4E4E7] dark:border-white/[0.08] bg-[#F8F8F6] dark:bg-[#09090B] text-[#0E0E11] dark:text-[#FAFAFA] hover:border-[#0E0E11]/40 dark:hover:border-[#FFF000] active:scale-[0.95] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-7 space-y-7">
          {/* 1. Theatre-Style 16:9 Cinema Frame for Embedded YouTube AI Commercial Videos */}
          {hasYouTube && (
            <div className="overflow-hidden rounded-[6px] border border-white/[0.12] bg-[#050507] p-1.5 sm:p-2 shadow-xl">
              <div className="flex items-center justify-between px-2.5 pb-2 pt-1 text-[11px] font-medium text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5 text-[#FAFAFA]">
                  <Film className="h-3.5 w-3.5 text-[#FFF000]" aria-hidden="true" />
                  <span>{t.work.modal.videoSlotNote}</span>
                </span>
                <span className="font-mono text-[10px] tracking-wider text-[#FFF000]">
                  16:9 HD
                </span>
              </div>
              <div className="aspect-video w-full overflow-hidden rounded-[4px] bg-black ring-1 ring-white/[0.08]">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(
                    item.youtubeId!.trim()
                  )}?rel=0&modestbranding=1`}
                  title={item.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          )}

          {/* 2. Widescreen Gallery / Image Viewer */}
          {(!hasYouTube || hasMultipleSlides) && (
            <div className="space-y-3">
              <div className="relative overflow-hidden rounded-[6px] border border-[#E4E4E7] dark:border-white/[0.08] bg-[#050507]">
                <div className="aspect-[16/10] w-full">
                  <PortfolioImage
                    src={slides[activeSlide]}
                    alt={`${item.title} — ${activeSlide + 1}`}
                    title={item.title}
                    client={item.client}
                    category={item.category}
                    brandColors={item.brandColors}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Video Indicator when AI Video item has no youtubeId yet */}
                {item.category === 'AI Videos' && !hasYouTube && (
                  <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-[4px] bg-[#09090B]/90 px-3 py-1.5 text-xs font-semibold text-[#FFF000] ring-1 ring-white/15 backdrop-blur-xs">
                    <Play
                      className="h-3.5 w-3.5 fill-current"
                      aria-hidden="true"
                    />
                    <span>{t.work.modal.videoSlotNote}</span>
                  </div>
                )}

                {/* Prev / Next Controls for multi-slide galleries */}
                {hasMultipleSlides && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide(
                          (prev) => (prev - 1 + slides.length) % slides.length
                        )
                      }
                      aria-label={t.work.modal.prevSlide}
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-[#09090B]/80 text-[#FAFAFA] ring-1 ring-white/20 backdrop-blur-xs hover:bg-[#FFF000] hover:text-[#09090B] active:scale-[0.95] transition-all cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) => (prev + 1) % slides.length)
                      }
                      aria-label={t.work.modal.nextSlide}
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-[#09090B]/80 text-[#FAFAFA] ring-1 ring-white/20 backdrop-blur-xs hover:bg-[#FFF000] hover:text-[#09090B] active:scale-[0.95] transition-all cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>

                    <div className="pointer-events-none absolute bottom-3 right-3 rounded-[4px] bg-[#09090B]/85 px-2.5 py-1 font-display text-xs font-bold tabular-nums text-[#FAFAFA] ring-1 ring-white/15">
                      {activeSlide + 1} / {slides.length}
                    </div>
                  </>
                )}
              </div>

              {/* Horizontally Scrollable Slide Strip */}
              {hasMultipleSlides && (
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  {slides.map((slideSrc, idx) => {
                    const isCurrent = idx === activeSlide;
                    return (
                      <button
                        key={`${slideSrc}-${idx}`}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`${t.work.modal.slideLabel} ${idx + 1}`}
                        aria-current={isCurrent ? 'true' : undefined}
                        className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-[4px] border transition-all cursor-pointer ${
                          isCurrent
                            ? 'border-[#0E0E11] dark:border-[#FFF000] ring-2 ring-[#FFF000]/60'
                            : 'border-[#E4E4E7] dark:border-white/[0.08] opacity-65 hover:opacity-100'
                        }`}
                      >
                        <PortfolioImage
                          src={slideSrc}
                          alt={`${item.title} thumbnail ${idx + 1}`}
                          title={`${idx + 1}`}
                          category={item.category}
                          brandColors={item.brandColors}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 3. Structured Strategy Breakdown: Challenge, Creative Strategy & Execution Summary */}
          <div className="space-y-5">
            {hasStrategyBreakdown && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {challenge && (
                  <div className="rounded-[6px] border border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] p-5">
                    <h3 className="font-display text-xs font-bold text-[#52525B] dark:text-[#FFF000]">
                      01. {t.work.modal.challenge}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#0E0E11] dark:text-[#FAFAFA]/90">
                      {challenge}
                    </p>
                  </div>
                )}

                {strategy && (
                  <div className="rounded-[6px] border border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] p-5">
                    <h3 className="font-display text-xs font-bold text-[#52525B] dark:text-[#FFF000]">
                      02. {t.work.modal.strategy}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#0E0E11] dark:text-[#FAFAFA]/90">
                      {strategy}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-2xl">
                <h3 className="font-display text-xs font-bold text-[#52525B] dark:text-[#A1A1AA]">
                  {hasStrategyBreakdown
                    ? `03. ${t.work.modal.executionSummary}`
                    : t.work.modal.overview}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#0E0E11] dark:text-[#FAFAFA]/90">
                  {summary}
                </p>
              </div>

              {item.liveUrl && (
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sweep group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[4px] border border-[#0E0E11] dark:border-[#FFF000] bg-transparent px-5 py-2.5 text-sm font-bold text-[#0E0E11] dark:text-[#FFF000] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
                >
                  <span>{t.work.modal.visitLiveSite}</span>
                  <ExternalLink
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </div>

          {/* 4. Deliverables & Brand Colour Swatches */}
          <div className="grid grid-cols-1 gap-6 border-t border-[#E4E4E7] dark:border-white/[0.08] pt-6 md:grid-cols-12">
            <div
              className={
                item.brandColors && item.brandColors.length > 0
                  ? 'md:col-span-7'
                  : 'md:col-span-12'
              }
            >
              <h3 className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                {t.work.modal.deliverables}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {deliverables.map((del) => (
                  <li
                    key={del}
                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] px-3 py-1.5 text-xs font-medium text-[#0E0E11] dark:text-[#FAFAFA]"
                  >
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-[#0E0E11] dark:text-[#FFF000]"
                      aria-hidden="true"
                    />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            {item.brandColors && item.brandColors.length > 0 && (
              <div className="md:col-span-5">
                <h3 className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                  {t.work.modal.brandPalette}
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {item.brandColors.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => handleCopyHex(hex)}
                      title={t.work.modal.copyHex}
                      className="flex min-h-[44px] items-center gap-2.5 rounded-[4px] border border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] px-2.5 py-2 text-left transition-colors hover:border-[#0E0E11]/40 dark:hover:border-[#FFF000]/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: hex }}
                        className="h-6 w-6 shrink-0 rounded-[3px] ring-1 ring-black/15 dark:ring-white/20"
                      />
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#0E0E11] dark:text-[#FAFAFA]">
                        {copiedHex === hex ? t.contact.emailCopied : hex}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Bottom CTA Footer */}
        <div className="flex flex-col gap-3 border-t border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="text-xs sm:text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]">
            {t.work.modal.ctaPrompt}
          </p>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center shrink-0">
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#FFF000] px-5 py-2.5 text-sm font-bold text-[#09090B] hover:bg-[#F2E400] hover:scale-[1.015] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FFF000] dark:focus-visible:ring-offset-[#121215]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.work.modal.startSimilar}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <Link
              to="/contact"
              onClick={onClose}
              className="btn-sweep inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-[4px] border border-[#E4E4E7] dark:border-white/[0.1] px-4 py-2.5 text-sm font-semibold text-[#0E0E11] dark:text-[#FAFAFA] transition-colors whitespace-nowrap"
            >
              {t.nav.contact}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
