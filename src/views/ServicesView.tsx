import React, { useState } from 'react';
import { PageId } from '../types';
import { SERVICES } from '../data';
import SubPageHero from '../components/SubPageHero';
import SectionHeading from '../components/SectionHeading';
import RevealAnimation from '../components/RevealAnimation';
import LucideIcon from '../components/LucideIcon';
import CTASection from '../components/CTASection';

interface ServicesViewProps {
  onNavigate: (page: PageId) => void;
  selectedServiceId: string;
}

export default function ServicesView({ onNavigate, selectedServiceId }: ServicesViewProps) {
  // Synchronize state with incoming callback parameter, or fallback to the first service
  const initialIndex = SERVICES.findIndex(s => s.id === selectedServiceId);
  const [activeTab, setActiveTab] = useState(initialIndex !== -1 ? initialIndex : 0);

  const activeService = SERVICES[activeTab];

  return (
    <div className="w-full bg-white overflow-hidden" id="services-page">
      {/* Page Hero */}
      <SubPageHero 
        title="Engineering industrial flows across six continents."
        subtitle="Our core services"
        backgroundImage="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1920&q=85"
        onNavigate={onNavigate}
        currentPageLabel="Our services"
      />

      {/* Main Interactive Tab Workspace Section */}
      <section className="py-24 bg-white" id="services-explorer">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <SectionHeading 
            title="Consolidated solutions for heavy enterprise." 
            subtitle="Explore our capabilities" 
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 items-start">
            
            {/* Left Column: Vertical tab list (4 spans) */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono mb-2 block">
                Select Core Division
              </span>

              {SERVICES.map((s, idx) => {
                const isActive = idx === activeTab;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActiveTab(idx)}
                    className={`w-full text-left p-5 transition-all duration-300 border flex items-center justify-between group cursor-pointer ${
                      isActive 
                        ? 'bg-brand-dark border-brand-dark text-white shadow-xl' 
                        : 'bg-gray-50 border-gray-100 hover:border-gray-300 text-brand-dark hover:bg-white'
                    }`}
                    id={`service-tab-btn-${s.id}`}
                  >
                    <div className="flex items-center gap-4">
                      <LucideIcon 
                        name={s.iconName} 
                        className={`w-5 h-5 transition-colors duration-300 ${isActive ? 'text-primary-red' : 'text-gray-500 group-hover:text-primary-red'}`} 
                      />
                      <span className="text-sm font-bold uppercase tracking-wider font-display">
                        {s.title}
                      </span>
                    </div>
                    <LucideIcon 
                      name="ArrowRight" 
                      className={`w-4 h-4 transition-all duration-300 ${isActive ? 'text-primary-red translate-x-0' : 'text-gray-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`} 
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Column: Detailed Workspace card (8 spans) */}
            <div className="lg:col-span-8 bg-gray-50 border border-gray-100 p-8 md:p-12 shadow-sm" id="services-workspace-detail">
              
              <RevealAnimation variant="fade-in" key={activeService.id}>
                
                {/* Image panel */}
                <div className="relative h-64 sm:h-96 w-full bg-gray-100 overflow-hidden mb-8 border border-gray-200">
                  <img 
                    src={activeService.image} 
                    alt={activeService.title} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-out"
                  />
                  {/* Floating active label */}
                  <div className="absolute top-6 left-6 bg-primary-red py-1.5 px-3.5 text-[10px] font-bold text-white uppercase tracking-widest font-mono">
                    Active Operational Division
                  </div>
                </div>

                {/* Narrative core */}
                <div className="flex items-center gap-3 mb-4">
                  <LucideIcon name={activeService.iconName} className="w-8 h-8 text-primary-red" />
                  <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-brand-dark font-display uppercase">
                    {activeService.title}
                  </h3>
                </div>

                <p className="text-gray-700 text-sm md:text-base font-light leading-relaxed mb-6">
                  {activeService.longDescription}
                </p>

                <hr className="border-gray-200 my-8" />

                {/* Features checklists */}
                <h4 className="text-xs font-bold uppercase tracking-widest text-primary-red font-display mb-4">
                  Scope of Activities & Capabilities
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeService.features.map((feat, idx) => (
                    <div key={idx} className="flex gap-3 bg-white p-4 border border-gray-100">
                      <LucideIcon name="CheckCircle2" className="w-5 h-5 text-primary-red shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-600 font-light leading-relaxed">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Sub-action panel */}
                <div className="mt-10 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-mono">
                      Regulatory Standard
                    </span>
                    <span className="text-xs font-semibold text-brand-dark uppercase tracking-wider block mt-1">
                      ISO 9001:2015 & OHSAS 18001 Aligned
                    </span>
                  </div>

                  <button
                    onClick={() => onNavigate('contact')}
                    className="group relative px-6 py-3 bg-brand-dark hover:bg-primary-red text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 overflow-hidden cursor-pointer w-full sm:w-auto text-center"
                    id={`btn-inquire-${activeService.id}`}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Inquire About {activeService.title.split(' ')[0]}
                      <LucideIcon name="ArrowRight" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </button>
                </div>

              </RevealAnimation>

            </div>

          </div>
        </div>
      </section>

      {/* Corporate Call to Action */}
      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
