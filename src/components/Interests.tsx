import React from 'react';
import {BarChart3, BrainCircuit, Camera, Cpu, Music, PenTool} from 'lucide-react';
import {motion} from 'motion/react';
import {INTERESTS, type InterestItem} from '../data/portfolio';

const renderInterestIcon = (name: InterestItem['iconName']) => {
  const cls = 'w-5 h-5';
  switch (name) {
    case 'brain':
      return <BrainCircuit className={cls} aria-hidden="true" />;
    case 'chart':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'pen':
      return <PenTool className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'music':
      return <Music className={cls} aria-hidden="true" />;
    case 'camera':
      return <Camera className={cls} aria-hidden="true" />;
  }
};

export const Interests: React.FC = () => {
  return (
    <section
      id="interests"
      className="py-20 sm:py-28 bg-[#F0F0ED] dark:bg-[#101624] border-t border-[#171717]/8 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wide text-[#6E56CF] dark:text-purple-400 mb-3">
            07. Curiosity &amp; Perspective
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] dark:text-white"
            style={{textWrap: 'balance'}}
          >
            Beyond the Screen
          </h2>
          <p className="text-base text-[#545454] dark:text-slate-300 mt-3 leading-relaxed">
            Disciplines, creative habits, and everyday curiosities that shape how I think about
            software, data, and design.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INTERESTS.map((interest, idx) => (
            <motion.article
              key={interest.id}
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1]}}
              className="rounded-2xl bg-[#F8F8F5] dark:bg-slate-900/60 dark:backdrop-blur-xl border border-[#171717]/8 dark:border-slate-700/60 hover:border-purple-500/50 transition-colors p-7 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="w-11 h-11 rounded-xl bg-[#F0F0ED] dark:bg-slate-800/80 border border-[#171717]/8 dark:border-slate-700/60 inline-flex items-center justify-center text-[#171717] dark:text-purple-300 group-hover:text-[#6E56CF] dark:group-hover:text-pink-400 transition-colors">
                    {renderInterestIcon(interest.iconName)}
                  </span>
                  <span className="text-xs font-mono text-[#666666] dark:text-slate-400">
                    {interest.category}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-[#171717] dark:text-white leading-snug">
                  {interest.title}
                </h3>
                <p className="text-sm text-[#545454] dark:text-slate-300 mt-2.5 leading-relaxed">
                  {interest.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
