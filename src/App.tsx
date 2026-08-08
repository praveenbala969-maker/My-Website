import React, { useState } from 'react';
import { PageId, PortfolioItem } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { HomeView } from './views/HomeView';
import { ServicesView } from './views/ServicesView';
import { AboutView } from './views/AboutView';
import { PortfolioView } from './views/PortfolioView';
import { ContactView } from './views/ContactView';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<PortfolioItem | null>(null);
  const [contactPrefillNote, setContactPrefillNote] = useState<string>('');

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCaseStudy = (item: PortfolioItem) => {
    setSelectedCaseStudy(item);
  };

  const handleCloseCaseStudy = () => {
    setSelectedCaseStudy(null);
  };

  const handleNavigateToContactWithNote = (note: string) => {
    setContactPrefillNote(note);
    handleNavigate('contact');
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans relative selection:bg-indigo-500 selection:text-white">
      {/* Background Gradient Orbs */}
      <div className="gradient-bg" />

      {/* Navigation Bar */}
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      {/* Main Page Content */}
      <main className="flex-grow pt-20">
        {activePage === 'home' && (
          <HomeView 
            onNavigate={handleNavigate} 
            onOpenCaseStudy={handleOpenCaseStudy}
            onNavigateToContactWithNote={handleNavigateToContactWithNote}
          />
        )}

        {activePage === 'services' && (
          <ServicesView 
            onNavigateToContact={handleNavigateToContactWithNote} 
          />
        )}

        {activePage === 'about' && (
          <AboutView 
            onNavigate={handleNavigate} 
          />
        )}

        {activePage === 'portfolio' && (
          <PortfolioView 
            onOpenCaseStudy={handleOpenCaseStudy} 
            onNavigateToContact={handleNavigateToContactWithNote} 
          />
        )}

        {activePage === 'contact' && (
          <ContactView 
            prefillNote={contactPrefillNote} 
            onClearPrefillNote={() => setContactPrefillNote('')} 
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Global Case Study Modal */}
      <CaseStudyModal 
        item={selectedCaseStudy} 
        onClose={handleCloseCaseStudy} 
        onNavigateToContact={handleNavigateToContactWithNote} 
      />
    </div>
  );
}
