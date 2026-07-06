/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import ServicesView from './views/ServicesView';
import IndustriesView from './views/IndustriesView';
import ApproachView from './views/ApproachView';
import ContactView from './views/ContactView';
import LucideIcon from './components/LucideIcon';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string>("mining");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Track window scroll behaviors (Progress Line and Scroll-to-Top trigger)
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setCurrentPage('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render correct view based on active page route
  const renderPageContent = () => {
    switch (currentPage) {
      case 'about':
        return <AboutView onNavigate={handleNavigate} />;
      case 'services':
        return <ServicesView onNavigate={handleNavigate} selectedServiceId={selectedServiceId} />;
      case 'industries':
        return <IndustriesView onNavigate={handleNavigate} />;
      case 'approach':
        return <ApproachView onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactView onNavigate={handleNavigate} />;
      case 'home':
      default:
        return <HomeView onNavigate={handleNavigate} onSelectService={handleSelectService} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-brand-dark flex flex-col font-sans select-none antialiased">
      
      {/* 1. Fixed Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-[3px] bg-white/10 z-[100] pointer-events-none">
        <div 
          className="h-full bg-primary-red transition-all duration-100 ease-out" 
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* 2. Sticky Brand Header / Navbar */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* 3. Main Workspace Transition Wrapper */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPageContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 4. Comprehensive Site Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* 5. Scroll-To-Top Interactive Widget */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-50 p-3.5 bg-primary-red hover:bg-red-700 text-white shadow-2xl transition-all duration-300 border border-red-500/20 cursor-pointer"
            aria-label="Scroll to top of portal"
            id="btn-scroll-to-top"
          >
            <LucideIcon name="ChevronRight" className="w-5 h-5 transform -rotate-90" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
