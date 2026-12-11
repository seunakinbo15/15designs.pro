import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageMeta } from '../components/PageMeta';

export function CapabilitiesPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageMeta
        title={t.meta.capabilities.title}
        description={t.meta.capabilities.description}
        path="/capabilities"
      />

      {/* Editorial Header */}
      <section className="border-b border-[#E5E5E5] bg-[#FFFFFF] pt-14 pb-14 sm:pt-20 sm:pb-18">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-12">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-6 shrink-0 bg-[#FFF000]"
                />
                <p className="editorial-kicker text-[#525252]">
                  {t.capabilities.kicker}
                </p>
              </div>
            </div>

            <div className="lg:col-span-10">
              <h1 className="editorial-display text-[clamp(2.35rem,5.2vw,4.5rem)] text-[#0A0A0A]">
                {t.capabilities.headline}
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-[1.65] text-[#3F3F46]">
                {t.capabilities.intro}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed 3-Column Architectural Breakdown */}
      <section className="border-b border-[#E5E5E5] bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 divide-y divide-[#E5E5E5] border border-[#E5E5E5] lg:grid-cols-3 lg:divide-y-0 lg:divide-x">
            {t.capabilities.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="flex flex-col justify-between bg-[#FFFFFF] p-7 sm:p-10"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
                    <span className="text-xs font-black uppercase tracking-[0.14em] text-[#0A0A0A] tabular-nums">
                      {pillar.number}.
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 bg-[#FFF000] ring-1 ring-[#0A0A0A]/15"
                    />
                  </div>

                  <h2 className="mt-6 text-xl sm:text-2xl font-black leading-snug tracking-[-0.025em] text-[#0A0A0A]">
                    {pillar.title}
                  </h2>

                  <p className="mt-4 text-[0.9375rem] leading-[1.65] text-[#525252]">
                    {pillar.description}
                  </p>
                </div>

                <ul className="mt-8 space-y-3 border-t border-[#E5E5E5] pt-6">
                  {pillar.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-[0.9375rem] font-medium text-[#0A0A0A]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-[2px] w-3 shrink-0 bg-[#0A0A0A]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 9-Part Brand Engineering Identity System Grid */}
          <div className="mt-20">
            <div className="grid grid-cols-1 gap-6 border-b border-[#E5E5E5] pb-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-5">
                <p className="editorial-kicker text-[#525252]">
                  {t.capabilities.ninePartKicker}
                </p>
                <h2 className="editorial-heading mt-3 text-2xl sm:text-3xl text-[#0A0A0A]">
                  {t.capabilities.ninePartTitle}
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="text-[0.9375rem] leading-[1.65] text-[#525252]">
                  {t.capabilities.ninePartIntro}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#E5E5E5] border-x border-b border-[#E5E5E5] sm:grid-cols-3 sm:divide-y-0">
              {t.capabilities.ninePartItems.map((chapter, idx) => (
                <div
                  key={chapter.number}
                  className={`flex items-baseline justify-between gap-4 p-5 sm:p-6 ${
                    idx % 3 !== 0 ? 'sm:border-l sm:border-[#E5E5E5]' : ''
                  } ${idx >= 3 ? 'sm:border-t sm:border-[#E5E5E5]' : ''}`}
                >
                  <span className="text-xs font-black tabular-nums text-[#737373]">
                    {chapter.number}
                  </span>
                  <span className="flex-1 text-base font-bold tracking-[-0.02em] text-[#0A0A0A]">
                    {chapter.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Understated West Africa Market Entry & Compliance Desk Band */}
      <section className="bg-[#F5F5F3] py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-7 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-[#737373]">
                  {t.capabilities.marketEntryLabel}
                </p>
                <h2 className="mt-2.5 text-xl sm:text-2xl font-extrabold tracking-[-0.025em] text-[#0A0A0A]">
                  {t.capabilities.marketEntryTitle}
                </h2>
                <p className="mt-3 text-[0.9375rem] leading-[1.7] text-[#3F3F46]">
                  {t.capabilities.marketEntryCopy}
                </p>
              </div>

              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link
                  to="/contact"
                  className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 bg-[#0A0A0A] px-6 py-3 text-xs font-black uppercase tracking-[0.08em] text-[#FFFFFF] transition-colors hover:bg-[#FFF000] hover:text-[#0A0A0A] whitespace-nowrap"
                >
                  <span>{t.capabilities.marketEntryCta}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
