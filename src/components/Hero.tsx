import React, {useState} from 'react';
import {ArrowDown, ArrowUpRight, User} from 'lucide-react';
import {motion} from 'motion/react';
import {PROFILE} from '../data/portfolio';

export const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <section id="home" className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
      {/* Ambient purple/pink/blue backdrop glow matching reference aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] w-[520px] h-[520px] rounded-full bg-purple-500/18 dark:bg-purple-500/20 blur-3xl animate-gentle-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 left-[-8%] w-[400px] h-[400px] rounded-full bg-blue-500/10 dark:bg-pink-500/12 blur-3xl"
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: Typographic editorial core */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-[#5C5C5C] dark:text-slate-400 mb-5">
              <span className="font-mono text-[#6E56CF] dark:text-purple-400">MP</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.availability}</span>
            </div>

            <p className="text-sm font-medium tracking-[0.06em] text-[#5C5C5C] dark:text-slate-300 mb-4">
              Hello, I&apos;m Manisha Puri
            </p>

            <h1
              className="font-display font-bold tracking-tight text-[#171717] dark:text-white leading-[1.06] mb-6 max-w-2xl"
              style={{fontSize: 'clamp(2.35rem, 4.3vw, 3.9rem)', textWrap: 'balance'}}
            >
              Turning Ideas Into{' '}
              <span className="bg-gradient-to-r from-[#6E56CF] via-pink-500 to-blue-500 dark:from-purple-400 dark:via-pink-400 dark:to-blue-400 bg-clip-text text-transparent">
                Meaningful Digital
              </span>{' '}
              Experiences.
            </h1>

            <p className="text-base sm:text-lg text-[#545454] dark:text-slate-300 leading-relaxed max-w-[60ch] mb-9">
              I&apos;m an aspiring Creative Technologist passionate about building beautiful,
              intuitive digital experiences and exploring the intersection of technology, creativity,
              and data.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <button
                type="button"
                onClick={() => scrollToSection('portfolio')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 shadow-lg shadow-purple-500/25 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
              >
                Explore My Work
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full border border-[#171717]/20 dark:border-purple-400/50 text-[#171717] dark:text-purple-300 hover:bg-[#F0F0ED] dark:hover:bg-purple-500/15 dark:hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
              >
                Let&apos;s Connect
              </button>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="inline-flex items-center gap-2.5 text-xs font-medium text-[#5C5C5C] dark:text-slate-400 hover:text-[#171717] dark:hover:text-white transition-colors w-fit group"
            >
              <span className="w-7 h-7 rounded-full border border-[#171717]/15 dark:border-slate-700 inline-flex items-center justify-center group-hover:border-purple-400 transition-colors">
                <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </span>
              <span>Scroll to discover</span>
            </button>
          </motion.div>

          {/* Right column: Circular gradient-ring portrait matching manisha.lovable.app */}
          <motion.div
            initial={{opacity: 0, scale: 0.96}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
              {/* Outer soft glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/35 via-pink-500/25 to-blue-500/35 blur-2xl"
              />

              {/* Gradient border ring */}
              <div className="relative w-full h-full rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 p-1.5 shadow-2xl shadow-purple-500/20">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#F0F0ED] dark:bg-[#0B0F19]">
                  {!imgError ? (
                    <img
                      src={PROFILE.heroPortrait}
                      alt="Portrait of Manisha Puri, aspiring Creative Technologist"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-800 to-slate-900">
                      <User className="w-12 h-12 text-purple-400 mb-3" />
                      <p className="font-display text-lg font-semibold text-white">Manisha Puri</p>
                      <p className="text-sm text-slate-300">Creative Technologist</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width discipline strip below split */}
        <div className="mt-16 pt-6 border-t border-[#171717]/10 dark:border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="text-xs text-[#666666] dark:text-slate-400">Primary Focus</p>
            <p className="font-medium text-[#171717] dark:text-slate-100 mt-1">
              Web &amp; UI/UX Design
            </p>
          </div>
          <div>
            <p className="text-xs text-[#666666] dark:text-slate-400">Emerging Interests</p>
            <p className="font-medium text-[#171717] dark:text-slate-100 mt-1">
              AI, ML &amp; Data Science
            </p>
          </div>
          <div>
            <p className="text-xs text-[#666666] dark:text-slate-400">Academic Track</p>
            <p className="font-medium text-[#171717] dark:text-slate-100 mt-1 tabular-nums">
              BSc.CSIT (2024–2029)
            </p>
          </div>
          <div>
            <p className="text-xs text-[#666666] dark:text-slate-400">Creative Approach</p>
            <p className="font-medium text-[#171717] dark:text-slate-100 mt-1">
              Simplicity &amp; Utility
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
