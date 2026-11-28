import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildWhatsAppUrl, CONTACT_EMAIL } from '../data/translations';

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
      <section className="border-b border-[#E4E4E7] dark:border-[#222227] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#FFF000]">
            {t.services.eyebrow}
          </p>
          <h1 className="display-headline mt-3 max-w-3xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold text-[#0E0E11] dark:text-white">
            {t.services.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {t.services.intro}
          </p>

          {/* Top Quick Action Bar */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={buildWhatsAppUrl(t.whatsappDefaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#FFF000] px-6 py-3 text-sm font-bold text-[#0B0B0D] hover:bg-[#F2E400] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.home.bannerWhatsapp}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] px-5 py-3 text-sm font-semibold text-[#0E0E11] dark:text-white hover:border-[#0E0E11]/40 dark:hover:border-white/30 transition-colors whitespace-nowrap"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{t.services.ctaEmail}</span>
            </a>
            <Link
              to="/work"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 px-3 py-3 text-sm font-bold text-[#0E0E11] dark:text-[#FFF000] hover:opacity-80 transition-opacity whitespace-nowrap"
            >
              <span>{t.services.ctaWorkLink}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Four Core Pipeline Stages */}
      <section className="border-b border-[#E4E4E7] dark:border-[#222227]">
        <div className="mx-auto max-w-6xl divide-y divide-[#E4E4E7] dark:divide-[#222227] px-4 sm:px-6 lg:px-8">
          {t.pillars.map((pillar) => (
            <article
              key={pillar.slug}
              className="grid grid-cols-1 gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12"
            >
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

                <h2 className="display-headline mt-3 text-[clamp(1.5rem,2.75vw,2.25rem)] font-extrabold text-[#0E0E11] dark:text-white">
                  {pillar.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {pillar.shortDesc}
                </p>

                <div className="mt-6 border-t border-[#E4E4E7] dark:border-[#222227] pt-5">
                  <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                    {t.services.outcomeLabel}
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold text-[#0E0E11] dark:text-white">
                    {pillar.outcome}
                  </p>
                </div>
              </div>

              {/* Right Deliverables Column */}
              <div className="flex flex-col justify-between rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-6 sm:p-8 lg:col-span-7">
                <div>
                  <h3 className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                    {t.services.deliverablesLabel}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {pillar.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-[0.9375rem] text-[#0E0E11] dark:text-white"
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

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4E7] dark:border-[#222227] pt-5">
                  <a
                    href={buildServiceWhatsApp(pillar.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#0E0E11] dark:text-[#FFF000] hover:opacity-80 transition-opacity"
                  >
                    <span>{t.services.discussService}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <Link
                    to="/work"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E11] dark:hover:text-white transition-colors"
                  >
                    <span>{t.services.ctaWorkLink}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3-Step Execution Process */}
      <section className="border-b border-[#E4E4E7] dark:border-[#222227] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#FFF000]">
            {t.services.processEyebrow}
          </p>
          <h2 className="display-headline mt-3 max-w-2xl text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold text-[#0E0E11] dark:text-white">
            {t.services.processHeading}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.services.processSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-6 sm:p-7"
              >
                <span className="font-display text-2xl font-extrabold tabular-nums text-[#0E0E11] dark:text-[#FFF000]">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.025em] text-[#0E0E11] dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA (WhatsApp + Email + Work Page Link) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[6px] border border-[#222227] bg-[#0E0E11] dark:bg-[#141417] p-6 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-[#FFF000]"
            />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 className="display-headline text-2xl sm:text-3xl font-extrabold text-white">
                  {t.services.ctaHeading}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                  {t.services.ctaCopy}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap shrink-0">
                <a
                  href={buildWhatsAppUrl(t.whatsappDefaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#FFF000] px-6 py-3 text-sm font-bold text-[#0B0B0D] hover:bg-[#F2E400] transition-colors whitespace-nowrap"
                >
                  <span>{t.home.bannerWhatsapp}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-white/50 transition-colors whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
                <Link
                  to="/work"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-[#FFF000] hover:text-[#FFF000] transition-colors whitespace-nowrap"
                >
                  <span>{t.services.ctaWorkLink}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
