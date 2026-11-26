import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Briefcase } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildWhatsAppUrl } from '../data/translations';

export function AboutPage() {
  const { t } = useApp();

  return (
    <div className="flex flex-col">
      {/* Editorial Story Header */}
      <section className="border-b border-[#E4E4E7] dark:border-[#222227] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#FFF000]">
            {t.about.eyebrow}
          </p>
          <h1 className="display-headline mt-3 max-w-4xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold text-[#0E0E11] dark:text-white">
            {t.about.headline}
          </h1>
          <p className="mt-6 max-w-3xl text-lg sm:text-xl leading-relaxed text-[#0E0E11] dark:text-white/90 font-medium">
            {t.about.lead}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E4E4E7] dark:border-[#222227] pt-10 md:grid-cols-2">
            <p className="text-base leading-[1.75] text-[#52525B] dark:text-[#A1A1AA]">
              {t.about.storyParagraph1}
            </p>
            <p className="text-base leading-[1.75] text-[#52525B] dark:text-[#A1A1AA]">
              {t.about.storyParagraph2}
            </p>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="border-b border-[#E4E4E7] dark:border-[#222227] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#FFF000]">
            {t.about.principlesEyebrow}
          </p>
          <h2 className="display-headline mt-3 max-w-2xl text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold text-[#0E0E11] dark:text-white">
            {t.about.principlesHeading}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.about.principles.map((principle) => (
              <div
                key={principle.number}
                className="rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-6 sm:p-7"
              >
                <span className="font-display text-2xl font-extrabold tabular-nums text-[#0E0E11] dark:text-[#FFF000]">
                  {principle.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.025em] text-[#0E0E11] dark:text-white">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discreet Secondary Advisory Note + CTA */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Secondary Corporate Registration & Compliance Advisory Note */}
          <div className="rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-6 sm:p-8">
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] bg-[#F8F8F6] dark:bg-[#0B0B0D] text-[#0E0E11] dark:text-[#FFF000]">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-[#0E0E11] dark:text-white">
                  {t.about.advisoryTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {t.about.advisoryText}
                </p>
              </div>
            </div>
          </div>

          {/* Partner CTA */}
          <div className="flex flex-col gap-6 border-t border-[#E4E4E7] dark:border-[#222227] pt-12 md:flex-row md:items-center md:justify-between">
            <h2 className="display-headline text-2xl sm:text-3xl font-extrabold text-[#0E0E11] dark:text-white">
              {t.about.ctaHeading}
            </h2>

            <div className="flex flex-col gap-3 sm:flex-row shrink-0">
              <a
                href={buildWhatsAppUrl(t.whatsappDefaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#FFF000] px-6 py-3 text-sm font-bold text-[#0B0B0D] hover:bg-[#F2E400] transition-colors whitespace-nowrap"
              >
                <span>{t.home.bannerWhatsapp}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] px-6 py-3 text-sm font-semibold text-[#0E0E11] dark:text-white hover:border-[#0E0E11]/40 dark:hover:border-white/30 transition-colors whitespace-nowrap"
              >
                <span>{t.about.ctaButton}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
