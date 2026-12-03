import React, {useState} from 'react';
import {ArrowUpRight, Code2, FolderGit2, Layers} from 'lucide-react';
import {motion} from 'motion/react';
import {PROJECTS, type ProjectCategory, type ProjectItem} from '../data/portfolio';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Web & UI/UX', 'AI & Data', 'Systems'];

const SystemSchematicPreview: React.FC = () => (
  <div className="w-full h-full bg-gradient-to-br from-[#F4F3F8] via-[#EBE9F2] to-[#E2DEF4] dark:from-slate-900 dark:via-slate-800 dark:to-purple-950/60 p-6 flex items-center justify-center relative overflow-hidden">
    <svg
      viewBox="0 0 320 220"
      fill="none"
      className="w-full h-full max-w-[280px] text-[#171717] dark:text-slate-100"
      aria-hidden="true"
    >
      <rect
        x="20"
        y="24"
        width="280"
        height="172"
        rx="12"
        className="fill-[#F8F8F5] dark:fill-slate-950/90 stroke-[#171717]/15 dark:stroke-purple-400/25"
        strokeWidth="1.5"
      />
      <line
        x1="20"
        y1="56"
        x2="300"
        y2="56"
        className="stroke-[#171717]/10 dark:stroke-slate-700"
        strokeWidth="1"
      />
      <circle cx="40" cy="40" r="4" className="fill-purple-400" />
      <circle cx="54" cy="40" r="4" className="fill-pink-400/70" />
      <circle cx="68" cy="40" r="4" className="fill-blue-400/70" />
      <rect x="40" y="74" width="90" height="10" rx="3" className="fill-[#171717]/80 dark:fill-slate-200" />
      <rect x="40" y="92" width="140" height="6" rx="2" className="fill-[#171717]/25 dark:fill-slate-600" />
      <rect x="40" y="116" width="240" height="20" rx="5" className="fill-[#F0F0ED] dark:fill-slate-800/80" />
      <rect x="40" y="144" width="240" height="20" rx="5" className="fill-[#F0F0ED] dark:fill-slate-800/80" />
      <rect x="50" y="123" width="60" height="6" rx="2" className="fill-purple-400" />
      <rect x="130" y="123" width="80" height="6" rx="2" className="fill-[#171717]/25 dark:fill-slate-600" />
      <rect x="50" y="151" width="76" height="6" rx="2" className="fill-[#171717]/40 dark:fill-slate-500" />
      <rect x="144" y="151" width="64" height="6" rx="2" className="fill-pink-400/80" />
    </svg>
  </div>
);

export const Projects: React.FC<ProjectsProps> = ({onSelectProject}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-28 bg-[#F0F0ED] dark:bg-[#101624] border-y border-[#171717]/8 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wide text-[#6E56CF] dark:text-purple-400 mb-3">
              03. Portfolio &amp; Selected Concepts
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] dark:text-white"
              style={{textWrap: 'balance'}}
            >
              Things I&apos;ve Been Working On
            </h2>
            <p className="text-base text-[#545454] dark:text-slate-300 mt-3 leading-relaxed">
              A curated showcase structured with editable placeholders ready to document upcoming
              web, data, and AI builds as they ship.
            </p>
          </div>

          {/* Interactive category filter bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#E6E6E1] dark:bg-slate-900/80 border border-[#171717]/8 dark:border-slate-700/60 self-start"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-purple-400 ${
                    active
                      ? 'bg-[#F8F8F5] dark:bg-gradient-to-r dark:from-purple-500 dark:to-pink-500 text-[#171717] dark:text-white shadow-xs'
                      : 'text-[#5C5C5C] dark:text-slate-400 hover:text-[#171717] dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, idx) => {
            const isFeaturedWide = activeCategory === 'All' && idx === 0;
            const hasImage = Boolean(project.thumbnail) && !failedImages[project.id];

            return (
              <motion.article
                key={project.id}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1]}}
                className={`group rounded-2xl bg-[#F8F8F5] dark:bg-slate-900/65 dark:backdrop-blur-xl border border-[#171717]/10 dark:border-slate-700/60 hover:border-purple-500/50 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 ${
                  isFeaturedWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Thumbnail Preview */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`relative w-full overflow-hidden bg-[#EAEAE5] dark:bg-slate-800 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 ${
                    isFeaturedWide ? 'aspect-[16/9] sm:aspect-[21/10]' : 'aspect-[4/3]'
                  }`}
                  aria-label={`Preview ${project.title}`}
                >
                  {hasImage ? (
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} visual preview`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({...prev, [project.id]: true}))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : project.id === 'student-management-system' ? (
                    <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <SystemSchematicPreview />
                    </div>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-800 to-slate-900">
                      <Layers className="w-8 h-8 text-purple-400 mb-2" />
                      <span className="font-display font-semibold text-sm text-white">
                        {project.title}
                      </span>
                    </div>
                  )}
                </button>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#666666] dark:text-slate-400 mb-2.5">
                    <span className="font-medium text-[#6E56CF] dark:text-purple-400">
                      {project.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.statusLabel}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#171717] dark:text-white tracking-tight">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#545454] dark:text-slate-300 leading-relaxed mt-2.5 flex-1">
                    {project.shortDescription}
                  </p>

                  <p className="text-xs font-mono text-[#5C5C5C] dark:text-slate-400 mt-5 pt-4 border-t border-[#171717]/8 dark:border-slate-800">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full bg-[#171717] text-[#F8F8F5] hover:bg-[#2C2C30] dark:bg-gradient-to-r dark:from-purple-500 dark:to-pink-500 dark:text-white dark:hover:from-purple-600 dark:hover:to-pink-600 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                    >
                      Live Demo
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full border border-[#171717]/15 dark:border-slate-700 text-[#171717] dark:text-slate-200 hover:bg-[#F0F0ED] dark:hover:border-purple-400/50 transition-colors whitespace-nowrap shrink-0"
                      >
                        <FolderGit2 className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full border border-[#171717]/15 dark:border-slate-700 text-[#171717] dark:text-slate-200 hover:bg-[#F0F0ED] dark:hover:border-purple-400/50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        GitHub
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
