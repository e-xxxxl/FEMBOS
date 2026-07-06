import React from 'react';
import { PageId } from '../types';
import SubPageHero from '../components/SubPageHero';
import SectionHeading from '../components/SectionHeading';
import RevealAnimation from '../components/RevealAnimation';
import LucideIcon from '../components/LucideIcon';
import CTASection from '../components/CTASection';

interface ApproachViewProps {
  onNavigate: (page: PageId) => void;
}

export default function ApproachView({ onNavigate }: ApproachViewProps) {
  const stepsDetail = [
    {
      num: "01",
      title: "Discovery & Operational Advisory",
      desc: "Every partnership begins with exhaustive analysis. We inspect compliance criteria, import-export tariffs, safety codes, and buyer specifications.",
      features: ["Local regulatory checks", "Risk mitigation analysis", "Commercial feasibility assessment"]
    },
    {
      num: "02",
      title: "Strategic Blueprinting & Contracting",
      desc: "Our financial and logistical planners design an air-tight supply chain blueprint. We secure escrow allocations and coordinate with port terminals.",
      features: ["Custom freight routing", "Letter of Credit synchronization", "Bunkering location mapping"]
    },
    {
      num: "03",
      title: "Field Mobilization & Extraction",
      desc: "We deploy Fembos field supervisors directly to extraction coordinates or loading berths. High-grade materials are packed and monitored under video check.",
      features: ["Concession site supervision", "Real-time convoy tracking", "Rigid occupational safety standards"]
    },
    {
      num: "04",
      title: "Double-Tier Assay Certification",
      desc: "Before export loading, we secure independent triple assay checks. Every metric is certified to match contract grades.",
      features: ["SGS / Bureau Veritas validation", "Assay seal placement", "Customs clearance filing"]
    },
    {
      num: "05",
      title: "Continuous Lifecycle Support",
      desc: "We don't end relationships on receipt. We provide deep metrics, coordinate tax files, and initiate future shipment allocations.",
      features: ["Post-delivery compliance logs", "Operational optimizations", "Annual contract renewals"]
    }
  ];

  return (
    <div className="w-full bg-white overflow-hidden" id="approach-page">
      {/* Page Hero */}
      <SubPageHero 
        title="Predictable operations inside complex corridors."
        subtitle="Our Approach & ESG"
        backgroundImage="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1920&q=85"
        onNavigate={onNavigate}
        currentPageLabel="Our approach"
      />

      {/* Narrative Section: The Fembos Standard */}
      <section className="py-24 bg-white" id="approach-standard">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-6">
              <SectionHeading 
                title="Smarter risk mitigation for heavy industrial projects." 
                subtitle="The Fembos Standard" 
              />
              <RevealAnimation variant="fade-up" delay={0.25}>
                <p className="text-gray-600 text-base md:text-lg font-light leading-relaxed mb-6">
                  Operating in high-value sectors like Mining and Oil & Gas requires more than capital. It requires a relentless focus on logistics discipline and absolute compliance.
                </p>
              </RevealAnimation>
              <RevealAnimation variant="fade-up" delay={0.35}>
                <p className="text-gray-500 text-sm font-light leading-relaxed mb-8">
                  At Fembos Global Services, we have eliminated the standard inefficiencies of trans-border brokerage. By establishing direct physical oversight at every waypoint—from concession sites to shipping terminals—we insulate our clients from delays, quality disputes, and sudden compliance shifts.
                </p>
              </RevealAnimation>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: "ShieldCheck", title: "Double-Tier Assay Checks", text: "We secure triple testing at elite state laboratories to confirm mineral grade consistency." },
                  { icon: "Clock", title: "Strict Transit Scheduling", text: "Our direct port handlers secure loading priorities, avoiding demurrage penalties." },
                  { icon: "Briefcase", title: "Complete Customs Escort", text: "All international customs files are prepared, stamped, and audited by our in-house trade specialists." },
                  { icon: "FileCheck2", title: "Verified ESG Alignment", text: "We pay fair mining wages, sponsor community schools, and fund landscape restoration." }
                ].map((box, idx) => (
                  <RevealAnimation key={idx} variant="scale-in" delay={idx * 0.1} className="bg-gray-50 border border-gray-100 p-6">
                    <LucideIcon name={box.icon} className="w-8 h-8 text-primary-red mb-4" />
                    <h4 className="text-sm font-bold text-brand-dark uppercase tracking-wider font-display mb-2">{box.title}</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">{box.text}</p>
                  </RevealAnimation>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Sequential Process Deep Dive */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-100" id="approach-steps-deep">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
          
          <SectionHeading 
            title="The Lifecycle: From Advisory to Trade." 
            subtitle="The operational loop" 
            alignment="center"
          />

          <div className="flex flex-col gap-8 mt-12">
            {stepsDetail.map((step, idx) => (
              <RevealAnimation 
                key={step.num} 
                variant="fade-up" 
                delay={idx * 0.1}
                className="bg-white border border-gray-100 p-8 md:p-10 flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between hover:shadow-xl hover:border-primary-red transition-all duration-300"
              >
                
                {/* Number & Basic Description */}
                <div className="flex gap-6 items-start lg:w-2/3">
                  <span className="text-4xl md:text-5xl font-extrabold font-mono text-primary-red/25 select-none shrink-0">
                    {step.num}
                  </span>
                  <div>
                    <h4 className="text-lg md:text-xl font-bold text-brand-dark uppercase tracking-wider font-display mb-3">
                      {step.title}
                    </h4>
                    <p className="text-xs md:text-sm text-gray-500 font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>

                {/* Scope features list */}
                <div className="flex flex-col gap-2 bg-gray-50/50 p-4 border border-gray-100 lg:w-1/3 w-full">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-mono mb-1">
                    Activity Checklist
                  </span>
                  {step.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex gap-2 items-center">
                      <LucideIcon name="CheckCircle2" className="w-3.5 h-3.5 text-primary-red shrink-0" />
                      <span className="text-xs text-gray-600 font-light">{feat}</span>
                    </div>
                  ))}
                </div>

              </RevealAnimation>
            ))}
          </div>

        </div>
      </section>

      {/* Environmental & Social Governance (ESG) Section */}
      <section className="py-24 bg-brand-dark text-white relative" id="esg-statement">
        {/* Subtle background overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(200,16,46,0.06),transparent)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Image column */}
            <div className="lg:col-span-5">
              <RevealAnimation variant="scale-in">
                <div className="relative aspect-[3/4] bg-white/2 overflow-hidden border border-white/5">
                  <img 
                    src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80" 
                    alt="Sustainable industrial"
                    className="w-full h-full object-cover grayscale opacity-80"
                  />
                  <div className="absolute inset-0 bg-brand-dark/45 mix-blend-multiply" />
                </div>
              </RevealAnimation>
            </div>

            {/* Right text details */}
            <div className="lg:col-span-7">
              <SectionHeading 
                title="Environmental & Social Governance" 
                subtitle="Consortium ESG" 
                className="text-white"
              />

              <RevealAnimation variant="fade-up" delay={0.25}>
                <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed mb-6">
                  Heavy extraction and downstream trading carry real responsibilities. We ensure our mining joint-ventures pay living wages, strictly prohibit any forms of exploitative labor, and sponsor educational infrastructure in host villages.
                </p>
              </RevealAnimation>

              <div className="flex flex-col gap-6 mt-8 divide-y divide-white/10">
                {[
                  { title: "Landscape Reforestation", desc: "Every solid mineral concession has a funded rehabilitation plan. We re-level, replace topsoil, and replant indigenous vegetation immediately upon extraction completion." },
                  { title: "Host Village Empowerment", desc: "We reinvest a fixed percentage of all regional trade earnings into clean borehole water wells, solar street lighting, and primary medical support desks." },
                  { title: "Zero Environmental Leaks", desc: "Our downstream energy bunkering teams operate under strict oil-spill compliance, using high-pressure safety systems during vessel fuel pumping." }
                ].map((item, idx) => (
                  <RevealAnimation key={idx} variant="fade-up" delay={0.3 + idx * 0.1} className="flex gap-4 pt-6 first:pt-0">
                    <div className="w-10 h-10 bg-white/5 flex items-center justify-center border border-white/10 text-primary-red shrink-0">
                      <LucideIcon name="CheckCircle2" className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white uppercase tracking-wider font-display">{item.title}</h4>
                      <p className="text-xs text-gray-400 font-light mt-1.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </RevealAnimation>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Corporate Call to Action */}
      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
