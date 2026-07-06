import React, { useState, useEffect, useRef } from 'react';
import { STATISTICS } from '../data';
import RevealAnimation from './RevealAnimation';

interface CounterProps {
  value: number;
  duration?: number;
}

function CounterNumber({ value, duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [value, duration, hasStarted]);

  return <span ref={elementRef}>{count}</span>;
}

export default function AnimatedCounter() {
  return (
    <section className="bg-brand-dark text-white py-16 md:py-24 border-b border-white/5 relative overflow-hidden" id="statistics-section">
      {/* Decorative corporate geometry background */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-primary-red/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-10 bottom-0 w-80 h-80 bg-white/2 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
          {STATISTICS.map((stat, idx) => (
            <RevealAnimation 
              key={stat.id} 
              variant="fade-up" 
              delay={idx * 0.15}
              className="flex flex-col items-center text-center lg:items-start lg:text-left pt-8 sm:pt-0 lg:px-8 first:pl-0"
            >
              <div className="flex items-baseline mb-2">
                <span className="text-5xl md:text-6xl font-extrabold tracking-tight text-white font-display">
                  <CounterNumber value={stat.value} />
                </span>
                <span className="text-3xl md:text-4xl font-bold text-primary-red ml-1 font-display">
                  {stat.suffix}
                </span>
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-primary-red font-display mb-2">
                {stat.label}
              </h3>
              <p className="text-xs md:text-sm text-gray-400 font-light max-w-xs leading-relaxed">
                {stat.description}
              </p>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
