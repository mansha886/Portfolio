import React from 'react';
import {GraduationCap, MapPin} from 'lucide-react';
import {motion} from 'motion/react';
import {EDUCATION_TIMELINE} from '../data/portfolio';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="py-20 sm:py-28 bg-[#F0F0ED] dark:bg-[#101624] border-y border-[#171717]/8 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono tracking-wide text-[#6E56CF] dark:text-purple-400 mb-3">
              05. Academic Journey
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] dark:text-white"
              style={{textWrap: 'balance'}}
            >
              Education
            </h2>
            <p className="text-base text-[#545454] dark:text-slate-300 mt-4 leading-relaxed">
              Formal academic grounding in physical sciences and computer science &amp; information
              technology in Kathmandu, Nepal.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="relative pl-6 sm:pl-8 space-y-10 border-l border-[#171717]/15 dark:border-purple-500/30">
              {EDUCATION_TIMELINE.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{opacity: 0, y: 16}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, margin: '-40px'}}
                  transition={{duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1]}}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 ring-4 ring-[#F0F0ED] dark:ring-[#101624]"
                  />

                  <div className="rounded-2xl bg-[#F8F8F5] dark:bg-slate-900/65 dark:backdrop-blur-xl border border-[#171717]/10 dark:border-slate-700/60 hover:border-purple-500/40 transition-colors p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <span className="font-mono text-xs font-medium text-[#6E56CF] dark:text-purple-400 tabular-nums">
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#666666] dark:text-slate-400">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#171717] dark:text-white leading-snug">
                      {item.degree}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 text-sm text-[#4A4A4A] dark:text-slate-300 mt-2">
                      <GraduationCap className="w-4 h-4 text-[#6E56CF] dark:text-pink-400" />
                      <span className="font-medium text-[#171717] dark:text-white">
                        {item.institution}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.field}</span>
                    </div>

                    <ul className="mt-5 pt-5 border-t border-[#171717]/8 dark:border-slate-800 space-y-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-sm text-[#545454] dark:text-slate-300 leading-relaxed flex items-start gap-2.5"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1 h-1 rounded-full bg-purple-400 shrink-0"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
