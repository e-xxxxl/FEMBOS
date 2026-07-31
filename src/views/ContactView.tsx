import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from '../types';
import SubPageHero from '../components/SubPageHero';
import SectionHeading from '../components/SectionHeading';
import RevealAnimation from '../components/RevealAnimation';
import LucideIcon from '../components/LucideIcon';

interface ContactViewProps {
  onNavigate: (page: PageId) => void;
}

// Points at the standalone contact API (see /fembos-server/index.js). Set
// NEXT_PUBLIC_CONTACT_API_URL (or VITE_CONTACT_API_URL, depending on your
// bundler) in .env for staging/production deployments.
const CONTACT_API_URL = 'https://fembos-server.onrender.com/api/contact';

const SECTORS = [
  { value: 'mining', label: 'Mining & Solid Mineral Resources' },
  { value: 'oil-gas', label: 'Oil & Gas Downstream Bunkering' },
  { value: 'trade', label: 'International Maritime & Commerce Brokerage' },
  { value: 'hospitality', label: 'Hospitality Property Investment' },
  { value: 'workforce', label: 'Workforce & Strategic Staffing Placements' },
  { value: 'services', label: 'Global Advisory & Shared Services' }
];

const INITIAL_FORM = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  sector: 'mining',
  message: ''
};

