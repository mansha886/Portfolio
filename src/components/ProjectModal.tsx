import React, {useEffect} from 'react';
import {CheckCircle2, ExternalLink, FolderGit2, Layers, X} from 'lucide-react';
import type {ProjectItem} from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({project, onClose}) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F8F8F5] dark:bg-[#0F172A] border border-[#171717]/15 dark:border-slate-700 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#F8F8F5]/95 dark:bg-[#0F172A]/95 backdrop-blur-sm border-b border-[#171717]/8 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-[#666666] dark:text-slate-400">
            <span className="font-medium text-[#6E56CF] dark:text-purple-400">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.statusLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#5C5C5C] hover:text-[#171717] dark:text-slate-400 dark:hover:text-white hover:bg-[#F0F0ED] dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {project.thumbnail ? (
            <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#EAEAE5] dark:bg-slate-800 border border-[#171717]/8 dark:border-slate-700/60 mb-6">
              <img
                src={project.thumbnail}
                alt={`${project.title} preview`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-[16/9] w-full rounded-xl bg-gradient-to-br from-[#F0F0ED] to-[#E6E3F4] dark:from-slate-900 dark:to-purple-950/40 border border-[#171717]/8 dark:border-slate-700/60 mb-6 flex flex-col items-center justify-center p-6 text-center">
              <Layers className="w-10 h-10 text-[#6E56CF] dark:text-purple-400 mb-2" />
              <p className="font-display font-semibold text-[#171717] dark:text-slate-100">
                {project.title}
              </p>
              <p className="text-xs text-[#666666] dark:text-slate-400 mt-1">
                System Architecture Placeholder
              </p>
            </div>
          )}

          <h3
            id="project-modal-title"
            className="font-display text-2xl sm:text-3xl font-bold text-[#171717] dark:text-slate-100"
          >
            {project.title}
          </h3>

          <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-slate-300 leading-relaxed mt-3">
            {project.fullBrief}
          </p>

          <div className="mt-6 pt-5 border-t border-[#171717]/8 dark:border-slate-800">
            <h4 className="text-xs font-mono tracking-wide text-[#666666] dark:text-slate-400 mb-3">
              Planned Learning Outcomes
            </h4>
            <ul className="space-y-2">
              {project.learningGoals.map((goal) => (
                <li
                  key={goal}
                  className="flex items-start gap-2.5 text-sm text-[#4A4A4A] dark:text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#6E56CF] dark:text-purple-400 shrink-0 mt-0.5" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-5 border-t border-[#171717]/8 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs font-mono text-[#5C5C5C] dark:text-slate-400">
              {project.technologies.join(' · ')}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#171717] text-[#F8F8F5] dark:bg-gradient-to-r dark:from-purple-500 dark:to-pink-500 dark:text-white"
                >
                  Open Live Demo
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-xs text-[#666666] dark:text-slate-400">
                  Editable preview — add `liveDemoUrl` in `src/data/portfolio.ts`
                </span>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg border border-[#171717]/15 dark:border-slate-700 text-[#171717] dark:text-slate-200 hover:dark:border-purple-500/50"
                >
                  <FolderGit2 className="w-3.5 h-3.5" />
                  Repository
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
