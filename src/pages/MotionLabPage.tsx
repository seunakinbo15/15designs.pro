import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageMeta } from '../components/PageMeta';

export function MotionLabPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageMeta
        title={t.meta.motionLab.title}
        description={t.meta.motionLab.description}
        path="/motion-lab"
      />

      <section className="min-h-[calc(100vh-72px)] bg-[#0A0A0A] py-16 text-[#FFFFFF] sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          {/* Page Header */}
          <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3.5">
                <img
                  src="/brand/2.svg"
                  alt="15Designs Signal Yellow Emblem"
                  width={36}
                  height={36}
                  className="h-9 w-9 shrink-0 border border-white/15 object-contain"
                />
                <p className="editorial-kicker text-[#FFF000]">
                  {t.motionLab.kicker}
                </p>
              </div>

              <h1 className="editorial-display mt-6 text-[clamp(2.35rem,5.2vw,4.5rem)] text-[#FFFFFF]">
                {t.motionLab.headline}
              </h1>

              <p className="mt-5 max-w-2xl text-[1rem] sm:text-[1.125rem] leading-[1.65] text-[#A3A3A3]">
                {t.motionLab.subtext}
              </p>
            </div>

            <div className="flex items-start lg:col-span-4 lg:justify-end">
              <Link
                to="/contact"
                className="group inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#FFF000] px-6 py-3 text-xs font-black uppercase tracking-[0.08em] text-[#0A0A0A] transition-colors duration-200 hover:bg-[#FFFFFF] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
              >
                <span>{t.motionLab.ctaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* 2-Column Read-Only Video Theater Grid */}
          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
            {t.motionLab.defaultVideos.map((video) => (
              <article
                key={video.id}
                className="flex flex-col border border-white/15 bg-[#111111]"
              >
                {/* Theater Header Bar */}
                <div className="flex items-center justify-between gap-3 border-b border-white/15 px-5 py-3.5 text-xs">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="shrink-0 font-bold uppercase tracking-[0.12em] text-[#FFF000] tabular-nums">
                      {video.index}
                    </span>
                    <span aria-hidden="true" className="text-white/25">
                      /
                    </span>
                    <h2 className="truncate font-medium text-[#D4D4D4]">
                      {video.title}
                    </h2>
                  </div>

                  <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A8A]">
                    {video.format}
                  </span>
                </div>

                {/* Locked 16:9 HTML5 Video Player */}
                <div className="relative aspect-video w-full overflow-hidden border-b border-white/15 bg-[#0A0A0A]">
                  <video
                    controls
                    controlsList="nodownload"
                    playsInline
                    preload="metadata"
                    aria-label={video.title}
                    className="h-full w-full bg-[#0A0A0A] object-cover"
                  >
                    <source src={video.src} type="video/mp4" />
                  </video>
                </div>

                {/* Static Read-Only Creative Strategy Breakdown */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFF000]">
                    {t.motionLab.breakdownTitle}
                  </p>

                  <dl className="divide-y divide-white/10">
                    <div className="grid grid-cols-1 gap-1 pb-3.5 sm:grid-cols-12 sm:gap-4">
                      <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8A8A8A] sm:col-span-4">
                        {t.motionLab.labels.client}
                      </dt>
                      <dd className="text-sm font-bold text-[#FFFFFF] sm:col-span-8">
                        {video.client}
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                      <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8A8A8A] sm:col-span-4">
                        {t.motionLab.labels.objective}
                      </dt>
                      <dd className="text-sm font-medium text-[#E5E5E5] sm:col-span-8">
                        {video.objective}
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-1 pt-3.5 sm:grid-cols-12 sm:gap-4">
                      <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8A8A8A] sm:col-span-4">
                        {t.motionLab.labels.hook}
                      </dt>
                      <dd className="text-sm leading-relaxed text-[#A3A3A3] sm:col-span-8">
                        {video.hook}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
