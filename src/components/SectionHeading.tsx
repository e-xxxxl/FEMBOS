import React from 'react';
import RevealAnimation from './RevealAnimation';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center' | 'right';
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  alignment = 'left',
  className = ""
}: SectionHeadingProps) {
  const alignClass = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end"
  };

  return (
    <div className={`flex flex-col ${alignClass[alignment]} mb-12 ${className}`}>
      {subtitle && (
        <RevealAnimation variant="fade-up" delay={0.1}>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-primary-red"></span>
            <span className="text-xs font-semibold tracking-widest text-primary-red uppercase font-display">
              {subtitle}
            </span>
          </div>
        </RevealAnimation>
      )}
      
      <RevealAnimation variant="fade-up" delay={0.2}>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-brand-dark font-display">
          {title}
        </h2>
      </RevealAnimation>
      
      <div className="mt-4 w-12 h-[3px] bg-primary-red"></div>
    </div>
  );
}
