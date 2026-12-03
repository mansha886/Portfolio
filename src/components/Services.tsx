import React from 'react';
import {ArrowUpRight, BrainCircuit, Film, Globe, PenTool} from 'lucide-react';
import {motion} from 'motion/react';

interface ServicesProps {
  onSelectService: (subject: string) => void;
}

const SERVICES = [
  {
    id: 'web-development',
    index: '01',
    title: 'Web Design & Front-End Development',
    deliverables: 'HTML5 · CSS3 · JavaScript · Responsive Layouts',
    description:
      'Building clean, responsive websites, personal portfolios, and interactive web interfaces with semantic markup and accessible contrast.',
    icon: Globe,
    subject: 'Web Design & Development Inquiry',
    accent: 'from-purple-500/20 to-pink-500/20 text-purple-400',
  },
  {
    id: 'ui-ux-design',
    index: '02',
    title: 'UI/UX Design & Interface Prototyping',
    deliverables: 'Wireframing · Typography · User Flows',
    description:
      'Designing intuitive page layouts, calm visual hierarchies, and thoughtful component systems focused on clarity and ease of use.',
    icon: PenTool,
    subject: 'UI/UX Design Collaboration',
    accent: 'from-pink-500/20 to-blue-500/20 text-pink-400',
  },
  {
    id: 'motion-visual',
    index: '03',
    title: 'Motion Graphics & Visual Editing',
    deliverables: 'After Effects · Nuke · Mocha · Graphic Design',
    description:
      'Creating visual compositions, motion graphics, and clean visual assets for digital storytelling, presentations, and creative media.',
    icon: Film,
    subject: 'Motion & Visual Design Inquiry',
    accent: 'from-blue-500/20 to-cyan-500/20 text-blue-400',
  },
  {
    id: 'ai-data',
    index: '04',
    title: 'Data Exploration & AI/ML Prototypes',
    deliverables: 'Python · Data Analytics · Applied AI Basics',
    description:
      'Collaborating on student research, data visualization dashboards, and lightweight AI-assisted prototypes that turn raw data into insights.',
    icon: BrainCircuit,
    subject: 'Data & AI Prototype Collaboration',
    accent: 'from-purple-500/20 to-blue-500/20 text-purple-300',
  },
];

export const Services: React.FC<ServicesProps> = ({onSelectService}) => {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wide text-[#6E56CF] dark:text-purple-400 mb-3">
            04. Services &amp; Collaboration
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] dark:text-white"
            style={{textWrap: 'balance'}}
          >
            How We Can Work Together
          </h2>
          <p className="text-base text-[#545454] dark:text-slate-300 mt-3 leading-relaxed">
            Areas where I collaborate on creative technology builds, student projects, and digital
            design initiatives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1]}}
                className="rounded-2xl bg-[#F0F0ED] dark:bg-slate-900/60 dark:backdrop-blur-xl border border-[#171717]/8 dark:border-slate-700/60 hover:border-purple-500/50 transition-all duration-200 p-7 sm:p-8 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span
                      className={`w-11 h-11 rounded-xl bg-[#F8F8F5] dark:bg-gradient-to-br ${service.accent} border border-[#171717]/8 dark:border-white/10 inline-flex items-center justify-center text-[#171717] dark:text-white transition-colors`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#666666] dark:text-purple-400 tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#171717] dark:text-white leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#545454] dark:text-slate-300 leading-relaxed mt-3">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#171717]/8 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-mono text-[#666666] dark:text-slate-400">
                    {service.deliverables}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.subject)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] dark:text-purple-300 hover:text-[#6E56CF] dark:hover:text-pink-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 rounded-sm"
                  >
                    Inquire
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
