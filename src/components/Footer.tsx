import React, { useState } from 'react';
import { PageId } from '../types';
import LucideIcon from './LucideIcon';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleLinkClick = (pageId: PageId) => {
    onNavigate(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark text-white border-t border-white/5 relative z-10 overflow-hidden" id="main-site-footer">
      {/* Upper content grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Column 1: Brand & Bio (4 spans) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <button 
              onClick={() => handleLinkClick('home')} 
              className="flex items-center gap-2.5 text-left group cursor-pointer self-start"
              id="footer-logo"
            >
              <div className="w-10 h-10 bg-primary-red flex items-center justify-center text-white font-extrabold text-xl font-display">
                F
              </div>
              <div className="flex flex-col">
                <span className="text-white font-extrabold tracking-wider text-base uppercase font-display leading-none">
                  FEMBOS
                </span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mt-1">
                  GLOBAL SERVICES
                </span>
              </div>
            </button>
            
            <p className="text-sm text-gray-400 font-light leading-relaxed max-w-sm">
              Fembos Global Services Limited is a diversified multinational consortium delivering industry leading solutions in mining, energy resources, maritime brokerage, hospitality, and workforce deployment globally.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-2">
              {['facebook', 'instagram', 'linkedin', 'twitter'].map((social) => (
                <a
                  key={social}
                  href={`https://${social}.com`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 bg-white/5 hover:bg-primary-red text-gray-300 hover:text-white border border-white/5 hover:border-primary-red flex items-center justify-center transition-all duration-300 rounded-none"
                  aria-label={`Visit our ${social} page`}
                >
                  <span className="text-xs uppercase font-bold font-mono tracking-tighter">
                    {social.substring(0, 2)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links (2 spans) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary-red font-display">
              Corporate Matrix
            </h4>
            <nav className="flex flex-col gap-3.5">
              {[
                { id: 'home', label: 'Home Portal' },
                { id: 'about', label: 'About Consortium' },
                { id: 'services', label: 'Core Services' },
                { id: 'industries', label: 'Our Industries' },
                { id: 'approach', label: 'Operational Philosophy' },
                { id: 'contact', label: 'Contact Registry' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id as PageId)}
                  className="text-left text-xs font-medium text-gray-400 hover:text-white transition-colors duration-200 uppercase tracking-wider hover:translate-x-1 transform duration-300 cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact & Registry (3 spans) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary-red font-display">
              Contact Desk
            </h4>
            
            <div className="flex flex-col gap-4 text-xs font-light text-gray-400 leading-relaxed">
              <div className="flex items-start gap-3">
                <LucideIcon name="MapPin" className="w-5 h-5 text-primary-red shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-gray-200 block mb-1">Corporate Headquarters</span>
                  SUITE B8, HALIMA PLAZA, PLOT 1495,<br />
                  BALANGA STREET, AREA 11, Garki,<br />
                  Abuja FCT, Nigeria
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/5 pt-3">
                <LucideIcon name="Mail" className="w-5 h-5 text-primary-red shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-gray-200 block mb-1">Corporate Email</span>
                  <a href="mailto:info@fembosglobalservices.com" className="hover:text-white transition-colors">
                    info@fembosglobalservices.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/5 pt-3">
                <LucideIcon name="MessageSquare" className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-gray-200 block mb-1">WhatsApp Chat</span>
                  <a 
                    href="https://api.whatsapp.com/message/XFQLWKYG6ZMEN1?autoload=1&app_absent=0" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-green-400 hover:text-green-300 transition-colors block"
                  >
                    Open Live Conversation
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/5 pt-3">
                <LucideIcon name="Phone" className="w-5 h-5 text-primary-red shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-gray-200 block mb-1">Direct Lines</span>
                  {/* <a href="tel:07932880794" className="hover:text-white transition-colors block">
                    +44 (0) 7932 880 794
                  </a> */}
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter & Map (3 spans) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary-red font-display">
              Intelligence Brief
            </h4>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              Subscribe to our quarterly macroeconomic intelligence memo. No spam.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter executive email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 px-4 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-primary-red transition-all duration-300"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 p-1.5 bg-primary-red hover:bg-red-700 text-white transition-colors"
                  aria-label="Subscribe to newsletter"
                >
                  <LucideIcon name="ArrowRight" className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest transition-opacity">
                  ✓ Successfully Subscribed
                </span>
              )}
            </form>

            {/* Simulated Google Map Placeholder (High-end Vector Styling) */}
            <div className="border border-white/10 h-28 bg-white/2 relative overflow-hidden flex flex-col items-center justify-center group">
              {/* Background blueprint matrix */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:10px_10px]" />
              {/* Stylized geometric lines representing roads */}
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 transform -rotate-12" />
              <div className="absolute top-1/4 left-0 w-full h-[1px] bg-white/10 transform rotate-45" />
              <div className="absolute left-1/3 top-0 w-[1px] h-full bg-white/10" />
              
              {/* Pulse marker */}
              <div className="relative z-10 flex flex-col items-center gap-1.5">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-red opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-red"></span>
                </div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400 font-mono">
                  Abuja, Nigeria HQ
                </span>
              </div>
              
              <div className="absolute bottom-2 right-2 text-[8px] font-mono text-gray-500">
                9.0765° N, 7.3986° E
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright and and Credits */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500 uppercase tracking-widest font-mono">
          <div>
            © {new Date().getFullYear()} Fembos Global Services Limited. All rights reserved.
          </div>
          {/* <div className="flex items-center gap-2">
            <span>Built with precision</span>
            <span className="w-1.5 h-1.5 bg-primary-red rounded-full"></span>
            <span>Nigeria</span>
          </div> */}
        </div>

      </div>
    </footer>
  );
}
