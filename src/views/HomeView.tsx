import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId, Service } from '../types';
import { SERVICES, INDUSTRIES, PROCESS_STEPS, TESTIMONIALS, PARTNER_LOGOS } from '../data';
import HeroCarousel from '../components/HeroCarousel';
import AnimatedCounter from '../components/AnimatedCounter';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import IndustryCard from '../components/IndustryCard';
import CTASection from '../components/CTASection';
import RevealAnimation from '../components/RevealAnimation';
import LucideIcon from '../components/LucideIcon';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onSelectService: (serviceId: string) => void;
}

export default function HomeView({ onNavigate, onSelectService }: HomeViewProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div className="w-full bg-white overflow-hidden" id="homepage-container">
      {/* 1. Hero Fullscreen Carousel */}
      <HeroCarousel onNavigate={onNavigate} />

      {/* 2. Statistical Highlights */}
      <AnimatedCounter />

      {/* 3. About Section (Premium Two-column editorial layout) */}
      <section className="py-24 bg-white relative" id="about-introduction">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Column: Media collage */}
            <div className="lg:col-span-6 relative">
              <RevealAnimation variant="fade-right">
                <div className="relative aspect-[4/5] w-full max-w-md bg-gray-100 border border-gray-100 overflow-hidden shadow-2xl">
                  <img 
                    src="https://res.cloudinary.com/dhkzg2gfk/image/upload/v1783434844/ant-rozetsky-SLIFI67jv5k-unsplash_girvgz.jpg" 
                    alt="Corporate briefing"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-out"
                  />
                  {/* Floating Absolute Statistic Badge */}
                  <div className="absolute -bottom-6 -right-6 md:right-[-20px] bg-primary-red p-6 text-white max-w-[200px] shadow-2xl">
                    <span className="block text-4xl font-extrabold font-display">100%</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-200 mt-1 block leading-tight">
                      Compliance and Asset Cleared
                    </span>
                  </div>
                </div>
              </RevealAnimation>

              {/* Offset decorative block element */}
              <div className="absolute -left-4 -top-4 w-24 h-24 border-t-2 border-l-2 border-primary-red -z-10" />
            </div>

            {/* Right Column: Narrative Copy */}
            <div className="lg:col-span-6">
              <SectionHeading 
                title="One consortium. Many industries." 
                subtitle="Who we are" 
                alignment="left"
              />
              
              <RevealAnimation variant="fade-up" delay={0.25}>
                <p className="text-gray-600 text-base md:text-lg font-light leading-relaxed mb-6">
                  Fembos Global Services Limited is a diversified Nigerian enterprise built to operate seamlessly across high-impact industries. We combine technical field expertise, robust compliance, and strategic ground-level networks to deliver complex initiatives with absolute predictability.
                </p>
              </RevealAnimation>

              <RevealAnimation variant="fade-up" delay={0.35}>
                <p className="text-gray-500 text-sm font-light leading-relaxed mb-8">
                  We maintain critical trade desks and field supervisors directly at mining concessions, distribution depots, and marine terminals, ensuring that quality standards, safety protocols, and contract timelines are strictly honored. We operate on long-term relationships, not transactional gains.
                </p>
              </RevealAnimation>

              {/* Small Timeline checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { title: "Corporate Integrity", desc: "Fully licensed in mining and energy distribution." },
                  { title: "Rigorous Assay Checking", desc: "Every shipment is certified by premium laboratories." },
                  { title: "Bespoke Delivery", desc: "Tailored commercial routes reduce transit hazards." },
                  { title: "Zero-Incident Mandate", desc: "Strictly enforcing OSHA & local safety parameters." }
                ].map((item, idx) => (
                  <RevealAnimation key={idx} variant="fade-up" delay={0.4 + idx * 0.1} className="flex gap-3">
                    <LucideIcon name="CheckCircle2" className="w-5 h-5 text-primary-red shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-brand-dark uppercase tracking-wider">{item.title}</h4>
                      <p className="text-xs text-gray-500 font-light mt-0.5">{item.desc}</p>
                    </div>
                  </RevealAnimation>
                ))}
              </div>

              <RevealAnimation variant="fade-up" delay={0.6}>
                <button
                  onClick={() => onNavigate('about')}
                  className="group relative px-6 py-3 bg-brand-dark hover:bg-primary-red text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer"
                  id="btn-about-more"
                >
                  <span className="flex items-center gap-2">
                    Review Our History
                    <LucideIcon name="ArrowRight" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </button>
              </RevealAnimation>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Core Services Cards Section */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-100" id="homepage-services">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <SectionHeading 
              title="Delivering excellence across essential sectors." 
              subtitle="Core services" 
              alignment="left"
              className="mb-0"
            />
            <RevealAnimation variant="fade-left">
              <button
                onClick={() => onNavigate('services')}
                className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary-red hover:text-brand-dark transition-colors duration-300 cursor-pointer"
                id="btn-all-services"
              >
                View all sector portfolios
                <LucideIcon name="ArrowRight" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </RevealAnimation>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service, idx) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                index={idx} 
                onSelect={onSelectService} 
              />
            ))}
          </div>

        </div>
      </section>

      {/* 5. Industries (Image-overlay cards) */}
      <section className="py-24 bg-brand-dark text-white relative" id="homepage-industries">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading 
            title="Strategic presence in vital global industries." 
            subtitle="Industrial sectors" 
            alignment="left"
            className="text-white"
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

      {/* 6. Why Choose Us (Split layout with Feature cards) */}
      <section className="py-24 bg-white relative" id="why-choose-us">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Column: Content Statement & Checklist */}
            <div className="lg:col-span-5">
              <SectionHeading 
                title="Engineered for reliability. Trusted for scale." 
                subtitle="Why choose us" 
              />
              
              <RevealAnimation variant="fade-up" delay={0.25}>
                <p className="text-gray-600 text-sm md:text-base font-light leading-relaxed mb-8">
                  We are not simple middle-agents. Fembos maintains a dedicated team of engineers, regulatory attorneys, and logistics managers on-site to verify quality, speed, and safety at every stage.
                </p>
              </RevealAnimation>

              {/* Bullet Timeline Checklist */}
              <div className="flex flex-col gap-6">
                {[
                  { icon: "ShieldCheck", title: "Complete Regulatory Clearance", desc: "We handle all export permissions, local mining licenses, and assay verifications, ensuring absolute compliance with international and local laws." },
                  { icon: "Compass", title: "Global Logistics Network", desc: "Our deep maritime, port-handling, and freight forwarding partnerships enable smooth transport from heavy extraction zones to overseas delivery harbors." },
                  { icon: "Users2", title: "Qualified Professional Crews", desc: "Fembos deploys specialized staff certified in risk mitigation, downstream petroleum monitoring, and heavy mineral handling." }
                ].map((item, idx) => (
                  <RevealAnimation key={idx} variant="fade-up" delay={0.3 + idx * 0.1} className="flex gap-4">
                    <div className="w-12 h-12 bg-gray-50 flex items-center justify-center border border-gray-100 shrink-0 text-primary-red">
                      <LucideIcon name={item.icon} className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-brand-dark uppercase tracking-wider font-display">{item.title}</h4>
                      <p className="text-xs text-gray-500 font-light mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </RevealAnimation>
                ))}
              </div>
            </div>

            {/* Right Column: Grid of Feature Cards & Image overlay */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
              {/* Feature Box 1 */}
              <RevealAnimation variant="scale-in" delay={0.1}>
                <div className="p-8 bg-gray-50 border border-gray-100 group hover:border-primary-red hover:bg-white transition-all duration-300 h-full">
                  <span className="text-primary-red text-sm font-mono font-bold block mb-3">01 / SECURED TRADING</span>
                  <h4 className="text-lg font-bold text-brand-dark uppercase font-display mb-2">Assigned Escrow Protection</h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">
                    We utilize top-tier corresponding banks and strict letter-of-credit processes to ensure fully insulated, fraud-free international trade.
                  </p>
                </div>
              </RevealAnimation>

              {/* Feature Box 2 */}
              <RevealAnimation variant="scale-in" delay={0.2}>
                <div className="p-8 bg-gray-50 border border-gray-100 group hover:border-primary-red hover:bg-white transition-all duration-300 h-full">
                  <span className="text-primary-red text-sm font-mono font-bold block mb-3">02 / ASSAY CERTIFIED</span>
                  <h4 className="text-lg font-bold text-brand-dark uppercase font-display mb-2">Double Assay Validation</h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">
                    All minerals we source undergo independent, triple-checked laboratory testing to verify exact grade compliance.
                  </p>
                </div>
              </RevealAnimation>

              {/* Feature Box 3 */}
              <RevealAnimation variant="scale-in" delay={0.3}>
                <div className="p-8 bg-gray-50 border border-gray-100 group hover:border-primary-red hover:bg-white transition-all duration-300 h-full">
                  <span className="text-primary-red text-sm font-mono font-bold block mb-3">03 / GROUND REVELATION</span>
                  <h4 className="text-lg font-bold text-brand-dark uppercase font-display mb-2">On-Site Security Officers</h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">
                    All heavy extraction and high-value logistics convoys are escorted by certified on-site security professionals.
                  </p>
                </div>
              </RevealAnimation>

              {/* Image box placeholder (editorial beauty) */}
              <RevealAnimation variant="scale-in" delay={0.4} className="h-full">
                <div className="relative aspect-square sm:aspect-auto h-full w-full bg-gray-100 overflow-hidden min-h-[200px]">
                  <img 
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80" 
                    alt="Corporate cargo"
                    className="w-full h-full object-cover grayscale"
                  />
                  <div className="absolute inset-0 bg-brand-dark/45 mix-blend-multiply" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-between text-white z-10">
                    <span className="text-[10px] tracking-widest font-bold uppercase font-display text-primary-red">Operational Logistics</span>
                    <span className="text-sm font-bold uppercase tracking-wider font-display">Sustaining industrial flows with unmatched efficiency.</span>
                  </div>
                </div>
              </RevealAnimation>

            </div>

          </div>
        </div>
      </section>

      {/* 7. Our Process Section (Dynamic sequential timeline layout) */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-100" id="our-process-timeline">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <SectionHeading 
            title="Rigorous frameworks. Seamless execution." 
            subtitle="Our approach" 
            alignment="center"
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-16 relative">
            
            {/* Connecting horizontal line for large displays */}
            <div className="hidden lg:block absolute top-1/4 left-0 w-full h-[1px] bg-gray-200 -z-10" />

            {PROCESS_STEPS.map((step, idx) => (
              <RevealAnimation 
                key={step.number} 
                variant="fade-up" 
                delay={idx * 0.15}
                className="relative bg-white border border-gray-100 p-8 flex flex-col gap-6 shadow-sm hover:shadow-xl transition-shadow duration-300 h-full group"
              >
                {/* Step Number Badge */}
                <div className="w-12 h-12 rounded-full bg-gray-50 group-hover:bg-primary-red text-brand-dark group-hover:text-white flex items-center justify-center font-extrabold font-mono text-base border border-gray-100 group-hover:border-primary-red transition-all duration-300">
                  {step.number}
                </div>

                <div className="flex flex-col">
                  <h4 className="text-base font-bold text-brand-dark uppercase tracking-wider font-display mb-2 group-hover:text-primary-red transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </RevealAnimation>
            ))}

          </div>
        </div>
      </section>

      {/* 8. Testimonials Section (Interactive Carousel slider) */}
      <section className="py-24 bg-white relative" id="client-testimonials">
        <div className="max-w-5xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-widest text-primary-red uppercase font-display block mb-3">
              CLIENT TESTIMONIALS
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-brand-dark font-display uppercase tracking-tight">
              Verified Partner Statements
            </h2>
            <div className="mx-auto mt-4 w-12 h-[3px] bg-primary-red"></div>
          </div>

          {/* Testimonial Active Slider Box */}
          <div className="bg-gray-50 border border-gray-100 p-8 md:p-14 relative shadow-md">
            
            {/* Elegant Quote mark */}
            <LucideIcon name="Quote" className="w-12 h-12 text-primary-red/10 absolute top-8 left-8" />

            <div className="relative min-h-[180px] z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col justify-between h-full"
                >
                  <p className="text-base md:text-lg text-gray-700 italic font-light leading-relaxed mb-8">
                    "{TESTIMONIALS[activeTestimonial].quote}"
                  </p>

                  <div className="flex items-center gap-4">
                    <img 
                      src={TESTIMONIALS[activeTestimonial].image} 
                      alt={TESTIMONIALS[activeTestimonial].author}
                      className="w-12 h-12 rounded-full object-cover grayscale"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-brand-dark uppercase tracking-wider">
                        {TESTIMONIALS[activeTestimonial].author}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {TESTIMONIALS[activeTestimonial].role}, <span className="font-bold text-primary-red">{TESTIMONIALS[activeTestimonial].company}</span>
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider arrows */}
            <div className="absolute bottom-8 right-8 flex gap-2">
              <button
                onClick={prevTestimonial}
                className="p-2.5 bg-white hover:bg-primary-red text-gray-600 hover:text-white border border-gray-100 hover:border-primary-red transition-all cursor-pointer"
                aria-label="Previous Testimonial"
                id="testimonial-btn-prev"
              >
                <LucideIcon name="ChevronLeft" className="w-4 h-4" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-2.5 bg-white hover:bg-primary-red text-gray-600 hover:text-white border border-gray-100 hover:border-primary-red transition-all cursor-pointer"
                aria-label="Next Testimonial"
                id="testimonial-btn-next"
              >
                <LucideIcon name="ChevronRight" className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 9. Partners (Scrolling Logo Marquee) */}
      {/* <section className="py-12 bg-gray-50 border-t border-b border-gray-100 overflow-hidden" id="partners-marquee">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-8 justify-between">
          <span className="text-[10px] font-extrabold tracking-widest text-gray-400 uppercase font-mono shrink-0">
            Trusted by global enterprises
          </span>
          
         
          <div className="w-full overflow-hidden relative flex items-center">
            
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-gray-50 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-gray-50 to-transparent z-10" />

            <div className="flex gap-12 animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">
              
              {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((p, idx) => (
                <div 
                  key={idx} 
                  className="inline-flex items-center text-sm font-extrabold tracking-widest text-gray-400 uppercase font-display border border-gray-200 px-5 py-2 bg-white"
                >
                  <span className="w-2 h-2 bg-primary-red mr-2"></span>
                  {p.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* 10. Call to Action Section */}
      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
