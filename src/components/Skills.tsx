import React from 'react';
import {motion} from 'motion/react';
import {SKILL_CATEGORIES} from '../data/portfolio';
import {TechIcon} from './TechIcons';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wide text-[#6E56CF] dark:text-purple-400 mb-3">
            02. Capabilities &amp; Learning Stack
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] dark:text-white"
            style={{textWrap: 'balance'}}
          >
            Skills &amp; Technologies
          </h2>
          <p className="text-base text-[#545454] dark:text-slate-300 mt-3 leading-relaxed">
            An honest overview of the languages, web standards, creative tools, and emerging
            technical domains I am actively studying and practicing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.article
              key={category.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1]}}
              className="rounded-2xl bg-[#F0F0ED] dark:bg-slate-900/60 dark:backdrop-blur-xl border border-[#171717]/8 dark:border-slate-700/60 hover:border-purple-500/50 transition-colors p-7 sm:p-8 flex flex-col"
            >
              <div className="pb-5 border-b border-[#171717]/10 dark:border-slate-800">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-[#171717] dark:text-white">
                    {category.title}
                  </h3>
                  <span className="font-mono text-xs text-[#666666] dark:text-purple-400 tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <p className="text-sm text-[#5C5C5C] dark:text-slate-400 mt-1.5">
                  {category.subtitle}
                </p>
              </div>

              <ul className="mt-5 divide-y divide-[#171717]/8 dark:divide-slate-800/80">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="py-3.5 first:pt-1 last:pb-0 flex items-center justify-between gap-4 group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-[#F8F8F5] dark:bg-slate-800/80 border border-[#171717]/8 dark:border-slate-700/60 inline-flex items-center justify-center text-[#171717] dark:text-purple-300 group-hover:text-[#6E56CF] dark:group-hover:text-pink-400 group-hover:border-purple-400/50 transition-colors shrink-0">
                        <TechIcon iconKey={item.iconKey} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#171717] dark:text-slate-100 truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#666666] dark:text-slate-400 truncate">
                          {item.focus}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