export default function ContactView({ onNavigate }: ContactViewProps) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result?.error || 'Something went wrong. Please try again.');
      }

      setSubmitStatus('success');
      setFormData(INITIAL_FORM);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'We could not transmit your briefing. Please try again.'
      );
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white overflow-hidden" id="contact-us-page">
      {/* Page Hero */}
      <SubPageHero 
        title="Initiate advisory with our global desk."
        subtitle="Contact Registry"
        backgroundImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85"
        onNavigate={onNavigate}
        currentPageLabel="Contact"
      />

      {/* Main Form & Information Section */}
      <section className="py-24 bg-white" id="contact-workspace">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Form Intake (7 spans) */}
            <div className="lg:col-span-7 bg-gray-50 border border-gray-100 p-8 md:p-12 shadow-sm" id="contact-form-card">
              
              <SectionHeading 
                title="Consortium Briefing Portal" 
                subtitle="Partner intake" 
                className="mb-8"
              />

              <p className="text-gray-500 text-xs md:text-sm font-light leading-relaxed mb-8">
                Please complete the briefing form below with accurate corporate specifications. Our advisory desk will review and assign an executive partner within 24 business hours.
              </p>

              <AnimatePresence mode="wait">
                {submitStatus === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-brand-dark text-white p-8 border border-primary-red flex flex-col gap-4 text-center items-center py-12"
                    id="contact-success-banner"
                  >
                    <div className="w-14 h-14 rounded-full bg-primary-red/10 border border-primary-red/20 flex items-center justify-center text-primary-red mb-3">
                      <LucideIcon name="CheckCircle2" className="w-8 h-8" />
                    </div>
                    <h4 className="text-lg md:text-xl font-bold uppercase tracking-wider font-display text-white">
                      Advisory Request Recorded
                    </h4>
                    <p className="text-xs text-gray-400 font-light leading-relaxed max-w-sm">
                      Your partner intake files have been securely transmitted to the Fembos General Secretariat. A reference confirmation code has been dispatched to your executive email.
                    </p>
                    <button
                      onClick={() => setSubmitStatus('idle')}
                      className="mt-6 px-6 py-2.5 bg-primary-red hover:bg-red-700 text-white text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer"
                    >
                      Dispatch Another Brief
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    onSubmit={handleSubmit} 
                    className="flex flex-col gap-6"
                    id="partner-intake-form"
                  >

                    {submitStatus === 'error' && (
                      <div
                        className="border border-red-600/30 bg-red-600/5 px-4 py-3 flex items-start gap-3"
                        id="contact-error-banner"
                      >
                        <LucideIcon name="AlertTriangle" className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <p className="text-[11px] text-red-700 font-light leading-relaxed">
                          {errorMsg}
                        </p>
                      </div>
                    )}
                    
                    {/* Double input row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark font-display">
                          Executive Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="e.g. Richard Cole"
                          className="w-full bg-white border border-gray-200 focus:border-primary-red px-4 py-3 text-xs focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark font-display">
                          Corporate / Entity Name *
                        </label>
                        <input
                          type="text"
                          required
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          placeholder="e.g. Vanguard Resources Ltd"
                          className="w-full bg-white border border-gray-200 focus:border-primary-red px-4 py-3 text-xs focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Email and Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark font-display">
                          Secure Corporate Email *
                        </label>
                        <input
                          type="email"
                          required
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="e.g. m.adebayo@fembos.com.ng"
                          className="w-full bg-white border border-gray-200 focus:border-primary-red px-4 py-3 text-xs focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark font-display">
                          Direct Contact Line *
                        </label>
                        <input
                          type="tel"
                          required
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. +234 (0) 803 288 0794"
                          className="w-full bg-white border border-gray-200 focus:border-primary-red px-4 py-3 text-xs focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Sector select option */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark font-display">
                        Designated Industrial Sector *
                      </label>
                      <select
                        name="sector"
                        value={formData.sector}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-gray-200 focus:border-primary-red px-4 py-3 text-xs focus:outline-none transition-colors"
                      >
                        {SECTORS.map((s) => (
                          <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message textarea */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark font-display">
                        Partnership Briefing Details *
                      </label>
                      <textarea
                        required
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={6}
                        placeholder="Please detail your mineral grade, logistics parameters, tonnage targets, or real estate specifications..."
                        className="w-full bg-white border border-gray-200 focus:border-primary-red px-4 py-3 text-xs focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    {/* Submit button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative w-full py-4 bg-primary-red hover:bg-red-700 text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 disabled:opacity-50 cursor-pointer overflow-hidden"
                      id="btn-dispatch-briefing"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {isSubmitting ? "Securing Communications Transmit..." : "Dispatch Briefing to Executive Secretary"}
                        {!isSubmitting && <LucideIcon name="ArrowRight" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />}
                      </span>
                    </button>

                  </motion.form>
                )}
              </AnimatePresence>

            </div>

            {/* Right Column: Address and Registry details (5 spans) */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              
              {/* Registry Details Panel */}
              <div className="bg-brand-dark text-white p-8 border border-white/5 flex flex-col gap-6">
                <span className="text-[10px] font-bold text-primary-red uppercase tracking-widest font-mono">
                  Registry Credentials
                </span>
                
                <h3 className="text-xl font-bold tracking-tight uppercase font-display border-b border-white/10 pb-4">
                  Fembos Global Services Limited
                </h3>

                <div className="flex flex-col gap-4 text-xs font-light text-gray-400">
                  <div className="flex gap-4">
                    <LucideIcon name="MapPin" className="w-5 h-5 text-primary-red shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white uppercase block tracking-wider text-[10px] mb-1">HQ Address</span>
                      Suite B8, SC I, HALIMA PLAZA, PLOT 1495,<br />
                      BALANGA STREET, AREA 11, Garki,<br />
                      Abuja FCT, Nigeria
                    </div>
                  </div>

                  <div className="flex gap-4 border-t border-white/5 pt-4">
                    <LucideIcon name="MessageSquare" className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white uppercase block tracking-wider text-[10px] mb-1">WhatsApp Chat</span>
                      <a 
                        href="https://api.whatsapp.com/message/XFQLWKYG6ZMEN1?autoload=1&app_absent=0" 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-green-400 hover:text-green-300 font-bold transition-colors block"
                      >
                        Start Live Conversation
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4 border-t border-white/5 pt-4">
                    <LucideIcon name="Phone" className="w-5 h-5 text-primary-red shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white uppercase block tracking-wider text-[10px] mb-1">Direct Contacts</span>
                      <a href="tel:07932880794" className="hover:text-primary-red transition-colors block">+44 (0) 7932 880 794</a>
                    </div>
                  </div>

                  <div className="flex gap-4 border-t border-white/5 pt-4">
                    <LucideIcon name="Mail" className="w-5 h-5 text-primary-red shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white uppercase block tracking-wider text-[10px] mb-1">General Inquiries</span>
                      <a href="mailto:info@fembosglobalservices.com" className="hover:text-primary-red transition-colors">info@fembosglobalservices.com</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Warning notice */}
              <div className="border border-yellow-500/20 bg-yellow-500/5 p-6 flex gap-4">
                <LucideIcon name="ShieldCheck" className="w-6 h-6 text-yellow-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-yellow-600 font-display">
                    Secure Communications Screening
                  </h4>
                  <p className="text-[11px] text-gray-500 font-light mt-1.5 leading-relaxed">
                    All correspondence, mineral grade specifications, and financial escrow parameters are securely logged. No unsolicited marketing brokers will be reviewed.
                  </p>
                </div>
              </div>

              {/* Styled Maps Vector Placeholder (HQ) */}
              <div className="border border-gray-100 h-64 bg-gray-50 relative overflow-hidden flex flex-col items-center justify-center">
                {/* Roads lines */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#111111_1px,transparent_1px)] bg-[size:12px_12px]" />
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-200 transform -rotate-12" />
                <div className="absolute top-1/3 left-0 w-full h-[1.5px] bg-gray-200 transform rotate-45" />
                <div className="absolute left-1/2 top-0 w-[2px] h-full bg-gray-200" />
                
                {/* Marker */}
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="relative flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-red opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-primary-red"></span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-dark font-display bg-white px-3 py-1 border border-gray-200 shadow-sm">
                    Fembos HQ Abuja, Garki
                  </span>
                </div>
                
                <div className="absolute bottom-3 left-3 text-[9px] font-mono text-gray-400">
                  © Google Maps Vector Grid Renderer v1.0
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
}