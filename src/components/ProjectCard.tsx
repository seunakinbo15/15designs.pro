import { Link } from 'react-router-dom';
import { ArrowUpRight, Play } from 'lucide-react';
import { Project } from '../types/project';
import { useApp } from '../context/AppContext';
import { SafeImage } from './SafeImage';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { lang, t } = useApp();
  const problemSummary =
    lang === 'fr' ? project.problemSummary_fr : project.problemSummary_en;
  const localizedCategory =
    t.work.filters[project.category] || project.category;
  const isVideo =
    project.category === 'AI Video Ads' || Boolean(project.videoUrl);

  return (
    <Link
      to={`/work/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] transition-all duration-200 hover:border-[#0E0E11]/30 dark:hover:border-[#FFF000]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
    >
      {/* 16:9 Media Frame */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#EBEBE8] dark:bg-[#0B0B0D]">
        <SafeImage
          src={project.coverImage}
          alt={project.title}
          fallbackLabel={project.title}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
        {isVideo && (
          <div className="pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#0B0B0D]/85 text-[#FFF000] ring-1 ring-white/15">
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {/* Unboxed clean metadata with typographic separator */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
            <span>{project.sector}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#0E0E11] dark:text-[#FFF000]">
              {localizedCategory}
            </span>
          </div>

          <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#0E0E11] dark:text-white group-hover:text-[#0E0E11] dark:group-hover:text-[#FFF000] transition-colors">
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {problemSummary}
          </p>
        </div>

        <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#0E0E11] dark:text-white">
          <span>{t.work.viewCaseStudy}</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
