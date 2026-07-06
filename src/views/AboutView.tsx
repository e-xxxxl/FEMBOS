import React from 'react';
import { PageId } from '../types';
import SubPageHero from '../components/SubPageHero';
import SectionHeading from '../components/SectionHeading';
import RevealAnimation from '../components/RevealAnimation';
import LucideIcon from '../components/LucideIcon';
import CTASection from '../components/CTASection';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  const milestones = [
    {
      year: "2014",
      title: "Consortium Foundation",
      desc: "Incepted with a clear vision to bridge cross-sector resource operations, delivering trade advisory and structural raw materials."
    },
    {
      year: "2018",
      title: "Mining Division Mobilization",
      desc: "Acquired direct interest and joint-venture supervision inside solid mineral concessions. Successfully exported high-grade columbite and lead-zinc ores."
    },
    {
      year: "2021",
      title: "Downstream Energy Expansion",
      desc: "Secured petroleum storage leasing and Downstream licensing. Began distributing diesel and premium motor spirits to heavy factories."
    },
    {
      year: "2024",
      title: "Export Terminal Integration",
      desc: "Integrated solid mineral and agricultural product shipping brokerage, ensuring reliable customs clearing and direct vessel loading at major sea terminals."
    },
    {
      year: "2026",
      title: "Consolidated Global Operations",
      desc: "Unified multiple operational divisions into a singular, high-performance multinational matrix, providing streamlined corporate services."
    }
  ];

  const values = [
    {
      icon: "ShieldCheck",
      title: "Frictionless Compliance",
      desc: "We enforce strict double-checking on export regulations, local mining laws, and trade broker laws."
    },
    {
      icon: "TrendingUp",
      title: "Uncompromising Quality",
      desc: "We never compromise on grade. Independent assay checking is performed on every raw mineral lot before port loading."
    },
    {
      icon: "Users2",
      title: "Direct Supervisory Grip",
      desc: "We do not leave execution to unmonitored third parties. Our supervisors are active on fields and marine berths."
    },
    {
      icon: "Award",
      title: "Bilateral Alignment",
      desc: "Linking emerging resources with sophisticated markets via safe legal, financial, and logistics networks."
    }
  ];

  return (
    <div className="w-full bg-white overflow-hidden" id="about-us-page">
      {/* Page Hero */}
      <SubPageHero 
        title="Leading with integrity. Executing with precision."
        subtitle="About our consortium"
        backgroundImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85"
        onNavigate={onNavigate}
        currentPageLabel="About us"
      />

      {/* Main Narrative Section */}
      <section className="py-24 bg-white" id="consortium-bio">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Editorial Text column */}
            <div className="lg:col-span-7">
              <SectionHeading 
                title="A diversified framework optimized for complex international commerce."
                subtitle="Consortium Profile"
              />

              <RevealAnimation variant="fade-up" delay={0.25}>
                <p className="text-gray-600 text-base md:text-lg font-light leading-relaxed mb-6">
                  Fembos Global Services Limited operates at the absolute intersection of physical mineral mining, agricultural commodities export, real estate, and procurement services. Based out of Abuja, Nigeria, we resolve supply chain friction and provide institutional reliability to public and private partners nationwide.
                </p>
              </RevealAnimation>

              <RevealAnimation variant="fade-up" delay={0.35}>
                <p className="text-gray-500 text-sm font-light leading-relaxed mb-8">
                  Our corporate philosophy is based on the rigid preservation of trust. In sectors frequently troubled by compliance challenges and operational volatility, Fembos acts as a secure anchor. We implement elite Western compliance procedures, strict environmental mitigation models, and exhaustive third-party laboratory audits, guaranteeing that what is contracted is exactly what is delivered.
                </p>
              </RevealAnimation>

              <div className="border-l-4 border-primary-red pl-6 py-2 italic text-gray-700 text-sm md:text-base font-light mb-8 bg-gray-50/50 pr-4">
                "Our global presence is defined by local responsibility. We prove our worth by executing complex downstream energy supply and mineral exploration under challenging circumstances with total predictability."
              </div>
            </div>

            {/* Visual Collage column */}
            <div className="lg:col-span-5 relative">
              <RevealAnimation variant="scale-in">
                <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden shadow-2xl border border-gray-100">
                  <img 
                    src="https://images.unsplash.com/photo-1542060748-10c28b629f6f?auto=format&fit=crop&w=800&q=80" 
                    alt="Corporate execution"
                    className="w-full h-full object-cover grayscale"
                  />
                  <div className="absolute inset-0 bg-brand-dark/20 mix-blend-multiply" />
                </div>
              </RevealAnimation>
              {/* Overlapping small visual accent card */}
              <div className="absolute -bottom-8 -left-8 bg-brand-dark p-6 text-white max-w-[240px] shadow-2xl hidden md:block">
                <span className="text-primary-red text-xs font-bold font-mono tracking-widest block mb-2">ABUJA HEADQUARTERS</span>
                <p className="text-[11px] text-gray-400 font-light leading-relaxed">
                  Headquartered in Garki, Abuja FCT, managing central administration, regulatory compliance, and joint-venture field audits.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Historical Milestones Timeline */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-100" id="historical-milestones">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <SectionHeading 
            title="Our corporate evolution." 
            subtitle="The Timeline" 
            alignment="center"
          />

          <div className="relative max-w-4xl mx-auto mt-16 flex flex-col gap-12">
            
            {/* Center line for desktop timeline */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1px] bg-gray-200 transform md:-translate-x-1/2 -z-10" />

            {milestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <RevealAnimation 
                  key={milestone.year} 
                  variant={isEven ? 'fade-right' : 'fade-left'}
                  className={`flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 relative`}
                >
                  {/* Circle Indicator */}
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-primary-red border-4 border-white shadow transform -translate-y-0.5 md:-translate-x-1/2 z-10" />

                  {/* Empty Spacer Column for layout on Desktop */}
                  <div className="hidden md:block w-1/2" />

                  {/* Active Card Column */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12">
                    <div className="bg-white p-8 border border-gray-100 hover:border-primary-red hover:shadow-lg transition-all duration-300">
                      <span className="text-3xl font-extrabold text-primary-red font-display leading-none block mb-2">
                        {milestone.year}
                      </span>
                      <h4 className="text-lg font-bold text-brand-dark uppercase tracking-wider font-display mb-3">
                        {milestone.title}
                      </h4>
                      <p className="text-xs md:text-sm text-gray-500 font-light leading-relaxed">
                        {milestone.desc}
                      </p>
                    </div>
                  </div>
                </RevealAnimation>
              );
            })}

          </div>
        </div>
      </section>

      {/* Core Operational Values Section */}
      <section className="py-24 bg-white" id="core-operational-values">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <SectionHeading 
            title="Rigid standards we live by." 
            subtitle="Core Values" 
            alignment="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {values.map((v, idx) => (
              <RevealAnimation 
                key={idx} 
                variant="fade-up" 
                delay={idx * 0.15}
                className="bg-gray-50 border border-gray-100 p-8 flex flex-col justify-between h-full group hover:border-primary-red hover:bg-white transition-all duration-300"
              >
                <div>
                  <div className="w-12 h-12 bg-white flex items-center justify-center border border-gray-100 text-primary-red mb-6 group-hover:bg-primary-red group-hover:text-white transition-all duration-300 shadow-sm">
                    <LucideIcon name={v.icon} className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-brand-dark uppercase tracking-wider font-display mb-3">
                    {v.title}
                  </h4>
                  <p className="text-xs md:text-sm text-gray-500 font-light leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </RevealAnimation>
            ))}
          </div>

        </div>
      </section>

      {/* Executive Desk Section (High design credentials) */}
      <section className="py-24 bg-gray-50 border-t border-gray-100" id="executive-desk">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            <div className="lg:col-span-4">
              <SectionHeading 
                title="Consortium Governance" 
                subtitle="The executive team" 
              />
              <RevealAnimation variant="fade-up">
                <p className="text-gray-500 text-xs md:text-sm font-light leading-relaxed mb-6">
                  Our global actions are guided by experienced operational engineers, compliance veterans, and trade finance strategists who maintain strict oversight across every physical and virtual trade corridor we operate.
                </p>
              </RevealAnimation>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                {
                  name: "Femi Johnson",
                  role: "Managing Director & Founder",
                  specialty: "Mineral corridors, corporate joint-ventures, international licensing.",
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80"
                },
                {
                  name: "Barr. Richard Cole",
                  role: "Head of Compliance & Legal",
                  specialty: "Local mineral regulations, customs brokerage compliance, and corporate contract arbitration.",
                  image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80"
                }
              ].map((exec, idx) => (
                <RevealAnimation key={idx} variant="fade-up" delay={idx * 0.2}>
                  <div className="bg-white border border-gray-100 p-6 flex items-center gap-6 shadow-sm hover:shadow-xl transition-all duration-300">
                    <img 
                      src={exec.image} 
                      alt={exec.name}
                      className="w-20 h-20 rounded-none object-cover grayscale border border-gray-100 shrink-0"
                    />
                    <div>
                      <h4 className="text-base font-bold text-brand-dark uppercase tracking-wider font-display">{exec.name}</h4>
                      <span className="text-[10px] text-primary-red font-bold uppercase tracking-wider block mb-2">{exec.role}</span>
                      <p className="text-xs text-gray-500 font-light leading-relaxed">{exec.specialty}</p>
                    </div>
                  </div>
                </RevealAnimation>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* Corporate Call to Action */}
      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
