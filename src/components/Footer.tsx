import React from 'react';
import {Facebook, Github, Linkedin, Mail, MessageCircle} from 'lucide-react';
import {PROFILE} from '../data/portfolio';

const FOOTER_LINKS = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'skills', label: 'Skills'},
  {id: 'portfolio', label: 'Portfolio'},
  {id: 'services', label: 'Services'},
  {id: 'contact', label: 'Contact'},
];

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <footer className="bg-[#F0F0ED] dark:bg-[#101624] border-t border-[#171717]/10 dark:border-slate-800/80 py-12 transition-colors duration-300">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="font-display text-base font-semibold text-[#171717] dark:text-white">
              Designed &amp; Built by Manisha Puri.
            </p>
            <p className="text-xs text-[#666666] dark:text-slate-400 mt-1 tabular-nums">
              © {year} Manisha Puri · Kathmandu, Nepal
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll(item.id);
                }}
                className="text-xs font-medium text-[#5C5C5C] dark:text-slate-400 hover:text-[#171717] dark:hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg border border-[#171717]/12 dark:border-slate-700 inline-flex items-center justify-center text-[#5C5C5C] dark:text-slate-300 hover:text-[#171717] dark:hover:text-white hover:border-purple-400 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-lg border border-[#171717]/12 dark:border-slate-700 inline-flex items-center justify-center text-[#5C5C5C] dark:text-slate-300 hover:text-[#171717] dark:hover:text-white hover:border-purple-400 transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-lg border border-[#171717]/12 dark:border-slate-700 inline-flex items-center justify-center text-[#5C5C5C] dark:text-slate-300 hover:text-[#171717] dark:hover:text-white hover:border-purple-400 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-lg border border-[#171717]/12 dark:border-slate-700 inline-flex items-center justify-center text-[#5C5C5C] dark:text-slate-300 hover:text-[#171717] dark:hover:text-white hover:border-purple-400 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.socials.email}
              aria-label="Email Manisha Puri"
              className="w-9 h-9 rounded-lg border border-[#171717]/12 dark:border-slate-700 inline-flex items-center justify-center text-[#5C5C5C] dark:text-slate-300 hover:text-[#171717] dark:hover:text-white hover:border-purple-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
