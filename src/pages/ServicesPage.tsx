import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildWhatsAppUrl, CONTACT_EMAIL } from '../data/translations';
import { Reveal } from '../components/Reveal';
import { Magnetic } from '../components/Magnetic';

export function ServicesPage() {
  const { lang, t } = useApp();

  const buildServiceWhatsApp = (serviceTitle: string) => {
    const message =
      lang === 'fr'
        ? `Bonjour 15Designs, je souhaite discuter de votre service « ${serviceTitle} » pour mon entreprise.`
        : `Hello 15Designs, I would like to discuss your "${serviceTitle}" service for my business.`;
    return buildWhatsAppUrl(message);
  };

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="relative overflow-hidden border-b border-[#E4E4E7] dark:border-white/[0.08] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ambient-glow-hero opacity-75"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="hero-fade-rise text-xs font-semibold text-[#52525B] dark:text-[#FFF000]">
            {t.services.eyebrow}
          </p>
          <h1 className="font-archivo-black mt-3 max-w-3xl text-[clamp(2.25rem,5vw,4rem)] text-[#0E0E11] dark:text-[#FAFAFA]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-mask-line">{t.services.headline}</span>
            </span>
          </h1>
          <p
            className="hero-fade-rise mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#52525B] dark:text-[#A1A1AA]"
            style={{ animationDelay: '120ms' }}
          >
            {t.services.intro}
          </p>

          {/* Top Quick Action Bar */}
          <div
            className="hero-fade-rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            style={{ animationDelay: '180ms' }}
          >
            <Magnetic className="w-full sm:w-auto">
              <a
                href={buildWhatsAppUrl(t.whatsappDefaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#FFF000] px-6 py-3 text-sm font-bold text-[#09090B] hover:bg-[#F5E800] hover:scale-[1.015] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FFF000] dark:focus-visible:ring-offset-[#09090B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.services.ctaStrategyButton}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </Magnetic>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="btn-sweep inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-[#E4E4E7] dark:border-white/[0.12] bg-white dark:bg-[#121215] px-5 py-3 text-sm font-semibold text-[#0E0E11] dark:text-[#FAFAFA] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{t.services.ctaEmail}</span>
            </a>
            <Link
              to="/work"
              className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 px-3 py-3 text-sm font-bold text-[#0E0E11] dark:text-[#FFF000] hover:opacity-85 transition-opacity whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000] rounded-sm"
            >
              <span>{t.services.ctaWorkLink}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Four Core Pipeline Stages */}
      <section className="border-b border-[#E4E4E7] dark:border-white/[0.08]">
        <div className="mx-auto max-w-6xl divide-y divide-[#E4E4E7] dark:divide-white/[0.08] px-4 sm:px-6 lg:px-8">
          {t.pillars.map((pillar, idx) => (
            <Reveal key={pillar.slug} delay={idx * 45}>
              <article className="grid grid-cols-1 gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12">
                {/* Left Narrative Column */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2.5 text-xs font-semibold">
                    <span className="font-display text-sm font-extrabold tabular-nums text-[#0E0E11] dark:text-[#FFF000]">
                      {pillar.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[#52525B] dark:text-[#A1A1AA]"
                    >
                      ·
                    </span>
                    <span className="text-[#52525B] dark:text-[#A1A1AA]">
                      {pillar.stage}
                    </span>
                  </div>

                  <h2 className="display-headline mt-3 text-[clamp(1.5rem,2.75vw,2.25rem)] font-extrabold text-[#0E0E11] dark:text-[#FAFAFA]">
                    {pillar.title}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {pillar.shortDesc}
                  </p>

                  <div className="mt-6 border-t border-[#E4E4E7] dark:border-white/[0.08] pt-5">
                    <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                      {t.services.outcomeLabel}
                    </p>
                    <p className="mt-1.5 font-display text-base font-bold text-[#0E0E11] dark:text-[#FAFAFA]">
                      {pillar.outcome}
                    </p>
                  </div>
                </div>

                {/* Right Deliverables Column */}
                <div className="flex flex-col justify-between rounded-[6px] border border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 lg:col-span-7 transition-colors duration-300 hover:border-[#0E0E11]/25 dark:hover:border-white/[0.16]">
                  <div>
                    <h3 className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                      {t.services.deliverablesLabel}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {pillar.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm sm:text-[0.9375rem] text-[#0E0E11] dark:text-[#FAFAFA]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0E0E11] dark:text-[#FFF000]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4E7] dark:border-white/[0.08] pt-5">
                    <a
                      href={buildServiceWhatsApp(pillar.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#0E0E11] dark:text-[#FFF000] hover:opacity-85 transition-opacity"
                    >
                      <span>{t.services.discussService}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>

                    <Link
                      to="/work"
                      className="group inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E11] dark:hover:text-[#FAFAFA] transition-colors"
                    >
                      <span>{t.services.ctaWorkLink}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3-Step Execution Process */}
      <section className="border-b border-[#E4E4E7] dark:border-white/[0.08] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold text-[#52525B] dark:text-[#FFF000]">
              {t.services.processEyebrow}
            </p>
            <h2 className="display-headline mt-3 max-w-2xl text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold text-[#0E0E11] dark:text-[#FAFAFA]">
              {t.services.processHeading}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.services.processSteps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 80} className="flex">
                <div className="flex-1 rounded-[6px] border border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-7 transition-colors duration-300 hover:border-[#0E0E11]/30 dark:hover:border-[#FFF000]/45">
                  <span className="font-display text-2xl font-extrabold tabular-nums text-[#0E0E11] dark:text-[#FFF000]">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.025em] text-[#0E0E11] dark:text-[#FAFAFA]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA (WhatsApp + Email + Work Page Link) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[6px] border border-[#222227] dark:border-white/[0.08] bg-[#09090B] dark:bg-[#121215] p-6 sm:p-10 lg:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ambient-glow-cta"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-[#FFF000]"
              />
              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold text-[#FFF000]">
                    {t.services.ctaEyebrow}
                  </p>
                  <h2 className="font-archivo-black mt-2.5 text-2xl sm:text-3xl text-[#FAFAFA]">
                    {t.services.ctaHeading}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                    {t.services.ctaCopy}
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap shrink-0">
                  <Magnetic className="w-full sm:w-auto">
                    <a
                      href={buildWhatsAppUrl(t.whatsappDefaultMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#FFF000] px-6 py-3 text-sm font-bold text-[#09090B] hover:bg-[#F5E800] hover:scale-[1.015] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FFF000] focus-visible:ring-offset-[#09090B]"
                    >
                      <span>{t.services.ctaStrategyButton}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </Magnetic>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="btn-sweep inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-white/20 px-5 py-3 text-sm font-semibold text-[#FAFAFA] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                  <Link
                    to="/work"
                    className="btn-sweep group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-white/20 px-5 py-3 text-sm font-semibold text-[#FAFAFA] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
                  >
                    <span>{t.services.ctaWorkLink}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
