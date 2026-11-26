import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildWhatsAppUrl } from '../data/translations';
import projectsData from '../data/projects.json';
import { Project } from '../types/project';
import { SafeImage } from '../components/SafeImage';

const allProjects = projectsData.projects as Project[];

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useApp();
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? allProjects[currentIndex] : undefined;

  if (!project) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
        <h1 className="display-headline text-3xl sm:text-4xl font-extrabold text-[#0E0E11] dark:text-white">
          {t.caseStudy.notFoundTitle}
        </h1>
        <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A1AA]">
          {t.caseStudy.notFoundCopy}
        </p>
        <Link
          to="/work"
          className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-[#FFF000] px-6 py-3 text-sm font-bold text-[#0B0B0D] hover:bg-[#F2E400] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.caseStudy.notFoundCta}</span>
        </Link>
      </section>
    );
  }

  const prevProject =
    allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  const problemSummary =
    lang === 'fr' ? project.problemSummary_fr : project.problemSummary_en;
  const challenge =
    lang === 'fr' ? project.challenge_fr : project.challenge_en;
  const solution = lang === 'fr' ? project.solution_fr : project.solution_en;
  const deliverables =
    lang === 'fr' ? project.deliverables_fr : project.deliverables_en;
  const localizedCategory =
    t.work.filters[project.category] || project.category;

  const projectWhatsAppMessage =
    lang === 'fr'
      ? `Bonjour 15Designs, j'ai consulté l'étude de cas « ${project.title} » et je souhaite obtenir un résultat similaire pour mon entreprise.`
      : `Hello 15Designs, I reviewed the "${project.title}" case study and would like to achieve a similar outcome for my business.`;

  return (
    <article className="flex flex-col">
      {/* Breadcrumb & Title Header */}
      <section className="border-b border-[#E4E4E7] dark:border-[#222227] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]"
          >
            <Link
              to="/work"
              className="hover:text-[#0E0E11] dark:hover:text-white transition-colors"
            >
              {t.caseStudy.backToWork}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-[#0E0E11] dark:text-white">
              {project.title}
            </span>
          </nav>

          <h1 className="display-headline mt-5 max-w-4xl text-[clamp(2rem,5vw,3.75rem)] font-extrabold text-[#0E0E11] dark:text-white">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {problemSummary}
          </p>

          {/* Metadata Strip */}
          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E4E4E7] dark:border-[#222227] pt-8 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                {t.caseStudy.client}
              </dt>
              <dd className="mt-1.5 font-display text-base font-bold text-[#0E0E11] dark:text-white">
                {project.client}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                {t.caseStudy.sector}
              </dt>
              <dd className="mt-1.5 font-display text-base font-bold text-[#0E0E11] dark:text-white">
                {project.sector}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                {t.caseStudy.category}
              </dt>
              <dd className="mt-1.5 font-display text-base font-bold text-[#0E0E11] dark:text-[#FFF000]">
                {localizedCategory}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Full-Width Responsive Hero Media / Video Showcase */}
      <section className="border-b border-[#E4E4E7] dark:border-[#222227] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-[#0B0B0D]">
            <div className="aspect-video w-full">
              {project.videoUrl ? (
                <video
                  src={project.videoUrl}
                  poster={project.coverImage}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              ) : (
                <SafeImage
                  src={project.coverImage}
                  alt={project.title}
                  fallbackLabel={project.title}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            {project.category === 'AI Video Ads' && !project.videoUrl && (
              <div className="flex items-center justify-between border-t border-[#222227] bg-[#141417] px-4 py-3 text-xs text-[#A1A1AA]">
                <span>{t.caseStudy.videoCaption}</span>
                <span className="font-semibold text-[#FFF000]">16:9 · 9:16</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Editorial Narrative: Challenge, Solution & Deliverables */}
      <section className="border-b border-[#E4E4E7] dark:border-[#222227] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Main Editorial Copy */}
            <div className="space-y-12 lg:col-span-7">
              <div>
                <h2 className="display-headline text-2xl sm:text-3xl font-extrabold text-[#0E0E11] dark:text-white">
                  {t.caseStudy.challengeHeading}
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-[#52525B] dark:text-[#A1A1AA]">
                  {challenge}
                </p>
              </div>

              <div className="border-t border-[#E4E4E7] dark:border-[#222227] pt-10">
                <h2 className="display-headline text-2xl sm:text-3xl font-extrabold text-[#0E0E11] dark:text-white">
                  {t.caseStudy.solutionHeading}
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-[#52525B] dark:text-[#A1A1AA]">
                  {solution}
                </p>
              </div>
            </div>

            {/* Deliverables Sidebar Card */}
            <aside className="lg:col-span-5">
              <div className="rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold text-[#0E0E11] dark:text-white">
                  {t.caseStudy.deliverables}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#0E0E11] dark:text-white"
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
            </aside>
          </div>
        </div>
      </section>

      {/* Gallery / Additional Visuals */}
      {project.galleryImages && project.galleryImages.length > 0 && (
        <section className="border-b border-[#E4E4E7] dark:border-[#222227] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="display-headline text-2xl sm:text-3xl font-extrabold text-[#0E0E11] dark:text-white">
              {t.caseStudy.galleryHeading}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.galleryImages.map((imgSrc, idx) => (
                <button
                  key={`${imgSrc}-${idx}`}
                  type="button"
                  onClick={() => setLightboxImage(imgSrc)}
                  className="group relative aspect-video w-full overflow-hidden rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-[#EBEBE8] dark:bg-[#141417] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
                >
                  <SafeImage
                    src={imgSrc}
                    alt={`${project.title} visual ${idx + 1}`}
                    fallbackLabel={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dedicated #FFF000 CTA Box */}
      <section className="border-b border-[#E4E4E7] dark:border-[#222227] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[6px] bg-[#FFF000] p-6 sm:p-10 lg:p-12 text-[#0B0B0D]">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 className="display-headline text-2xl sm:text-3xl font-extrabold text-[#0B0B0D]">
                  {t.caseStudy.ctaTitle}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#0B0B0D]/80">
                  {t.caseStudy.ctaCopy}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row shrink-0">
                <a
                  href={buildWhatsAppUrl(projectWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#0B0B0D] px-6 py-3 text-sm font-bold text-white hover:bg-[#1E1E24] transition-colors whitespace-nowrap"
                >
                  <span>{t.caseStudy.ctaWhatsapp}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-[#0B0B0D]/30 bg-transparent px-6 py-3 text-sm font-bold text-[#0B0B0D] hover:bg-[#0B0B0D]/10 transition-colors whitespace-nowrap"
                >
                  <span>{t.caseStudy.ctaContact}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Previous / Next Project Navigation */}
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              to={`/work/${prevProject.slug}`}
              className="group flex flex-col justify-between rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-5 transition-colors hover:border-[#0E0E11]/40 dark:hover:border-[#FFF000]/50"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.caseStudy.previousProject}</span>
              </span>
              <span className="mt-2 font-display text-lg font-bold text-[#0E0E11] dark:text-white group-hover:text-[#0E0E11] dark:group-hover:text-[#FFF000] transition-colors">
                {prevProject.title}
              </span>
            </Link>

            <Link
              to={`/work/${nextProject.slug}`}
              className="group flex flex-col items-start sm:items-end justify-between rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-5 transition-colors hover:border-[#0E0E11]/40 dark:hover:border-[#FFF000]/50"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                <span>{t.caseStudy.nextProject}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-2 font-display text-lg font-bold text-[#0E0E11] dark:text-white group-hover:text-[#0E0E11] dark:group-hover:text-[#FFF000] transition-colors sm:text-right">
                {nextProject.title}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery Visuals */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0D]/92 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label={t.caseStudy.closeLightbox}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-[#141417] text-white border border-white/15 hover:border-[#FFF000] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-5xl w-full overflow-hidden rounded-[6px] border border-white/15 bg-[#0B0B0D]"
          >
            <SafeImage
              src={lightboxImage}
              alt={project.title}
              className="max-h-[85vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </article>
  );
}
