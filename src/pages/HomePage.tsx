import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Film } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageMeta } from '../components/PageMeta';

export function HomePage() {
  const { t } = useLanguage();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <>
      <PageMeta
        title={t.meta.home.title}
        description={t.meta.home.description}
        path="/"
      />

      {/* 1. Asymmetric 12-Column Editorial Hero */}
      <section className="bg-[#FFFFFF] text-[#0A0A0A]">
        <div className="mx-auto max-w-[1360px] px-4 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:px-12 lg:pt-24 lg:pb-24">
          <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-12">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-6 shrink-0 bg-[#FFF000]"
                />
                <p className="editorial-kicker text-[#525252]">
                  {t.hero.eyebrow}
                </p>
              </div>
            </div>

            <div className="lg:col-span-11">
              <h1 className="editorial-display text-[clamp(2.6rem,6.3vw,5.65rem)] text-[#0A0A0A]">
                {t.hero.headline}
              </h1>
            </div>

            <div className="lg:col-span-7 lg:pt-4">
              <p className="max-w-[660px] text-[1.0625rem] sm:text-[1.1875rem] leading-[1.65] font-normal text-[#3F3F46]">
                {t.hero.subheadline}
              </p>
            </div>

            <div className="flex flex-col justify-end gap-4 sm:flex-row sm:items-center lg:col-span-5 lg:flex-col lg:items-start lg:justify-end xl:flex-row xl:items-center xl:justify-end">
              <Link
                to="/work"
                className="group inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#0A0A0A] px-6 py-3.5 text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#FFF000] hover:text-[#0A0A0A] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/contact"
                className="group inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 border-b border-[#0A0A0A] px-1 py-2 text-[0.875rem] font-semibold text-[#0A0A0A] transition-colors duration-200 hover:border-[#FFF000] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-4"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* 3-Column Hero Metadata Strip */}
        <div className="border-t border-b border-[#E5E5E5] bg-[#FFFFFF]">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 divide-y divide-[#E5E5E5] md:grid-cols-3 md:divide-y-0 md:divide-x">
              <div className="py-6 md:pr-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                  {t.hero.meta.practiceLabel}
                </p>
                <p className="mt-1.5 text-[0.9375rem] font-medium leading-snug text-[#0A0A0A]">
                  {t.hero.meta.practiceValue}
                </p>
              </div>
              <div className="py-6 md:px-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                  {t.hero.meta.languagesLabel}
                </p>
                <p className="mt-1.5 text-[0.9375rem] font-medium leading-snug text-[#0A0A0A]">
                  {t.hero.meta.languagesValue}
                </p>
              </div>
              <div className="py-6 md:pl-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                  {t.hero.meta.sectorsLabel}
                </p>
                <p className="mt-1.5 text-[0.9375rem] font-medium leading-snug text-[#0A0A0A]">
                  {t.hero.meta.sectorsValue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Selected Work Preview (2x2 Asymmetric Grid linking to /work/:slug) */}
      <section className="border-b border-[#E5E5E5] bg-[#FFFFFF] py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 border-b border-[#E5E5E5] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-4">
              <p className="editorial-kicker text-[#0A0A0A]">{t.work.kicker}</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="editorial-heading text-[clamp(1.85rem,3.6vw,3.15rem)] text-[#0A0A0A]">
                {t.work.subhead}
              </h2>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-12">
            {t.work.cases.map((study, idx) => {
              const colSpanClass =
                idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              const imageFailed = Boolean(failedImages[study.id]);

              return (
                <article
                  key={study.id}
                  className={`group flex flex-col justify-between ${colSpanClass}`}
                >
                  <div>
                    <Link
                      to={`/work/${study.id}`}
                      aria-label={`${study.client} — ${t.work.readCaseStudy}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden border border-[#E5E5E5] bg-[#F5F5F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2"
                    >
                      {!imageFailed ? (
                        <img
                          src={study.image}
                          alt={study.imageAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [study.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between bg-[#F5F5F3] p-6">
                          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#737373] tabular-nums">
                            {study.index}
                          </span>
                          <span className="text-xl font-extrabold tracking-tight text-[#0A0A0A]">
                            {study.client}
                          </span>
                        </div>
                      )}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#FFF000] transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                    </Link>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs">
                      <div className="flex items-center gap-2 text-[#525252]">
                        <span className="font-bold tabular-nums text-[#0A0A0A]">
                          {study.index}
                        </span>
                        <span aria-hidden="true" className="text-[#D4D4D4]">
                          /
                        </span>
                        <span className="font-medium uppercase tracking-[0.08em]">
                          {study.sector}
                        </span>
                      </div>

                      {study.liveUrl ? (
                        <a
                          href={study.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] underline decoration-[#E5E5E5] underline-offset-4 transition-colors hover:decoration-[#FFF000] whitespace-nowrap"
                        >
                          <span>{t.work.liveSite}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <span className="font-medium uppercase tracking-[0.08em] text-[#737373]">
                          {study.statusLabel}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-[1.45rem] sm:text-[1.65rem] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#0A0A0A]">
                      <Link
                        to={`/work/${study.id}`}
                        className="transition-colors hover:text-[#404040]"
                      >
                        {study.client}
                      </Link>
                    </h3>

                    <p className="mt-1.5 text-[1rem] font-semibold leading-snug text-[#262626]">
                      {study.headline}
                    </p>

                    <p className="mt-3 text-[0.9375rem] leading-[1.65] text-[#525252]">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E5E5E5] pt-4">
                    <Link
                      to={`/work/${study.id}`}
                      className="group/btn inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] font-bold text-[#0A0A0A]"
                    >
                      <span className="border-b-2 border-transparent transition-colors duration-200 group-hover/btn:border-[#FFF000]">
                        {t.work.readCaseStudy}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-16 flex justify-end border-t border-[#E5E5E5] pt-8">
            <Link
              to="/work"
              className="group inline-flex min-h-[48px] items-center gap-2.5 text-sm font-black uppercase tracking-[0.08em] text-[#0A0A0A] transition-colors"
            >
              <span className="border-b-2 border-[#0A0A0A] pb-0.5 transition-colors group-hover:border-[#FFF000]">
                {t.homeSections.workIndexCta}
              </span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Capabilities Overview Strip (3-Column Architectural Preview) */}
      <section className="border-b border-[#E5E5E5] bg-[#FFFFFF] py-20 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 border-b border-[#E5E5E5] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-4">
              <p className="editorial-kicker text-[#0A0A0A]">
                {t.capabilities.kicker}
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="editorial-heading text-[clamp(1.85rem,3.6vw,3.15rem)] text-[#0A0A0A]">
                {t.capabilities.headline}
              </h2>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 divide-y divide-[#E5E5E5] border border-[#E5E5E5] lg:grid-cols-3 lg:divide-y-0 lg:divide-x">
            {t.capabilities.pillars.map((pillar) => (
              <Link
                key={pillar.number}
                to="/capabilities"
                className="group flex flex-col justify-between bg-[#FFFFFF] p-7 sm:p-8 transition-colors duration-200 hover:bg-[#F5F5F3]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
                    <span className="text-xs font-black uppercase tracking-[0.14em] text-[#0A0A0A] tabular-nums">
                      {pillar.number}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#737373] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A0A0A]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-6 text-xl font-black tracking-[-0.025em] text-[#0A0A0A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-[#525252]">
                    {pillar.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <Link
              to="/capabilities"
              className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-black uppercase tracking-[0.1em] text-[#0A0A0A]"
            >
              <span className="border-b-2 border-[#0A0A0A] pb-0.5 transition-colors group-hover:border-[#FFF000]">
                {t.homeSections.capabilitiesCta}
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Motion & AI Commercial Lab Teaser Band (Obsidian Black #0A0A0A) */}
      <section className="border-b border-white/15 bg-[#0A0A0A] py-20 text-[#FFFFFF] sm:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3.5">
                <img
                  src="/brand/2.svg"
                  alt="15Designs Signal Yellow Emblem"
                  width={34}
                  height={34}
                  className="h-8 w-8 shrink-0 border border-white/15 object-contain"
                />
                <p className="editorial-kicker text-[#FFF000]">
                  {t.homeSections.motionTeaserKicker}
                </p>
              </div>

              <h2 className="editorial-heading mt-6 text-[clamp(1.9rem,3.8vw,3.25rem)] text-[#FFFFFF]">
                {t.homeSections.motionTeaserHeadline}
              </h2>

              <p className="mt-4 max-w-xl text-[1rem] leading-[1.65] text-[#A3A3A3]">
                {t.homeSections.motionTeaserBody}
              </p>

              <div className="mt-8">
                <Link
                  to="/motion-lab"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#FFF000] px-6 py-3 text-xs font-black uppercase tracking-[0.1em] text-[#0A0A0A] transition-colors duration-200 hover:bg-[#FFFFFF] whitespace-nowrap"
                >
                  <span>{t.homeSections.motionTeaserCta}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Sterling Assurance Campaign Spec Card */}
            <div className="lg:col-span-5">
              <Link
                to="/motion-lab"
                className="group block border border-white/15 bg-[#111111] p-6 sm:p-8 transition-colors hover:border-[#FFF000]"
              >
                <div className="flex items-center justify-between border-b border-white/15 pb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFF000]">
                  <span className="inline-flex items-center gap-2">
                    <Film className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.homeSections.motionTeaserClient}</span>
                  </span>
                  <span className="tabular-nums text-[#8A8A8A]">16:9</span>
                </div>

                <dl className="mt-5 space-y-4">
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#737373]">
                      {t.motionLab.labels.objective}
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-[#FFFFFF]">
                      {t.motionLab.defaultVideos[0].objective}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#737373]">
                      {t.motionLab.labels.hook}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[#A3A3A3]">
                      {t.motionLab.defaultVideos[0].hook}
                    </dd>
                  </div>
                </dl>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Editorial Statement Band linking to /philosophy */}
      <section className="bg-[#F5F5F3] py-20 text-[#0A0A0A] sm:py-28">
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

            <div className="lg:col-span-10">
              <blockquote className="editorial-display text-[clamp(2.15rem,4.8vw,4.15rem)] text-[#0A0A0A]">
                “{t.philosophy.headline}”
              </blockquote>
            </div>

            <div className="border-t border-[#E5E5E5] pt-8 lg:col-span-7 lg:col-start-6">
              <p className="text-[1.0625rem] leading-[1.7] text-[#3F3F46]">
                {t.philosophy.body}
              </p>

              <div className="mt-7">
                <Link
                  to="/philosophy"
                  className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-black uppercase tracking-[0.1em] text-[#0A0A0A]"
                >
                  <span className="border-b-2 border-[#0A0A0A] pb-0.5 transition-colors group-hover:border-[#FFF000]">
                    {t.homeSections.philosophyCta}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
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
