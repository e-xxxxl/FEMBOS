import React from 'react';
import { motion } from 'motion/react';
import { Industry } from '../types';
import LucideIcon from './LucideIcon';

interface IndustryCardProps {
  industry: Industry;
  index: number;
  key?: any;
}

export default function IndustryCard({ industry, index }: IndustryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="group relative h-[450px] bg-brand-dark overflow-hidden flex flex-col justify-end p-8 md:p-10 border border-white/5 cursor-pointer"
      id={`industry-card-${industry.id}`}
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out scale-100 group-hover:scale-108"
        style={{ backgroundImage: `url(${industry.image})` }}
      />
      {/* Standard dark overlay, fading to extra dark at the base */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-brand-dark/20 transition-all duration-500 group-hover:via-brand-dark/60" />
      
      {/* Left thin red border accent on hover */}
      <div className="absolute left-0 top-0 w-[4px] h-0 bg-primary-red transition-all duration-500 group-hover:h-full" />

      {/* Card Content */}
      <div className="relative z-10">
        {/* Industry Tagline */}
        <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-primary-red font-display mb-3 block">
          Sector Portfolio
        </span>

        {/* Title */}
        <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-4 font-display transition-colors duration-300 group-hover:text-primary-red flex items-center justify-between">
          {industry.title}
          <LucideIcon 
            name="ArrowRight" 
            className="w-5 h-5 text-white/50 group-hover:text-primary-red transition-all duration-300 transform -rotate-45 group-hover:rotate-0" 
          />
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-300 font-light leading-relaxed mb-6 transform translate-y-2 opacity-90 transition-all duration-500 group-hover:translate-y-0">
          {industry.description}
        </p>

        {/* Hidden Bullet Highlights (staggered display on hover) */}
        <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 overflow-hidden transition-all duration-500 divide-y divide-white/10 mt-4 border-t border-white/10 pt-4">
          <div className="flex flex-wrap gap-2 pt-2">
            {industry.highlights.map((highlight, idx) => (
              <span 
                key={idx} 
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-white/20 text-white text-[11px] font-medium uppercase tracking-wider transition-colors duration-300"
              >
                <LucideIcon name="CheckCircle2" className="w-3.5 h-3.5 text-primary-red" />
                {highlight}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
