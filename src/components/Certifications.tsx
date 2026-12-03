import React, {useEffect, useState} from 'react';
import {Award, ExternalLink, Maximize2, X} from 'lucide-react';
import {motion} from 'motion/react';
import {CERTIFICATIONS, type CertificationItem} from '../data/portfolio';

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section id="certifications" className="py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wide text-[#6E56CF] dark:text-purple-400 mb-3">
            06. Workshops &amp; Courses
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] dark:text-white"
            style={{textWrap: 'balance'}}
          >
            Certifications &amp; Foundations
          </h2>
          <p className="text-base text-[#545454] dark:text-slate-300 mt-3 leading-relaxed">
            Workshops, bootcamps, and foundational training completed across programming, web
            design, cybersecurity, and artificial intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => {
            const hasImage = Boolean(cert.imageUrl) && !failedImages[cert.id];

            return (
              <motion.article
                key={cert.id}
                initial={{opacity: 0, y: 14}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1]}}
                className="group rounded-2xl bg-[#F0F0ED] dark:bg-slate-900/60 dark:backdrop-blur-xl border border-[#171717]/10 dark:border-slate-700/60 hover:border-purple-500/50 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`View certificate for ${cert.title}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAEAE5] dark:bg-slate-800 border-b border-[#171717]/8 dark:border-slate-800 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                  >
                    {hasImage ? (
                      <img
                        src={cert.imageUrl}
                        alt={`${cert.title} certificate`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({...prev, [cert.id]: true}))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full p-5 flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                        <div className="w-full h-full rounded-xl border border-slate-700/60 bg-slate-950/60 p-4 flex flex-col items-center justify-center text-center">
                          <Award className="w-7 h-7 text-purple-400 mb-2" />
                          <span className="font-display text-xs font-semibold text-white line-clamp-1">
                            {cert.issuer}
                          </span>
                          <span className="text-[11px] font-mono text-slate-400 mt-1">
                            {cert.focus}
                          </span>
                        </div>
                      </div>
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-lg bg-slate-950/80 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-mono text-[#6E56CF] dark:text-purple-400">
                        {cert.focus}
                      </span>
                      <Award
                        className="w-4 h-4 text-[#666666] dark:text-slate-400"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="font-display text-lg font-semibold text-[#171717] dark:text-white leading-snug">
                      {cert.title}
                    </h3>

                    <p className="text-sm font-medium text-[#5C5C5C] dark:text-slate-300 mt-2">
                      {cert.issuer}
                    </p>

                    <p className="text-sm text-[#666666] dark:text-slate-400 mt-3 leading-relaxed">
                      {cert.notes}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-4 mt-5 border-t border-[#171717]/8 dark:border-slate-800 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] dark:text-purple-300 hover:text-[#6E56CF] dark:hover:text-pink-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 rounded-sm"
                  >
                    View Certificate
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#5C5C5C] dark:text-slate-400 hover:text-[#171717] dark:hover:text-white transition-colors"
                    >
                      Verify
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F8F8F5] dark:bg-[#0F172A] border border-[#171717]/15 dark:border-slate-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-4 bg-[#F8F8F5]/95 dark:bg-[#0F172A]/95 backdrop-blur-sm border-b border-[#171717]/8 dark:border-slate-800">
              <div>
                <p className="text-xs font-mono text-[#6E56CF] dark:text-purple-400">
                  {selectedCert.focus} · {selectedCert.issuer}
                </p>
                <h3
                  id="cert-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-[#171717] dark:text-white mt-0.5"
                >
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#5C5C5C] hover:text-[#171717] dark:text-slate-400 dark:hover:text-white hover:bg-[#F0F0ED] dark:hover:bg-slate-800 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              {selectedCert.imageUrl && !failedImages[selectedCert.id] ? (
                <div className="rounded-xl overflow-hidden bg-[#EAEAE5] dark:bg-slate-950 border border-[#171717]/10 dark:border-slate-800">
                  <img
                    src={selectedCert.imageUrl}
                    alt={`${selectedCert.title} full certificate`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({...prev, [selectedCert.id]: true}))
                    }
                    className="w-full max-h-[65vh] object-contain mx-auto"
                  />
                </div>
              ) : (
                <div className="py-12 rounded-xl bg-[#F0F0ED] dark:bg-slate-900 flex flex-col items-center justify-center text-center p-6">
                  <Award className="w-10 h-10 text-purple-400 mb-2" />
                  <p className="text-sm font-medium text-[#171717] dark:text-white">
                    {selectedCert.title}
                  </p>
                </div>
              )}

              <p className="text-sm text-[#545454] dark:text-slate-300 leading-relaxed">
                {selectedCert.notes}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
