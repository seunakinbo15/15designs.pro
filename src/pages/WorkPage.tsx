import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  PORTFOLIO_CATEGORIES,
  PortfolioCategory,
  portfolioData,
  PortfolioItem,
} from '../data/portfolioData';
import { PortfolioCard } from '../components/PortfolioCard';

const CaseStudyModal = lazy(() =>
  import('../components/CaseStudyModal').then((m) => ({
    default: m.CaseStudyModal,
  }))
);

type FilterKey = 'All' | PortfolioCategory;

export function WorkPage() {
  const { t } = useApp();
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState<FilterKey>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(
    null
  );

  // Support deep links like /work/kennykay-brand-identity by opening the matching modal
  useEffect(() => {
    if (!slug) {
      return;
    }
    const matched = portfolioData.find((item) => item.id === slug);
    if (matched) {
      setSelectedProject(matched);
    }
  }, [slug]);

  const handleCloseModal = () => {
    setSelectedProject(null);
    if (slug) {
      navigate('/work', { replace: true });
    }
  };

  const filteredProjects =
    activeFilter === 'All'
      ? portfolioData
      : portfolioData.filter((item) => item.category === activeFilter);

  const countForCategory = (key: FilterKey) =>
    key === 'All'
      ? portfolioData.length
      : portfolioData.filter((item) => item.category === key).length;

  return (
    <div className="flex flex-col">
      {/* Crisp Header + Category Filter Tabs */}
      <section className="border-b border-[#E4E4E7] dark:border-[#222227] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#FFF000]">
            {t.work.eyebrow}
          </p>
          <h1 className="display-headline mt-3 max-w-3xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold text-[#0E0E11] dark:text-white">
            {t.work.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {t.work.intro}
          </p>

          {/* Horizontally Scrollable Category Filter Tabs (44px+ thumb targets) */}
          <div
            role="tablist"
            aria-label={t.work.eyebrow}
            className="mt-9 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {PORTFOLIO_CATEGORIES.map((categoryKey) => {
              const isSelected = activeFilter === categoryKey;
              const count = countForCategory(categoryKey);
              return (
                <button
                  key={categoryKey}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(categoryKey)}
                  className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000] ${
                    isSelected
                      ? 'bg-[#FFF000] text-[#0B0B0D]'
                      : 'border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E11] dark:hover:text-white'
                  }`}
                >
                  <span>{t.work.filters[categoryKey]}</span>
                  <span
                    className={`font-display text-xs tabular-nums ${
                      isSelected
                        ? 'text-[#0B0B0D]'
                        : 'text-[#52525B] dark:text-[#A1A1AA]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Responsive 3-Col Desktop / 2-Col Tablet / 1-Col Mobile Portfolio Grid */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((item) => (
                <PortfolioCard
                  key={item.id}
                  item={item}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-12 text-center text-sm text-[#52525B] dark:text-[#A1A1AA]">
              {t.work.emptyState}
            </div>
          )}

          {/* Discreet Authoritative NDA Notice */}
          <div className="mt-14 rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4 max-w-2xl">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] bg-[#F8F8F6] dark:bg-[#0B0B0D] text-[#0E0E11] dark:text-[#FFF000]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[#0E0E11] dark:text-white">
                    {t.work.ndaTitle}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {t.work.ndaText}
                  </p>
                </div>
              </div>

              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] px-5 py-2.5 text-sm font-semibold text-[#0E0E11] dark:text-white hover:border-[#0E0E11]/40 dark:hover:border-[#FFF000]/60 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.work.ndaCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lazy-loaded Case Study Lightbox Modal */}
      {selectedProject && (
        <Suspense fallback={null}>
          <CaseStudyModal item={selectedProject} onClose={handleCloseModal} />
        </Suspense>
      )}
    </div>
  );
}
