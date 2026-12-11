import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Briefcase } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildWhatsAppUrl } from '../data/translations';
import { Reveal } from '../components/Reveal';
import { Magnetic } from '../components/Magnetic';

export function AboutPage() {
  const { t } = useApp();

  return (
    <div className="flex flex-col">
      {/* Editorial Story Header */}
      <section className="relative overflow-hidden border-b border-[#E4E4E7] dark:border-white/[0.08] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ambient-glow-hero opacity-70"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="hero-fade-rise text-xs font-semibold text-[#52525B] dark:text-[#FFF000]">
            {t.about.eyebrow}
          </p>
          <h1 className="font-archivo-black mt-3 max-w-4xl text-[clamp(2.25rem,5vw,4rem)] text-[#0E0E11] dark:text-[#FAFAFA]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-mask-line">{t.about.headline}</span>
            </span>
          </h1>
          <p
            className="hero-fade-rise mt-6 max-w-3xl text-lg sm:text-xl leading-relaxed text-[#0E0E11] dark:text-[#FAFAFA]/90 font-medium"
            style={{ animationDelay: '120ms' }}
          >
            {t.about.lead}
          </p>

          <div
            className="hero-fade-rise mt-10 grid grid-cols-1 gap-8 border-t border-[#E4E4E7] dark:border-white/[0.08] pt-10 md:grid-cols-2"
            style={{ animationDelay: '180ms' }}
          >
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
      <section className="border-b border-[#E4E4E7] dark:border-white/[0.08] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold text-[#52525B] dark:text-[#FFF000]">
              {t.about.principlesEyebrow}
            </p>
            <h2 className="display-headline mt-3 max-w-2xl text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold text-[#0E0E11] dark:text-[#FAFAFA]">
              {t.about.principlesHeading}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.about.principles.map((principle, idx) => (
              <Reveal key={principle.number} delay={idx * 80} className="flex">
                <div className="flex-1 rounded-[6px] border border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-7 transition-colors duration-300 hover:border-[#0E0E11]/30 dark:hover:border-[#FFF000]/45">
                  <span className="font-display text-2xl font-extrabold tabular-nums text-[#0E0E11] dark:text-[#FFF000]">
                    {principle.number}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.025em] text-[#0E0E11] dark:text-[#FAFAFA]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {principle.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Discreet Secondary Advisory Note + CTA */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Secondary Corporate Registration & Compliance Advisory Note */}
          <Reveal>
            <div className="rounded-[6px] border border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8">
              <div className="flex items-start gap-4 max-w-3xl">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#E4E4E7] dark:border-white/[0.08] bg-[#F8F8F6] dark:bg-[#09090B] text-[#0E0E11] dark:text-[#FFF000]">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[#0E0E11] dark:text-[#FAFAFA]">
                    {t.about.advisoryTitle}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {t.about.advisoryText}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Partner CTA */}
          <Reveal delay={80}>
            <div className="flex flex-col gap-6 border-t border-[#E4E4E7] dark:border-white/[0.08] pt-12 md:flex-row md:items-center md:justify-between">
              <h2 className="display-headline text-2xl sm:text-3xl font-extrabold text-[#0E0E11] dark:text-[#FAFAFA]">
                {t.about.ctaHeading}
              </h2>

              <div className="flex flex-col gap-3 sm:flex-row shrink-0">
                <Magnetic className="w-full sm:w-auto">
                  <a
                    href={buildWhatsAppUrl(t.whatsappDefaultMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#FFF000] px-6 py-3 text-sm font-bold text-[#09090B] hover:bg-[#F5E800] hover:scale-[1.015] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FFF000] dark:focus-visible:ring-offset-[#09090B]"
                  >
                    <span>{t.home.bannerWhatsapp}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>
                <Link
                  to="/contact"
                  className="btn-sweep group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-[#E4E4E7] dark:border-white/[0.12] bg-white dark:bg-[#121215] px-6 py-3 text-sm font-semibold text-[#0E0E11] dark:text-[#FAFAFA] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
                >
                  <span>{t.about.ctaButton}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
