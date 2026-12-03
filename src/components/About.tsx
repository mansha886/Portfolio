import React, {useState} from 'react';
import {Download, FileText, GraduationCap, Compass} from 'lucide-react';
import {motion} from 'motion/react';
import {PROFILE} from '../data/portfolio';

interface AboutProps {
  onOpenCvModal: () => void;
}

export const About: React.FC<AboutProps> = ({onOpenCvModal}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#F0F0ED] dark:bg-[#101624] border-y border-[#171717]/8 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-60px'}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center"
        >
          {/* Profile / Studio Visual Area */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden border border-[#171717]/10 dark:border-slate-700/60 bg-[#F8F8F5] dark:bg-slate-900/70 backdrop-blur-xl">
              <div className="aspect-[4/3] w-full overflow-hidden">
                {!imgError ? (
                  <img
                    src={PROFILE.aboutImage}
                    alt="Minimalist creative technologist workspace with UI wireframes and notebook"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-800 to-slate-900">
                    <FileText className="w-10 h-10 text-purple-400 mb-3" />
                    <p className="font-display font-semibold text-white">
                      Design &amp; Computation
                    </p>
                  </div>
                )}
              </div>

              <div className="p-6 flex items-center justify-between gap-4 border-t border-[#171717]/8 dark:border-slate-800">
                <div>
                  <p className="text-sm font-semibold text-[#171717] dark:text-white">
                    Padma Kanya Multiple Campus
                  </p>
                  <p className="text-xs text-[#666666] dark:text-slate-400 mt-0.5">
                    BSc.CSIT Undergraduate · Nepal
                  </p>
                </div>
                <span className="font-mono text-xs text-[#6E56CF] dark:text-purple-400 tabular-nums shrink-0">
                  2024–2029
                </span>
              </div>
            </div>
          </div>

          {/* Bio & Academic Overview */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-xs font-mono tracking-wide text-[#6E56CF] dark:text-purple-400 mb-3">
              01. Biography
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] dark:text-white mb-6"
              style={{textWrap: 'balance'}}
            >
              A Little About Me
            </h2>

            <div className="space-y-4 text-[#474747] dark:text-slate-300 text-base leading-relaxed">
              <p>
                I&apos;m <strong className="font-semibold text-[#171717] dark:text-white">Manisha Puri</strong>,
                currently pursuing a Bachelor of Science in Computer Science and Information
                Technology (BSc.CSIT) at Padma Kanya Multiple Campus.
              </p>
              <p>
                I&apos;m interested in the intersection of technology, creativity, and
                problem-solving. I enjoy exploring web technologies, designing intuitive user
                interfaces, and understanding how data can be transformed into meaningful insights.
              </p>
              <p>
                My growing interest in Artificial Intelligence, Machine Learning, and Data Science
                motivates me to continuously learn, experiment, and develop practical solutions to
                real-world problems.
              </p>
              <p>
                I believe technology is most powerful when it combines functionality, simplicity,
                and creativity.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#171717]/10 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#6E56CF] dark:text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#171717] dark:text-white">
                    Academic Background
                  </h3>
                  <p className="text-sm text-[#5C5C5C] dark:text-slate-400 mt-1">
                    BSc.CSIT student building core software engineering and mathematical foundations.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Compass className="w-5 h-5 text-[#6E56CF] dark:text-pink-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#171717] dark:text-white">
                    Areas of Exploration
                  </h3>
                  <p className="text-sm text-[#5C5C5C] dark:text-slate-400 mt-1">
                    Web Development, UI/UX Craft, AI/ML Foundations, and Data Analytics.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 shadow-md shadow-purple-500/20 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
              >
                <Download className="w-4 h-4" />
                Download CV
              </button>
              <span className="text-xs text-[#666666] dark:text-slate-400">
                Manisha_Puri_CV.pdf · Preview &amp; download
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
