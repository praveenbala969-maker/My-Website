import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Sparkles, PhoneCall } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (pageId: PageId) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="fixed w-full z-50 top-0 glass border-b border-white/5 transition-all">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between" id="main-navigation">
          {/* Brand Logo */}
          <button 
            onClick={() => handleNavClick('home')} 
            className="text-2xl font-extrabold tracking-tighter flex items-center gap-2.5 text-white group outline-none"
            id="nav-logo"
          >
            <span className="w-9 h-9 bg-gradient-to-tr from-sky-500 to-sky-300 rounded-xl flex items-center justify-center italic text-slate-950 font-black shadow-lg shadow-sky-500/30 group-hover:scale-105 transition-transform border border-sky-300/40">
              N
            </span>
            <span>
              NEXUS<span className="text-sky-400">DIGITAL</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8" id="desktop-nav-links">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-link-${item.id}`}
                  className={`text-sm font-medium transition-all relative py-1 ${
                    isActive ? 'text-sky-400 font-semibold' : 'text-sky-100/70 hover:text-sky-300'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-sky-400 rounded-full shadow-[0_0_8px_#38bdf8] animate-fade-in" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => handleNavClick('contact')}
              id="nav-cta-btn"
              className="px-6 py-2.5 bg-sky-400 hover:bg-sky-300 text-slate-950 rounded-full text-sm font-bold transition-all shadow-lg shadow-sky-400/25 hover:shadow-sky-400/40 transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle"
            className="md:hidden p-2 text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-[60] glass-modal bg-[#030816]/95 md:hidden flex flex-col justify-between p-8 backdrop-blur-2xl animate-fade-in"
          id="mobile-drawer-menu"
        >
          <div className="flex items-center justify-between border-b border-sky-500/20 pb-6">
            <div className="text-xl font-extrabold flex items-center gap-2 text-white">
              <span className="w-8 h-8 bg-gradient-to-tr from-sky-500 to-sky-300 rounded-lg flex items-center justify-center text-slate-950 font-black italic">N</span>
              NEXUS<span className="text-sky-400">DIGITAL</span>
            </div>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-sky-200/70 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col gap-6 text-2xl font-bold py-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left transition-colors flex items-center justify-between ${
                  activePage === item.id ? 'text-sky-400' : 'text-slate-200 hover:text-sky-300'
                }`}
              >
                <span>{item.label}</span>
                {activePage === item.id && <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />}
              </button>
            ))}
          </div>

          <div className="space-y-4 pt-6 border-t border-sky-500/20">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-4 bg-sky-400 text-slate-950 font-bold rounded-xl shadow-lg shadow-sky-400/30 flex items-center justify-center gap-2 text-base hover:bg-sky-300 transition-colors"
            >
              <PhoneCall className="w-5 h-5" />
              <span>Schedule Strategy Call</span>
            </button>
            <p className="text-xs text-center text-sky-200/50">
              partnerships@nexusdigital.io
            </p>
          </div>
        </div>
      )}
    </>
  );
};
