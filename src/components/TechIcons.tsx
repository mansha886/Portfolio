import React from 'react';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Film,
  LayoutGrid,
  MonitorSmartphone,
  Palette,
  PenTool,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type {SkillItem} from '../data/portfolio';

interface TechIconProps {
  iconKey: SkillItem['iconKey'];
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({iconKey, className = 'w-4 h-4'}) => {
  switch (iconKey) {
    case 'c':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M15.2 9.4A4 4 0 1 0 15.2 14.6"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'java':
      return <Terminal className={className} aria-hidden="true" />;
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3C9.2 3 8.5 4.2 8.5 5.8V8H12.5V9H6.8C4.8 9 3.5 10.4 3.5 12.8C3.5 15.2 4.8 16.5 6.8 16.5H8.5V14.2C8.5 12.4 9.8 11 11.7 11H15.2C16.7 11 17.8 9.9 17.8 8.4V5.8C17.8 4.1 16.3 3 12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 21C14.8 21 15.5 19.8 15.5 18.2V16H11.5V15H17.2C19.2 15 20.5 13.6 20.5 11.2C20.5 8.8 19.2 7.5 17.2 7.5H15.5V9.8C15.5 11.6 14.2 13 12.3 13H8.8C7.3 13 6.2 14.1 6.2 15.6V18.2C6.2 19.9 7.7 21 12 21Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'php':
      return <Code2 className={className} aria-hidden="true" />;
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10.5 10.5V15.5C10.5 16.6 9.8 17.2 8.7 17.2C8 17.2 7.5 16.9 7.2 16.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16.8 11.4C16.3 10.8 15.5 10.5 14.7 10.5C13.6 10.5 13 11.1 13 11.9C13 12.8 13.8 13.2 15 13.5C16.2 13.8 17 14.3 17 15.4C17 16.5 16.1 17.2 14.8 17.2C13.7 17.2 12.9 16.8 12.4 16.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 3.5H19.5L18.1 18.2L12 20.5L5.9 18.2L4.5 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.5 8H15.5M9 12H15L14.5 15.8L12 16.6L9.5 15.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css3':
      return <LayoutGrid className={className} aria-hidden="true" />;
    case 'responsive':
      return <MonitorSmartphone className={className} aria-hidden="true" />;
    case 'uiux':
      return <PenTool className={className} aria-hidden="true" />;
    case 'graphic':
      return <Palette className={className} aria-hidden="true" />;
    case 'aftereffects':
      return <Film className={className} aria-hidden="true" />;
    case 'nuke':
      return <Cpu className={className} aria-hidden="true" />;
    case 'mocha':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'ai':
      return <BrainCircuit className={className} aria-hidden="true" />;
    case 'ml':
      return <Cpu className={className} aria-hidden="true" />;
    case 'data':
      return <Database className={className} aria-hidden="true" />;
    case 'security':
      return <ShieldCheck className={className} aria-hidden="true" />;
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
};
