import React from 'react';
import RevealAnimation from './RevealAnimation';
import LucideIcon from './LucideIcon';
import { PageId } from '../types';

interface CTASectionProps {
  onNavigate: (page: PageId) => void;
}

export default function CTASection({ onNavigate }: CTASectionProps) {
  return (
    <section className="relative bg-primary-red py-20 md:py-28 overflow-hidden" id="cta-section">
      {/* Decorative corporate layout assets (geometric faint watermark lines) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(17,17,17,0.15),transparent)] pointer-events-none" />
      <div className="absolute left-0 top-0 w-full h-full opacity-10 bg-[linear-gradient(45deg,transparent_45%,#ffffff_45%,#ffffff_55%,transparent_55%)] bg-[length:30px_30px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Statement Column */}
          <div className="lg:col-span-8 text-white">
            <RevealAnimation variant="fade-up">
              <span className="inline-block px-3.5 py-1.5 bg-white/10 text-white text-xs font-bold tracking-widest uppercase mb-6">
                Next-Gen Operational Scale
              </span>
            </RevealAnimation>

            <RevealAnimation variant="fade-up" delay={0.15}>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 font-display leading-[1.15]">
                Ready to explore a partnership with Fembos Global?
              </h2>
            </RevealAnimation>

            <RevealAnimation variant="fade-up" delay={0.25}>
              <p className="text-base md:text-xl text-white/80 font-light leading-relaxed max-w-2xl">
                Whether entering a new industrial sector, securing a raw mineral desk, or restructuring global distribution workflows, we are ready to deploy.
              </p>
            </RevealAnimation>
          </div>

          {/* Call-to-Actions Column */}
          <div className="lg:col-span-4 flex flex-col gap-6 justify-center">
            <RevealAnimation variant="fade-up" delay={0.3}>
              <button
                onClick={() => onNavigate('contact')}
                className="group relative w-full py-4 px-8 bg-brand-dark hover:bg-black text-white text-sm font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-3 shadow-xl cursor-pointer"
                id="cta-btn-contact"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Initiate Advisory
                  <LucideIcon name="ArrowRight" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
                <span className="absolute inset-0 w-0 bg-white/5 transition-all duration-300 group-hover:w-full -z-0" />
              </button>
            </RevealAnimation>

            <RevealAnimation variant="fade-up" delay={0.4}>
              <div className="flex flex-col gap-3 border-t border-white/20 pt-6 text-white text-center sm:text-left">
                <span className="text-xs uppercase tracking-widest text-white/70 font-semibold font-display">
                  Or Speak directly with our executive desk
                </span>
                
                <div className="flex flex-col sm:flex-row justify-center sm:justify-start gap-4 text-sm font-bold">
                  <a href="tel:+2349163636033" className="flex items-center gap-2 text-white hover:text-brand-dark transition-colors duration-300 justify-center">
                    <LucideIcon name="Phone" className="w-4 h-4" />
                     +234 916 363 6033
                  </a>
                  <a href="mailto:info@fembosglobalservices.com" className="flex items-center gap-2 text-white hover:text-brand-dark transition-colors duration-300 justify-center">
                    <LucideIcon name="Mail" className="w-4 h-4" />
                    info@fembosglobalservices.com
                  </a>
                </div>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
}
