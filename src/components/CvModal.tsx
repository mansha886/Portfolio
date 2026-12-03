import React, {useEffect, useState} from 'react';
import {Download, ExternalLink, FileText, X} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  PROFILE,
  SKILL_CATEGORIES,
} from '../data/portfolio';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({open, onClose}) => {
  const [viewMode, setViewMode] = useState<'pdf' | 'summary'>('pdf');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden rounded-2xl bg-[#F8F8F5] dark:bg-[#0F172A] border border-[#171717]/15 dark:border-slate-700 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-[#F8F8F5] dark:bg-[#0F172A] border-b border-[#171717]/8 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <FileText className="w-4 h-4 text-[#6E56CF] dark:text-purple-400" aria-hidden="true" />
            <h3
              id="cv-modal-title"
              className="font-display text-base font-semibold text-[#171717] dark:text-white"
            >
              Curriculum Vitae — Manisha Puri
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <div
              role="tablist"
              aria-label="CV view mode"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EAEAE5] dark:bg-slate-800 border border-[#171717]/8 dark:border-slate-700"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'pdf'}
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'pdf'
                    ? 'bg-[#F8F8F5] dark:bg-gradient-to-r dark:from-purple-500 dark:to-pink-500 text-[#171717] dark:text-white shadow-xs'
                    : 'text-[#5C5C5C] dark:text-slate-400 hover:text-[#171717] dark:hover:text-white'
                }`}
              >
                PDF Preview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'summary'}
                onClick={() => setViewMode('summary')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'summary'
                    ? 'bg-[#F8F8F5] dark:bg-gradient-to-r dark:from-purple-500 dark:to-pink-500 text-[#171717] dark:text-white shadow-xs'
                    : 'text-[#5C5C5C] dark:text-slate-400 hover:text-[#171717] dark:hover:text-white'
                }`}
              >
                Text Summary
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#5C5C5C] hover:text-[#171717] dark:text-slate-400 dark:hover:text-white hover:bg-[#F0F0ED] dark:hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {viewMode === 'pdf' ? (
            <div className="p-4 sm:p-6 bg-[#EAEAE5] dark:bg-slate-950">
              <div className="rounded-xl overflow-hidden border border-[#171717]/10 dark:border-slate-800 bg-white">
                <iframe
                  src={`${PROFILE.cvUrl}#view=FitH`}
                  title="Manisha Puri Customized CV PDF"
                  className="w-full h-[64vh] border-0"
                />
              </div>
              <p className="text-xs text-[#666666] dark:text-slate-400 mt-3 text-center">
                If the inline PDF preview does not load in your browser, use the{' '}
                <strong className="text-[#171717] dark:text-white">Download PDF</strong> button
                below or switch to{' '}
                <button
                  type="button"
                  onClick={() => setViewMode('summary')}
                  className="underline underline-offset-2 text-[#6E56CF] dark:text-purple-400"
                >
                  Text Summary
                </button>
                .
              </p>
            </div>
          ) : (
            <div className="p-6 sm:p-8 space-y-6 text-sm text-[#4A4A4A] dark:text-slate-300">
              <div className="pb-5 border-b border-[#171717]/10 dark:border-slate-800">
                <h4 className="font-display text-2xl font-bold text-[#171717] dark:text-white">
                  {PROFILE.name}
                </h4>
                <p className="text-xs font-mono text-[#6E56CF] dark:text-purple-400 mt-1">
                  BSc.CSIT Student · Aspiring Data Scientist &amp; Creative Technologist
                </p>
                <p className="text-xs text-[#666666] dark:text-slate-400 mt-1 tabular-nums">
                  Dhading / {PROFILE.location} · {PROFILE.email} · +977 {PROFILE.whatsapp}
                </p>
                <p className="text-xs text-[#666666] dark:text-slate-400 mt-0.5 truncate">
                  LinkedIn: {PROFILE.socials.linkedin}
                </p>
              </div>

              <div>
                <h5 className="text-xs font-mono tracking-wide text-[#666666] dark:text-slate-400 mb-2">
                  Objective
                </h5>
                <p className="leading-relaxed">
                  Dedicated and passionate computer science student with hands-on experience in AI,
                  programming, web development, and cybersecurity, aiming to leverage technical
                  skills to solve real-world problems and contribute to data science and innovation.
                </p>
              </div>

              <div>
                <h5 className="text-xs font-mono tracking-wide text-[#666666] dark:text-slate-400 mb-2">
                  Education
                </h5>
                <div className="space-y-3">
                  {EDUCATION_TIMELINE.map((edu) => (
                    <div key={edu.id}>
                      <p className="font-semibold text-[#171717] dark:text-white">
                        {edu.degree}
                      </p>
                      <p className="text-xs text-[#666666] dark:text-slate-400 tabular-nums">
                        {edu.institution} · {edu.field} · {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-xs font-mono tracking-wide text-[#666666] dark:text-slate-400 mb-2">
                  Technical Focus
                </h5>
                <div className="space-y-2">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id}>
                      <span className="font-semibold text-[#171717] dark:text-white">
                        {cat.title}:
                      </span>{' '}
                      {cat.items.map((item) => item.name).join(' · ')}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-xs font-mono tracking-wide text-[#666666] dark:text-slate-400 mb-2">
                  Awards &amp; Certifications
                </h5>
                <ul className="space-y-1.5">
                  <li>
                    <span className="font-medium text-[#171717] dark:text-white">
                      Perfect 4.0 GPA in Computer Science
                    </span>{' '}
                    <span className="text-xs text-[#666666] dark:text-slate-400">
                      — KIST College (2024)
                    </span>
                  </li>
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.id}>
                      <span className="font-medium text-[#171717] dark:text-white">
                        {cert.title}
                      </span>{' '}
                      <span className="text-xs text-[#666666] dark:text-slate-400">
                        — {cert.issuer}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#F8F8F5] dark:bg-[#0F172A] border-t border-[#171717]/8 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.cvUrl}
              download="Manisha_Puri_CV.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-full bg-[#171717] text-[#F8F8F5] hover:bg-[#2C2C30] dark:bg-gradient-to-r dark:from-purple-500 dark:to-pink-500 dark:text-white dark:hover:from-purple-600 dark:hover:to-pink-600 transition-all whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-full border border-[#171717]/15 dark:border-slate-700 text-[#171717] dark:text-slate-200 hover:bg-[#F0F0ED] dark:hover:border-purple-400 transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-4 h-4" />
              Open PDF in New Tab
            </a>
          </div>
          <span className="text-xs font-mono text-[#666666] dark:text-slate-400">
            Manisha_Puri_CV.pdf
          </span>
        </div>
      </div>
    </div>
  );
};
