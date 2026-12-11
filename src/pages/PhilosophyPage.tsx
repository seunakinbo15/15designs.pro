import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageMeta } from '../components/PageMeta';

// Replace /public/images/seun-akinbo.jpg with your own photo anytime to update this portrait.
const FOUNDER_PORTRAIT_SRC = '/images/seun-akinbo.jpg';

export function PhilosophyPage() {
  const { t } = useLanguage();
  const [portraitError, setPortraitError] = useState(false);

  return (
    <>
      <PageMeta
        title={t.meta.philosophy.title}
        description={t.meta.philosophy.description}
        path="/philosophy"
      />

      {/* Editorial Statement Header */}
      <section className="border-b border-[#E5E5E5] bg-[#FFFFFF] pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-12">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-6 shrink-0 bg-[#FFF000]"
                />
                <p className="editorial-kicker text-[#525252]">
                  {t.philosophy.kicker}
                </p>
              </div>
            </div>

            <div className="lg:col-span-11">
              <h1 className="editorial-display text-[clamp(2.35rem,5.4vw,4.75rem)] text-[#0A0A0A]">
                {t.philosophy.headline}
              </h1>
            </div>

            <div className="border-t border-[#E5E5E5] pt-8 lg:col-span-8 lg:col-start-5">
              <p className="text-xl sm:text-2xl font-semibold leading-[1.5] tracking-[-0.015em] text-[#0A0A0A]">
                {t.philosophy.essayLead}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Methodology Essay */}
      <section className="border-b border-[#E5E5E5] bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
            {t.philosophy.essayColumns.map((col, idx) => (
              <div
                key={col.title}
                className="border-t border-[#E5E5E5] pt-6"
              >
                <span className="text-xs font-black uppercase tracking-[0.14em] text-[#737373] tabular-nums">
                  0{idx + 1}
                </span>
                <h2 className="mt-3 text-xl sm:text-2xl font-extrabold tracking-[-0.025em] text-[#0A0A0A]">
                  {col.title}
                </h2>
                <div className="mt-5 space-y-4">
                  {col.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[1rem] leading-[1.75] text-[#3F3F46]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Leadership Profile — Seun Akinbo */}
      <section className="border-b border-[#E5E5E5] bg-[#F5F5F3] py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <figure className="lg:col-span-4">
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#E5E5E5] bg-[#0A0A0A]">
                {!portraitError ? (
                  <img
                    src={FOUNDER_PORTRAIT_SRC}
                    alt={`${t.philosophy.leadership.name} — ${t.philosophy.leadership.role}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-[#0A0A0A] p-8 text-[#FFFFFF]">
                    <span className="inline-block h-[2px] w-8 bg-[#FFF000]" />
                    <div>
                      <p className="text-4xl font-black tracking-[-0.04em] text-[#FFFFFF]">
                        SA
                      </p>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                        {t.philosophy.leadership.name}
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#525252]">
                <span>{t.philosophy.leadership.name}</span>
                <span>15DESIGNS</span>
              </figcaption>
            </figure>

            <div className="border-t border-[#E5E5E5] pt-8 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-6 shrink-0 bg-[#FFF000]"
                />
                <p className="editorial-kicker text-[#525252]">
                  {t.philosophy.leadership.kicker}
                </p>
              </div>

              <h2 className="mt-4 text-3xl sm:text-4xl font-black tracking-[-0.03em] text-[#0A0A0A]">
                {t.philosophy.leadership.name}
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#525252]">
                {t.philosophy.leadership.role}
              </p>

              <div className="mt-8 space-y-5 border-t border-[#E5E5E5] pt-7">
                {t.philosophy.leadership.bio.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-2xl text-base sm:text-[1.0625rem] leading-[1.75] text-[#262626]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <ul className="mt-8 grid grid-cols-1 gap-4 border-t border-[#E5E5E5] pt-6 sm:grid-cols-3">
                {t.philosophy.leadership.credentials.map((cred, idx) => (
                  <li key={cred} className="space-y-1.5">
                    <span className="block text-[11px] font-black uppercase tracking-[0.14em] text-[#737373] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="block text-xs font-bold uppercase tracking-[0.06em] leading-snug text-[#0A0A0A]">
                      {cred}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Consultation CTA Strip */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-6 px-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <h2 className="max-w-2xl text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0A0A0A]">
            {t.philosophy.ctaHeadline}
          </h2>
          <Link
            to="/contact"
            className="group inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#0A0A0A] px-6 py-3.5 text-xs font-black uppercase tracking-[0.1em] text-[#FFFFFF] transition-colors hover:bg-[#FFF000] hover:text-[#0A0A0A] whitespace-nowrap shrink-0"
          >
            <span>{t.philosophy.ctaButton}</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
