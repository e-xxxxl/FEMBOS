import React from 'react';
import { PageId } from '../types';
import { INDUSTRIES } from '../data';
import SubPageHero from '../components/SubPageHero';
import SectionHeading from '../components/SectionHeading';
import RevealAnimation from '../components/RevealAnimation';
import IndustryCard from '../components/IndustryCard';
import LucideIcon from '../components/LucideIcon';
import CTASection from '../components/CTASection';

interface IndustriesViewProps {
  onNavigate: (page: PageId) => void;
}

export default function IndustriesView({ onNavigate }: IndustriesViewProps) {
  const sectorsDetail = [
    {
      id: "energy-matrix",
      title: "Energy & Infrastructure Matrix",
      desc: "Supplying bulk refined petroleum products to power generation networks, trans-ocean shipping lines, and heavy metal smelters across West Africa and Europe.",
      capabilities: [
        "Automated downsream bunkering and fuel tracking.",
        "Secure lease management of heavy petroleum tank farms.",
        "Quality certification and anti-contamination guarantees."
      ],
      icon: "Droplet",
      image: "https://res.cloudinary.com/dhkzg2gfk/image/upload/v1783423217/matthew-henry-yETqkLnhsUI-unsplash_pmpjt7.jpg"
    },
    {
      id: "mining-matrix",
      title: "Solid Minerals Extraction Desk",
      desc: "Sourcing, validating, and trading high-grade solid minerals. We establish direct joint-ventures with local miners, ensuring raw products meet specific global specifications.",
      capabilities: [
        "Double-tier geoscientific field exploration.",
        "Triple-check laboratory assay validating and certification.",
        "Eco-restoration of excavation landscapes."
      ],
      icon: "Pickaxe",
      image: "https://res.cloudinary.com/dhkzg2gfk/image/upload/v1783421505/albert-hyseni-Sy_8KuxLwBI-unsplash_dkbdl1.jpg"
    },
    {
      id: "logistics-matrix",
      title: "Maritime & Supply Chain Brokerage",
      desc: "Eliminating trans-border trade bottlenecks. We manage high-hazard cargo transport, bulk cargo custom clearings, and international regulatory licensing.",
      capabilities: [
        "Multimodal ocean-freight forwarding and port logistics.",
        "Escrow brokerage and Letter of Credit checking.",
        "Licensed custom clearances inside high-friction terminals."
      ],
      icon: "Globe",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "hospitality-matrix",
      title: "Premium Hospitality & Suites",
      desc: "Operating boutique executive guest suites and serviced real estate. We specialize in hosting international corporate executives and state trade delegations.",
      capabilities: [
        "Fully serviced corporate apartment design and logistics.",
        "Round-the-clock security and personal guide arrangements.",
        "Strategic hotel investments and feasibility audit desks."
      ],
      icon: "Hotel",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="w-full bg-white overflow-hidden" id="industries-page">
      {/* Page Hero */}
      <SubPageHero 
        title="Fueling progress. Sourcing mineral resources."
        subtitle="Global Industry presence"
        backgroundImage="https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1920&q=85"
        onNavigate={onNavigate}
        currentPageLabel="Our industries"
      />

      {/* Main Sector Cards Grid */}
      <section className="py-24 bg-white" id="industries-intro">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <SectionHeading 
            title="Consolidated industrial presence." 
            subtitle="Core Industry Sectors" 
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {INDUSTRIES.map((ind, idx) => (
              <IndustryCard 
                key={ind.id} 
                industry={ind} 
                index={idx} 
              />
            ))}
          </div>

        </div>
      </section>

      {/* Deep Dive Sector Matrix Rows (Alternating Layouts) */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-100" id="industries-deep-dive">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-24">
          
          <SectionHeading 
            title="Operational execution matrices." 
            subtitle="Technical specifications" 
            alignment="center"
          />

          {sectorsDetail.map((sec, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={sec.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}
              >
                
                {/* Text column (7 spans if isEven, else 5) */}
                <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <RevealAnimation variant={isEven ? 'fade-right' : 'fade-left'}>
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="w-12 h-12 bg-white flex items-center justify-center border border-gray-200 text-primary-red shadow-sm">
                        <LucideIcon name={sec.icon} className="w-5 h-5" />
                      </div>
                      <h3 className="text-2xl font-extrabold text-brand-dark font-display uppercase tracking-tight">
                        {sec.title}
                      </h3>
                    </div>

                    <p className="text-gray-600 text-sm md:text-base font-light leading-relaxed mb-6">
                      {sec.desc}
                    </p>

                    <div className="flex flex-col gap-3.5">
                      {sec.capabilities.map((cap, cIdx) => (
                        <div key={cIdx} className="flex gap-3">
                          <LucideIcon name="CheckCircle2" className="w-5 h-5 text-primary-red shrink-0 mt-0.5" />
                          <span className="text-xs md:text-sm text-gray-500 font-light leading-normal">
                            {cap}
                          </span>
                        </div>
                      ))}
                    </div>
                  </RevealAnimation>
                </div>

                {/* Media Image column (5 spans if isEven, else 7) */}
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <RevealAnimation variant="scale-in">
                    <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden border border-gray-200 shadow-xl">
                      <img 
                        src={sec.image} 
                        alt={sec.title} 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                      />
                    </div>
                  </RevealAnimation>
                </div>

              </div>
            );
          })}

        </div>
      </section>

      {/* Corporate Call to Action */}
      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
