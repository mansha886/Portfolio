import {useEffect, useState} from 'react';
import {About} from './components/About';
import {Certifications} from './components/Certifications';
import {Contact} from './components/Contact';
import {CvModal} from './components/CvModal';
import {Education} from './components/Education';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Interests} from './components/Interests';
import {Navbar} from './components/Navbar';
import {ProjectModal} from './components/ProjectModal';
import {Projects} from './components/Projects';
import {Services} from './components/Services';
import {Skills} from './components/Skills';
import type {ProjectItem} from './data/portfolio';

const OBSERVED_SECTIONS = ['home', 'about', 'skills', 'portfolio', 'services', 'contact'];

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        localStorage.setItem('mp-theme', next);
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const handleSelectService = (subject: string) => {
    setPrefilledSubject(subject);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F8F5] text-[#171717] dark:bg-[#0B0F19] dark:text-[#F3F4F6] transition-colors duration-300">
      <Navbar theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />

      <main>
        <Hero />
        <About onOpenCvModal={() => setCvModalOpen(true)} />
        <Skills />
        <Projects onSelectProject={setSelectedProject} />
        <Services onSelectService={handleSelectService} />
        <Education />
        <Certifications />
        <Interests />
        <Contact prefilledSubject={prefilledSubject} />
      </main>

      <Footer />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
