import React from 'react';
import { motion } from 'motion/react';
import { Service } from '../types';
import LucideIcon from './LucideIcon';

interface ServiceCardProps {
  service: Service;
  index: number;
  onSelect: (serviceId: string) => void;
  key?: any;
}

export default function ServiceCard({ service, index, onSelect }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative h-[380px] bg-white border border-gray-100 overflow-hidden flex flex-col justify-between transition-all duration-500 hover:border-primary-red hover:shadow-[0_20px_50px_rgba(200,16,46,0.06)]"
      id={`service-card-${service.id}`}
    >
      {/* Upper Color Strip Accent */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gray-100 group-hover:bg-primary-red transition-colors duration-500" />

      {/* Card Content Wrapper */}
      <div className="p-8 relative z-10">
        {/* Dynamic Header & Icon Row */}
        <div className="flex justify-between items-start mb-6">
          <div className="w-14 h-14 bg-gray-50 group-hover:bg-primary-red/10 flex items-center justify-center transition-colors duration-500 border border-gray-100 group-hover:border-primary-red/20">
            <LucideIcon name={service.iconName} className="w-6 h-6 text-gray-700 group-hover:text-primary-red transition-colors duration-500" />
          </div>
          <span className="text-4xl font-extrabold font-mono text-gray-100 group-hover:text-primary-red/10 transition-colors duration-500 select-none">
            0{index + 1}
          </span>
        </div>

        {/* Text Details */}
        <h3 className="text-xl font-bold tracking-tight text-brand-dark mb-3 font-display transition-colors duration-300 group-hover:text-primary-red">
          {service.title}
        </h3>
        
        <p className="text-sm text-gray-500 font-light leading-relaxed line-clamp-3 group-hover:text-gray-600 transition-colors duration-300">
          {service.description}
        </p>
      </div>

      {/* Decorative Bottom Image Overlay (shown elegantly on hover) */}
      <div className="relative h-28 w-full overflow-hidden">
        {/* Underlay Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
          style={{ backgroundImage: `url(${service.image})` }}
        />
        {/* Dark Red gradient over the background image */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/80 to-transparent transition-opacity duration-500" />
        
        {/* Interaction Action Link */}
        <div className="absolute inset-0 p-6 flex items-end justify-between z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-300 font-display">
            Operational Scope
          </span>
          <button
            onClick={() => onSelect(service.id)}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-primary-red transition-colors duration-300 cursor-pointer"
            id={`btn-learn-more-${service.id}`}
          >
            Explore Portfolio
            <LucideIcon name="ArrowRight" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
