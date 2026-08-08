import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Github, Linkedin, Twitter, Dribbble, Globe, ShieldCheck } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail('');
        setSubscribed(false);
      }, 4000);
    }
  };

  return (
    <footer className="py-20 border-t border-sky-500/15 glass relative overflow-hidden" id="main-footer">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); onNavigate('home'); }} 
              className="text-2xl font-extrabold tracking-tighter flex items-center gap-2 mb-6 text-white"
            >
              <span className="w-8 h-8 bg-gradient-to-tr from-sky-500 to-sky-300 rounded-lg flex items-center justify-center italic text-slate-950 font-black border border-sky-300/40 shadow-md shadow-sky-500/20">N</span>
              NEXUS<span className="text-sky-400">DIGITAL</span>
            </a>
            <p className="text-sky-100/70 text-sm max-w-sm leading-relaxed mb-6">
              A team of elite engineers and designers crafting the digital backbone of tomorrow's most influential software platforms.
            </p>
            

          </div>

          {/* Capabilities */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-6">Capabilities</h4>
            <ul className="space-y-3 text-sm text-sky-200/60">
              <li><button onClick={() => onNavigate('services')} className="hover:text-sky-400 transition-colors">Enterprise Web</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-sky-400 transition-colors">Mobile Engineering</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-sky-400 transition-colors">AI & LLM Integration</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-sky-400 transition-colors">Cloud & DevOps</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-sky-400 transition-colors">Security Auditing</button></li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-6">Explore</h4>
            <ul className="space-y-3 text-sm text-sky-200/60">
              <li><button onClick={() => onNavigate('home')} className="hover:text-sky-400 transition-colors">Home</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-sky-400 transition-colors">Services</button></li>
              <li><button onClick={() => onNavigate('portfolio')} className="hover:text-sky-400 transition-colors">Case Studies & Work</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-sky-400 transition-colors">Leadership & Culture</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-sky-400 transition-colors">Start a Project</button></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-6">Engineering Brief</h4>
            <p className="text-xs text-sky-200/60 mb-4 leading-relaxed">
              Quarterly technical insights on scalable architecture and AI engineering. Zero spam.
            </p>
            {subscribed ? (
              <div className="p-3 bg-sky-500/20 border border-sky-400/30 rounded-xl text-sky-200 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-400" />
                <span>Subscribed! Check your inbox soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="cto@company.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-slate-900/60 border border-sky-500/20 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-400 outline-none focus:border-sky-400 transition-colors pr-10"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-3 bg-sky-400 text-slate-950 font-bold rounded-lg hover:bg-sky-300 transition-colors flex items-center justify-center"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-sky-500/15 text-xs text-sky-200/50 font-medium">
          <p>© {new Date().getFullYear()} NEXUS DIGITAL LLC. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6 mt-4 md:mt-0 items-center">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-sky-400 transition-colors" aria-label="GitHub"><Github className="w-4 h-4" /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-sky-400 transition-colors" aria-label="LinkedIn"><Linkedin className="w-4 h-4" /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-sky-400 transition-colors" aria-label="Twitter"><Twitter className="w-4 h-4" /></a>
            <a href="https://dribbble.com" target="_blank" rel="noreferrer" className="hover:text-sky-400 transition-colors" aria-label="Dribbble"><Dribbble className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};
