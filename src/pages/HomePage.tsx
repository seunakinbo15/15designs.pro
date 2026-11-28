import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildWhatsAppUrl, CONTACT_EMAIL } from '../data/translations';
import { portfolioData, PortfolioItem } from '../data/portfolioData';
import { PortfolioCard } from '../components/PortfolioCard';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { SafeImage } from '../components/SafeImage';

const HERO_STUDIO_IMAGE =
  '/src/assets/images/hero_design_studio_1795704291032.jpg';

export function HomePage() {
  const { t } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(
    null
  );

  const featuredProjects = portfolioData
    .filter((item) => item.featuredOnHome)
    .slice(0, 4);

  const whatsappHref = buildWhatsAppUrl(t.whatsappDefaultMessage);

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.5,
            delay,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        };

  return (
    <div className="flex flex-col">
      {/* 1. Animated Architectural Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E4E4E7] dark:border-[#222227]">
        {/* Drifting geometric grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-16 hero-grid-pattern opacity-90 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_35%,transparent_100%)]"
        />

        {/* Kinetic #FFF000 top accent beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden"
        >
          <div className="hero-accent-beam h-full w-1/3 bg-gradient-to-r from-transparent via-[#FFF000] to-transparent" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <motion.div {...reveal(0)}>
                <div className="inline-flex items-center gap-2.5 rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] bg-white/90 dark:bg-[#141417]/90 px-3.5 py-1.5 text-xs font-semibold tracking-[-0.01em] text-[#0E0E11] dark:text-white">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 bg-[#FFF000] ring-1 ring-[#0B0B0D]/20 dark:ring-0"
                  />
                  <span>{t.home.badge}</span>
                </div>
              </motion.div>

              <motion.h1
                {...reveal(0.08)}
                className="display-headline mt-6 font-extrabold text-[#0E0E11] dark:text-white text-[clamp(2.35rem,5vw,4.25rem)]"
              >
                {t.home.headline}
              </motion.h1>

              <motion.p
                {...reveal(0.16)}
                className="mt-5 max-w-xl text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA] sm:text-lg md:leading-[1.6]"
              >
                {t.home.positioning}
              </motion.p>

              <motion.div
                {...reveal(0.24)}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
              >
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-[4px] bg-[#FFF000] px-6 py-3.5 text-sm font-bold text-[#0B0B0D] hover:bg-[#F2E400] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FFF000] dark:focus-visible:ring-offset-[#0B0B0D] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.home.primaryCta}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <Link
                  to="/work"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] px-6 py-3.5 text-sm font-semibold text-[#0E0E11] dark:text-white hover:border-[#0E0E11]/40 dark:hover:border-white/30 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000] whitespace-nowrap"
                >
                  <span>{t.home.secondaryCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </motion.div>
            </div>

            {/* Right Architectural Visual Column */}
            <motion.div
              {...reveal(0.18)}
              className="relative flex flex-col lg:col-span-5"
            >
              <div className="group relative flex flex-1 flex-col overflow-hidden rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-0 z-10 h-3 w-3 bg-[#FFF000]"
                />

                <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-[#141417] lg:aspect-auto lg:min-h-[380px]">
                  <SafeImage
                    src={HERO_STUDIO_IMAGE}
                    alt={t.home.heroImageAlt}
                    fallbackLabel="15Designs Studio"
                    loading="eager"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] px-4 py-3 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                  <span className="truncate">{t.home.heroCaption}</span>
                  <span className="font-display font-bold text-[#0E0E11] dark:text-[#FFF000] shrink-0">
                    15D
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. End-to-End 4-Stage Services Pipeline Overview */}
      <section className="border-b border-[#E4E4E7] dark:border-[#222227] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#52525B] dark:text-[#FFF000]">
                {t.home.pillarsEyebrow}
              </p>
              <h2 className="display-headline mt-2.5 text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold text-[#0E0E11] dark:text-white">
                {t.home.pillarsHeading}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {t.home.pillarsSubheading}
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0E0E11] dark:text-white hover:text-[#52525B] dark:hover:text-[#FFF000] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.home.viewServices}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.pillars.map((pillar) => (
              <Link
                key={pillar.slug}
                to="/services"
                className="group flex flex-col justify-between rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E0E11]/35 dark:hover:border-[#FFF000]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-extrabold tabular-nums text-[#0E0E11] dark:text-[#FFF000]">
                      {pillar.number}
                    </span>
                    <span className="text-[11px] font-medium text-[#52525B] dark:text-[#A1A1AA]">
                      {pillar.stage.split('·')[1]?.trim()}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold leading-snug tracking-[-0.025em] text-[#0E0E11] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {pillar.shortDesc}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E4E4E7] dark:border-[#222227] pt-4 text-xs font-semibold text-[#0E0E11] dark:text-white">
                  <span className="truncate pr-2">{pillar.outcome}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#52525B] dark:text-[#A1A1AA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0E0E11] dark:group-hover:text-[#FFF000]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>

          {/* Services Section Direct CTA Strip (WhatsApp + Email + Work) */}
          <div className="mt-8 flex flex-col gap-3 rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#FFF000] px-5 py-2.5 text-xs font-bold text-[#0B0B0D] hover:bg-[#F2E400] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.home.bannerWhatsapp}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] px-4 py-2.5 text-xs font-semibold text-[#0E0E11] dark:text-white hover:border-[#0E0E11]/40 dark:hover:border-white/30 transition-colors whitespace-nowrap"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.home.emailCta}</span>
              </a>
            </div>

            <Link
              to="/work"
              className="inline-flex min-h-[44px] items-center justify-center sm:justify-end gap-1.5 text-xs font-bold text-[#0E0E11] dark:text-[#FFF000] hover:opacity-80 transition-opacity whitespace-nowrap"
            >
              <span>{t.home.viewAllWork}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Selected Work Preview (Flagship Items from portfolioData.ts) */}
      <section className="border-b border-[#E4E4E7] dark:border-[#222227] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#52525B] dark:text-[#FFF000]">
                {t.home.workEyebrow}
              </p>
              <h2 className="display-headline mt-2.5 text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold text-[#0E0E11] dark:text-white">
                {t.home.workHeading}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {t.home.workSubheading}
              </p>
            </div>

            <Link
              to="/work"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] px-5 py-2.5 text-sm font-semibold text-[#0E0E11] dark:text-white hover:border-[#0E0E11]/40 dark:hover:border-white/30 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.home.viewAllWork}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div
            className={`mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
              featuredProjects.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
            }`}
          >
            {featuredProjects.map((project) => (
              <PortfolioCard
                key={project.id}
                item={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Conversion Banner */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[6px] border border-[#222227] bg-[#0E0E11] dark:bg-[#141417] px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-[#FFF000]"
            />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold text-[#FFF000]">
                  {t.home.bannerEyebrow}
                </p>
                <h2 className="display-headline mt-3 text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold text-white">
                  {t.home.bannerHeading}
                </h2>
                <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                  {t.home.bannerCopy}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col xl:flex-row lg:justify-end">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#FFF000] px-6 py-3 text-sm font-bold text-[#0B0B0D] hover:bg-[#F2E400] transition-colors whitespace-nowrap"
                >
                  <span>{t.home.bannerWhatsapp}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-white/20 bg-transparent px-6 py-3 text-sm font-semibold text-white hover:border-white/50 transition-colors whitespace-nowrap"
                >
                  <span>{t.home.bannerContact}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Case Study Modal for Homepage Selected Work */}
      <CaseStudyModal
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
