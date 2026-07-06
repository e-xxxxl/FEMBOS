import React from 'react';
import { motion } from 'motion/react';
import { PageId } from '../types';
import LucideIcon from './LucideIcon';

interface SubPageHeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  onNavigate: (page: PageId) => void;
  currentPageLabel: string;
}

export default function SubPageHero({
  title,
  subtitle,
  backgroundImage,
  onNavigate,
  currentPageLabel
}: SubPageHeroProps) {
  return (
    <section className="relative h-[45vh] bg-brand-dark overflow-hidden flex items-center justify-start pt-20" id={`sub-page-hero-${currentPageLabel.toLowerCase()}`}>
      {/* Background Image with subtle scaling */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-65"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      {/* Gradient Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-brand-dark/45" />

      {/* Decorative vertical lines */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 border-l border-white/5 pointer-events-none" />

      {/* Content wrapper */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-end pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          {/* Section tagline */}
          <span className="inline-block text-xs md:text-sm font-bold tracking-widest text-primary-red uppercase font-display mb-3">
            {subtitle}
          </span>
          {/* Main Title */}
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6 font-display">
            {title}
          </h1>

          {/* Breadcrumbs Navigation */}
          <nav className="flex items-center gap-2.5 text-[10px] md:text-xs font-bold uppercase tracking-widest font-mono text-gray-400">
            <button 
              onClick={() => onNavigate('home')} 
              className="hover:text-primary-red transition-colors cursor-pointer"
            >
              Consortium Home
            </button>
            <LucideIcon name="ChevronRight" className="w-3.5 h-3.5 text-gray-600 shrink-0" />
            <span className="text-white">
              {currentPageLabel}
            </span>
          </nav>
        </motion.div>
      </div>
    </section>
  );
}
