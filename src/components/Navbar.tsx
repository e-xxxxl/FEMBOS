import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from '../types';
import LucideIcon from './LucideIcon';
import navlogo from '../../assets/navlogo.png';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Our Services', hasDropdown: true },
    { id: 'industries', label: 'Industries' },
    { id: 'approach', label: 'Our Approach' },
  ];

  const handleNavClick = (pageId: PageId) => {
    onNavigate(pageId);
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-brand-dark/95 backdrop-blur-md py-4 shadow-xl border-b border-white/5' 
            : 'bg-gradient-to-b from-brand-dark/70 to-transparent py-6'
        }`}
        id="main-site-header"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Brand Image */}
          <button 
            onClick={() => handleNavClick('home')} 
            className="text-left group cursor-pointer"
            id="logo-button"
          >
            <img
              src={navlogo}
              alt="FEMBOS Global Services"
              className="h-14 w-auto object-contain"
            />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <div 
                key={item.id} 
                className="relative"
                onMouseEnter={() => item.hasDropdown && setIsDropdownOpen(true)}
                onMouseLeave={() => item.hasDropdown && setIsDropdownOpen(false)}
              >
                <button
                  onClick={() => handleNavClick(item.id as PageId)}
                  className={`relative py-2 text-xs font-bold uppercase tracking-widest font-display transition-colors duration-300 flex items-center gap-1 cursor-pointer ${
                    currentPage === item.id 
                      ? 'text-primary-red' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                  id={`nav-item-${item.id}`}
                >
                  {item.label}
                  {item.hasDropdown && (
                    <LucideIcon name="ChevronDown" className={`w-3 h-3 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  )}

                  {/* Micro-animated Active Bottom Border */}
                  {currentPage === item.id && (
                    <motion.span 
                      layoutId="activeNavBorder" 
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-primary-red"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>

                {/* Submenu Dropdown */}
                {item.hasDropdown && (
                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-64 bg-brand-dark/95 backdrop-blur-md border border-white/10 p-4 shadow-2xl flex flex-col gap-2"
                      >
                        <button
                          onClick={() => handleNavClick('services')}
                          className="text-left px-3 py-2 text-[11px] font-bold text-gray-300 hover:text-primary-red uppercase tracking-wider border-l-2 border-transparent hover:border-primary-red transition-all duration-200 cursor-pointer"
                        >
                          All Core Sectors
                        </button>
                        <hr className="border-white/5 my-1" />
                        <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold px-3">Sectors</span>
                        <div className="flex flex-col gap-1">
                          <button onClick={() => handleNavClick('services')} className="text-left px-3 py-1.5 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer">Mining & Minerals</button>
                          <button onClick={() => handleNavClick('services')} className="text-left px-3 py-1.5 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer">Oil & Gas Downstream</button>
                          <button onClick={() => handleNavClick('services')} className="text-left px-3 py-1.5 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer">International Brokerage</button>
                          <button onClick={() => handleNavClick('services')} className="text-left px-3 py-1.5 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer">Workforce Solutions</button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Header Action Button */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleNavClick('contact')}
              className="group relative px-6 py-2.5 bg-primary-red text-white text-[10px] font-bold uppercase tracking-widest transition-all duration-300 overflow-hidden cursor-pointer"
              id="header-cta-btn"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Get in touch
                <LucideIcon name="ArrowRight" className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="absolute inset-0 w-0 bg-brand-dark transition-all duration-300 group-hover:w-full -z-0" />
            </button>
          </div>

          {/* Tablet & Mobile Menu Toggle Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-primary-red transition-colors cursor-pointer"
            aria-label="Toggle mobile menu"
            id="mobile-menu-toggle"
          >
            <LucideIcon name={isMobileMenuOpen ? 'X' : 'Menu'} className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Fullscreen Sliding Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 w-full sm:w-96 bg-brand-dark/95 backdrop-blur-xl z-40 p-8 pt-28 flex flex-col justify-between border-l border-white/5"
            id="mobile-drawer-menu"
          >
            {/* Nav List */}
            <div className="flex flex-col gap-6">
              <span className="text-[10px] font-bold text-primary-red uppercase tracking-widest font-mono">
                System Navigation
              </span>
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id as PageId)}
                    className={`text-left text-xl font-bold font-display uppercase tracking-wider py-2 transition-colors cursor-pointer ${
                      currentPage === item.id ? 'text-primary-red pl-2 border-l-2 border-primary-red' : 'text-white hover:text-primary-red'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Quick Contacts Footer */}
            <div className="flex flex-col gap-6 border-t border-white/10 pt-8">
              <div className="flex flex-col gap-3 text-xs text-gray-400">
                <a href="tel:+2349163636033" className="flex items-center gap-3 hover:text-white transition-colors">
                  <LucideIcon name="Phone" className="w-4 h-4 text-primary-red" />
                   +234 916 363 6033
                </a>
                <a href="mailto:info@fembosglobalservices.com" className="flex items-center gap-3 hover:text-white transition-colors">
                  <LucideIcon name="Mail" className="w-4 h-4 text-primary-red" />
                  info@fembosglobalservices.com
                </a>
              </div>

              <button
                onClick={() => handleNavClick('contact')}
                className="w-full py-3 bg-primary-red hover:bg-red-700 text-white text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
              >
                Get In Touch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
