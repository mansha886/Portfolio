import React, {useEffect, useState} from 'react';
import {Menu, Moon, Sun, X} from 'lucide-react';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'skills', label: 'Skills'},
  {id: 'portfolio', label: 'Portfolio'},
  {id: 'services', label: 'Services'},
  {id: 'contact', label: 'Contact'},
];

export const Navbar: React.FC<NavbarProps> = ({theme, onToggleTheme, activeSection}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / total)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#F8F8F5]/90 dark:bg-[#0B0F19]/90 backdrop-blur-md border-b border-[#171717]/10 dark:border-white/10 transition-colors duration-300">
      {/* Scroll progress indicator */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 origin-left transition-transform duration-75"
        style={{transform: `scaleX(${scrollProgress})`}}
      />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6 md:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg font-bold tracking-tight bg-gradient-to-r from-[#171717] to-[#6E56CF] dark:from-purple-400 dark:via-pink-400 dark:to-blue-400 bg-clip-text text-transparent whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400 rounded-sm"
        >
          Manisha Puri
        </a>

        {/* Zone 2: Top navigation bar staying visible across desktop & tablet */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              data-active={activeSection === item.id ? 'true' : 'false'}
              className={`nav-link-underline text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400 rounded-sm ${
                activeSection === item.id
                  ? 'text-[#171717] dark:text-white'
                  : 'text-[#5C5C5C] hover:text-[#171717] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme toggle + primary action (and mobile menu button) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#171717]/12 dark:border-slate-700/80 bg-white/70 dark:bg-slate-900/70 text-[#171717] dark:text-slate-200 hover:border-purple-400/60 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 shadow-md shadow-purple-500/20 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[#171717]/12 dark:border-slate-700/80 text-[#171717] dark:text-slate-200 hover:bg-[#F0F0ED] dark:hover:bg-slate-800/80 transition-colors duration-150"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#171717]/10 dark:border-white/10 bg-[#F8F8F5] dark:bg-[#0B0F19] px-5 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#F0F0ED] dark:bg-slate-800/80 text-[#171717] dark:text-white'
                    : 'text-[#5C5C5C] dark:text-slate-300 hover:text-[#171717] dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="mt-3 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white"
            >
              Let&apos;s Talk
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
