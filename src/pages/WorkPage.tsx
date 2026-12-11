import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WORK_FILTER_ORDER, WorkFilterKey } from '../data/consultancyData';
import { PageMeta } from '../components/PageMeta';

export function WorkPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<WorkFilterKey>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredCases =
    activeFilter === 'all'
      ? t.work.cases
      : t.work.cases.filter((item) => item.categories.includes(activeFilter));

  const countForFilter = (key: WorkFilterKey) =>
    key === 'all'
      ? t.work.cases.length
      : t.work.cases.filter((item) => item.categories.includes(key)).length;

  return (
    <>
      <PageMeta
        title={t.meta.work.title}
        description={t.meta.work.description}
        path="/work"
      />

      {/* Page Editorial Header + Category Filter Tabs */}
      <section className="border-b border-[#E5E5E5] bg-[#FFFFFF] pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-12">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-6 shrink-0 bg-[#FFF000]"
                />
                <p className="editorial-kicker text-[#525252]">
                  {t.work.kicker}
                </p>
              </div>
            </div>

            <div className="lg:col-span-10">
              <h1 className="editorial-display text-[clamp(2.25rem,5vw,4.35rem)] text-[#0A0A0A]">
                {t.work.subhead}
              </h1>
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label={t.work.kicker}
            className="mt-10 flex flex-wrap items-center gap-2 border-t border-[#E5E5E5] pt-6"
          >
            {WORK_FILTER_ORDER.map((key) => {
              const isSelected = activeFilter === key;
              return (
                <button
                  key={key}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(key)}
                  className={`inline-flex min-h-[44px] items-center gap-2 border px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] ${
                    isSelected
                      ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#FFFFFF]'
                      : 'border-[#E5E5E5] bg-[#FFFFFF] text-[#525252] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                  }`}
                >
                  <span>{t.work.filters[key]}</span>
                  <span
                    className={`tabular-nums ${
                      isSelected ? 'text-[#FFF000]' : 'text-[#8A8A8A]'
                    }`}
                  >
                    {String(countForFilter(key)).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2-Column Large-Format Editorial Case Study Cards */}
      <section className="border-b border-[#E5E5E5] bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          {filteredCases.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
              {filteredCases.map((study) => {
                const imageFailed = Boolean(failedImages[study.id]);

                return (
                  <article
                    key={study.id}
                    className="group flex flex-col justify-between"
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
                            <span className="text-xl font-extrabold text-[#0A0A0A]">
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

                        <span className="font-semibold tabular-nums text-[#737373]">
                          {study.year}
                        </span>
                      </div>

                      <h2 className="mt-3 text-2xl sm:text-[1.75rem] font-extrabold leading-tight tracking-[-0.03em] text-[#0A0A0A]">
                        <Link
                          to={`/work/${study.id}`}
                          className="transition-colors hover:text-[#404040]"
                        >
                          {study.client}
                        </Link>
                      </h2>

                      <p className="mt-1.5 text-base font-semibold text-[#262626]">
                        {study.headline}
                      </p>

                      <p className="mt-3 text-[0.9375rem] leading-[1.65] text-[#525252]">
                        {study.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5E5] pt-4">
                      <Link
                        to={`/work/${study.id}`}
                        className="group/btn inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#0A0A0A]"
                      >
                        <span className="border-b-2 border-transparent transition-colors duration-200 group-hover/btn:border-[#FFF000]">
                          {t.work.readCaseStudy}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>

                      {study.liveUrl ? (
                        <a
                          href={study.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#525252] transition-colors hover:text-[#0A0A0A] whitespace-nowrap"
                        >
                          <span>{t.work.visitLiveSite}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <span className="text-xs font-medium uppercase tracking-[0.08em] text-[#737373]">
                          {study.statusLabel}
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="border border-[#E5E5E5] bg-[#F5F5F3] p-12 text-center text-sm text-[#525252]">
              {t.work.emptyFilter}
            </div>
          )}
        </div>
      </section>

      {/* Selected Archive Index Table */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="pb-5">
            <h2 className="editorial-kicker text-[#525252]">
              {t.capabilities.archiveTitle}
            </h2>
          </div>

          <div className="border-t border-b border-[#E5E5E5]">
            <div className="hidden grid-cols-12 gap-4 border-b border-[#E5E5E5] py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373] md:grid">
              <div className="col-span-4">
                {t.capabilities.archiveColumns.client}
              </div>
              <div className="col-span-6">
                {t.capabilities.archiveColumns.mandate}
              </div>
              <div className="col-span-2 text-right">
                {t.capabilities.archiveColumns.year}
              </div>
            </div>

            <div className="divide-y divide-[#E5E5E5]">
              {t.capabilities.archive.map((row) => (
                <div
                  key={row.client}
                  className="grid grid-cols-1 gap-1.5 py-5 transition-colors hover:bg-[#F5F5F3] md:grid-cols-12 md:items-center md:gap-4 md:px-2"
                >
                  <div className="text-base font-extrabold tracking-[-0.02em] text-[#0A0A0A] md:col-span-4">
                    {row.client}
                  </div>
                  <div className="text-[0.9375rem] text-[#525252] md:col-span-6">
                    {row.scope}
                  </div>
                  <div className="text-sm font-semibold tabular-nums text-[#737373] md:col-span-2 md:text-right">
                    {row.year}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
