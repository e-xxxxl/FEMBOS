import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HERO_SLIDES } from '../data';
import LucideIcon from './LucideIcon';
import { PageId } from '../types';

interface HeroCarouselProps {
  onNavigate: (page: PageId) => void;
}

export default function HeroCarousel({ onNavigate }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const totalSlides = HERO_SLIDES.length;

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    if (isPlaying) {
      timeoutRef.current = setTimeout(nextSlide, 7000); // 7 seconds slide duration
    }
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [activeIndex, isPlaying]);

  const slide = HERO_SLIDES[activeIndex];

  return (
    <div 
      className="relative w-full h-[90vh] md:h-screen bg-brand-dark overflow-hidden flex items-center"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
      id="hero-carousel-container"
    >
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Subtle Ken Burns Zoom Effect */}
          <motion.div
            initial={{ scale: 1.05 }}
            animate={{ scale: 1.12 }}
            transition={{ duration: 7, ease: "linear" }}
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          {/* High-Contrast Corporate Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/70 via-brand-dark/60 to-transparent md:bg-brand-dark/65" />
        </motion.div>
      </AnimatePresence>

      {/* Slide Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
              exit: { opacity: 0, transition: { duration: 0.3 } }
            }}
            className="max-w-3xl"
          >
            {/* Tagline / Subtitle */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
              }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="w-8 h-[2px] bg-primary-red"></span>
              <span className="text-xs md:text-sm font-bold tracking-widest text-primary-red uppercase font-display">
                {slide.subtitle}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 font-display leading-[1.1]"
            >
              {slide.title}
            </motion.h1>

            {/* Description Paragraph */}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
              }}
              className="text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl font-light"
            >
              {slide.description}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
              }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => onNavigate(slide.link as PageId)}
                className="group relative px-6 py-3.5 bg-primary-red hover:bg-red-700 text-white font-medium text-sm tracking-wider uppercase transition-all duration-300 overflow-hidden cursor-pointer"
                id={`hero-cta-primary-${slide.id}`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  {slide.primaryCtaText}
                  <LucideIcon name="ArrowRight" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
                <span className="absolute inset-0 w-0 bg-brand-dark transition-all duration-300 group-hover:w-full -z-0" />
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="group px-6 py-3.5 bg-transparent hover:bg-white/10 text-white font-medium text-sm tracking-wider uppercase border border-white/30 hover:border-white transition-all duration-300 cursor-pointer"
                id={`hero-cta-secondary-${slide.id}`}
              >
                {slide.secondaryCtaText}
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Manual Controls - Arrows */}
      <div className="absolute bottom-10 right-6 md:right-12 z-20 flex items-center gap-3">
        <button
          onClick={prevSlide}
          className="p-3 bg-brand-dark/40 hover:bg-primary-red text-white border border-white/10 hover:border-primary-red transition-all duration-300 cursor-pointer"
          aria-label="Previous slide"
          id="hero-btn-prev"
        >
          <LucideIcon name="ChevronLeft" className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="p-3 bg-brand-dark/40 hover:bg-primary-red text-white border border-white/10 hover:border-primary-red transition-all duration-300 cursor-pointer"
          aria-label="Next slide"
          id="hero-btn-next"
        >
          <LucideIcon name="ChevronRight" className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Progress Bars Indicator (Custom elite design) */}
      <div className="absolute bottom-10 left-6 md:left-12 z-20 flex items-center gap-4">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setActiveIndex(idx)}
            className="group flex flex-col items-start gap-1 text-left cursor-pointer"
            id={`hero-indicator-${s.id}`}
          >
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-bold tracking-widest font-mono transition-colors duration-300 ${idx === activeIndex ? 'text-primary-red' : 'text-gray-500'}`}>
                0{s.id}
              </span>
            </div>
            {/* Visual Progress Bar */}
            <div className="w-12 md:w-20 h-[3px] bg-white/20 relative overflow-hidden">
              {idx === activeIndex && (
                <motion.div
                  initial={{ left: "-100%" }}
                  animate={{ left: "0%" }}
                  transition={{ duration: 7, ease: "linear" }}
                  className="absolute inset-0 bg-primary-red"
                />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
