import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageMeta } from '../components/PageMeta';

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLanguage();

  const currentIndex = t.work.cases.findIndex((item) => item.id === slug);

  if (currentIndex === -1) {
    return <Navigate to="/work" replace />;
  }

  const study = t.work.cases[currentIndex];
  const nextStudy = t.work.cases[(currentIndex + 1) % t.work.cases.length];

  return (
    <>
      <PageMeta
        title={study.seoTitle}
        description={study.seoDescription}
        path={`/work/${study.id}`}
      />

      {/* Breadcrumb Navigation Strip */}
      <div className="border-b border-[#E5E5E5] bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-4 sm:px-8 lg:px-12">
          <Link
            to="/work"
            className="group inline-flex min-h-[40px] items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#525252] transition-colors hover:text-[#0A0A0A]"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>{t.work.casePage.backToWork}</span>
          </Link>

          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#737373] tabular-nums">
            {study.index} / 0{t.work.cases.length}
          </span>
        </div>
      </div>

      {/* Editorial Hero Header */}
      <article className="bg-[#FFFFFF] text-[#0A0A0A]">
        <header className="mx-auto max-w-[1360px] px-4 pt-12 pb-14 sm:px-8 sm:pt-18 sm:pb-18 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-12">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-6 shrink-0 bg-[#FFF000]"
                />
                <p className="editorial-kicker text-[#525252]">
                  {study.sector}
                </p>
              </div>
            </div>

            <div className="lg:col-span-10">
              <h1 className="editorial-display text-[clamp(2.4rem,5.5vw,4.75rem)] text-[#0A0A0A]">
                {study.client}
              </h1>
              <p className="mt-5 max-w-3xl text-xl sm:text-2xl font-bold leading-snug tracking-[-0.02em] text-[#262626]">
                {study.headline}
              </p>
            </div>
          </div>

          {/* Project Metadata Table */}
          <dl className="mt-12 grid grid-cols-1 divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <div className="py-5 sm:pr-6 lg:pr-7">
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                {t.work.casePage.clientLabel}
              </dt>
              <dd className="mt-2 text-sm font-bold text-[#0A0A0A]">
                {study.client}
              </dd>
              <p className="mt-1 text-xs text-[#737373] tabular-nums">
                {study.year}
              </p>
            </div>

            <div className="py-5 sm:pl-6 lg:px-7">
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                {t.work.casePage.sectorLabel}
              </dt>
              <dd className="mt-2 text-sm font-medium text-[#0A0A0A]">
                {study.sector}
              </dd>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#737373]">
                {t.work.casePage.typographyLabel}
              </p>
              <p className="mt-1 text-xs text-[#3F3F46]">
                {study.typographySystem}
              </p>
            </div>

            <div className="border-t border-[#E5E5E5] py-5 sm:pr-6 lg:border-t-0 lg:px-7">
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                {t.work.casePage.deliverablesLabel}
              </dt>
              <dd className="mt-2">
                <ul className="space-y-1.5 text-xs font-medium text-[#0A0A0A]">
                  {study.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-[2px] w-2 shrink-0 bg-[#0A0A0A]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>

            <div className="border-t border-[#E5E5E5] py-5 sm:pl-6 lg:border-t-0 lg:pl-7">
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                {t.work.casePage.liveUrlLabel}
              </dt>
              <dd className="mt-2">
                {study.liveUrl ? (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0A0A0A] underline decoration-[#FFF000] decoration-2 underline-offset-4 transition-colors hover:text-[#404040] break-all"
                  >
                    <span>
                      {study.liveUrl.replace(/^https?:\/\/(www\.)?/, '')}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <span className="text-sm font-semibold text-[#525252]">
                    {study.statusLabel}
                  </span>
                )}
              </dd>
            </div>
          </dl>
        </header>

        {/* Primary High-Impact 16:10 Monograph Frame */}
        <section className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="aspect-[16/10] w-full overflow-hidden border border-[#E5E5E5] bg-[#F5F5F3]">
            <img
              src={study.image}
              alt={study.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        {/* Structured Editorial Prose (01 Diagnosis / 02 Shift / 03 Execution) */}
        <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
            <div className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <h2 className="text-sm font-black uppercase tracking-[0.12em] text-[#0A0A0A]">
                  {t.work.casePage.diagnosis}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="max-w-3xl text-base sm:text-[1.125rem] leading-[1.75] text-[#262626]">
                  {study.diagnosis}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <h2 className="text-sm font-black uppercase tracking-[0.12em] text-[#0A0A0A]">
                  {t.work.casePage.shift}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="max-w-3xl text-base sm:text-[1.125rem] leading-[1.75] text-[#262626]">
                  {study.shift}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <h2 className="text-sm font-black uppercase tracking-[0.12em] text-[#0A0A0A]">
                  {t.work.casePage.execution}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="max-w-3xl text-base sm:text-[1.125rem] leading-[1.75] text-[#262626]">
                  {study.execution}
                </p>
              </div>
            </div>
          </div>

          {/* Chromatic Architecture Spec Strip */}
          <div className="mt-14">
            <h2 className="editorial-kicker text-[#525252]">
              {t.work.casePage.colorSystem}
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {study.swatches.map((swatch) => (
                <div
                  key={swatch.hex + swatch.name}
                  className="border border-[#E5E5E5] bg-[#FFFFFF] p-3.5"
                >
                  <div
                    aria-hidden="true"
                    className="h-16 w-full border border-[#E5E5E5]"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <p className="mt-3 text-xs font-bold text-[#0A0A0A]">
                    {swatch.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#737373] tabular-nums">
                    {swatch.hex}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Gallery Specification Plates (Ready for custom image replacement in /public/images/) */}
          <div className="mt-16">
            <h2 className="editorial-kicker text-[#525252]">
              {t.work.casePage.galleryTitle}
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
              {study.galleryPlates.map((plate, plateIdx) => (
                <figure
                  key={plate.index}
                  className="flex flex-col justify-between border border-[#E5E5E5] bg-[#F5F5F3]"
                >
                  <div className="flex aspect-[16/10] flex-col justify-between p-6 sm:p-8">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                      <span className="tabular-nums">{plate.index}</span>
                      <span>{study.client}</span>
                    </div>

                    <div className="my-auto py-4">
                      {/* Visual chromatic strip referencing the client's real identity palette */}
                      <div className="flex h-3 w-36 overflow-hidden border border-[#E5E5E5]">
                        {study.swatches.map((s) => (
                          <span
                            key={s.hex + plateIdx}
                            className="flex-1"
                            style={{ backgroundColor: s.hex }}
                          />
                        ))}
                      </div>
                      <h3 className="mt-4 text-xl sm:text-2xl font-black tracking-[-0.025em] text-[#0A0A0A]">
                        {plate.caption}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#525252]">
                        {plate.detail}
                      </p>
                    </div>

                    <div className="border-t border-[#E5E5E5] pt-3 text-[11px] font-mono text-[#737373]">
                      {plate.replacementPath}
                    </div>
                  </div>
                </figure>
              ))}
            </div>
          </div>

          {/* Mandate CTA Row */}
          <div className="mt-16 flex flex-col gap-4 border border-[#E5E5E5] bg-[#F5F5F3] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#737373]">
                15DESIGNS CONSULTANCY
              </p>
              <p className="mt-1 text-lg font-extrabold text-[#0A0A0A]">
                {t.work.casePage.initiateSimilar}
              </p>
            </div>
            <Link
              to="/contact"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#0A0A0A] px-6 py-3 text-xs font-black uppercase tracking-[0.1em] text-[#FFFFFF] transition-colors hover:bg-[#FFF000] hover:text-[#0A0A0A] whitespace-nowrap"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>

        {/* Bottom Next Case Study Pagination Bar */}
        <section className="border-t border-[#E5E5E5] bg-[#FFFFFF]">
          <Link
            to={`/work/${nextStudy.id}`}
            className="group block transition-colors hover:bg-[#F5F5F3]"
          >
            <div className="mx-auto flex max-w-[1360px] flex-col gap-3 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-16 lg:px-12">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#737373]">
                  {t.work.casePage.nextCaseStudy} · {nextStudy.index}
                </p>
                <p className="mt-2 text-2xl sm:text-4xl font-black tracking-[-0.03em] text-[#0A0A0A]">
                  {nextStudy.client}
                </p>
                <p className="mt-1 text-sm font-medium text-[#525252]">
                  {nextStudy.sector}
                </p>
              </div>

              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#0A0A0A] bg-[#FFFFFF] text-[#0A0A0A] transition-colors group-hover:bg-[#FFF000] group-hover:border-[#FFF000]">
                <ArrowRight
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        </section>
      </article>
    </>
  );
}
