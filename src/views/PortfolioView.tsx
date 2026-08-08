import React, { useState } from 'react';
import { Search, ArrowRight, Sparkles, Layers } from 'lucide-react';
import { PortfolioItem } from '../types';
import { PORTFOLIO } from '../data/mockData';
import { TalentOsCaseStudy } from '../components/TalentOsCaseStudy';

interface PortfolioViewProps {
  onOpenCaseStudy: (item: PortfolioItem) => void;
  onNavigateToContact: (note: string) => void;
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({ onOpenCaseStudy, onNavigateToContact }) => {
  const [activeTab, setActiveTab] = useState<'featured' | 'grid'>('featured');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Fintech', 'HealthTech', 'SaaS', 'AI & ML', 'CyberSecurity', 'E-Commerce'];

  const filteredPortfolio = PORTFOLIO.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-[35px] px-6 max-w-7xl mx-auto space-y-[35px]">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white">
          Selected <span className="text-gradient-sky">Case Studies</span>
        </h1>
        <p className="text-sky-100/80 text-base sm:text-lg leading-relaxed">
          A showcase of complex software engineering and UX challenges solved for market-leading enterprise B2B platforms and high-growth startups.
        </p>

        {/* View Switcher Tabs */}
        <div className="inline-flex p-1.5 rounded-full bg-slate-900 border border-sky-500/20 shadow-xl mt-2">
          <button
            onClick={() => setActiveTab('featured')}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'featured'
                ? 'bg-sky-400 text-slate-950 shadow-md shadow-sky-400/30'
                : 'text-sky-200/80 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Case Study (Talent OS)</span>
          </button>
          <button
            onClick={() => setActiveTab('grid')}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'grid'
                ? 'bg-sky-400 text-slate-950 shadow-md shadow-sky-400/30'
                : 'text-sky-200/80 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>All Case Studies ({PORTFOLIO.length})</span>
          </button>
        </div>
      </div>

      {/* FEATURED CASE STUDY VIEW */}
      {activeTab === 'featured' && (
        <TalentOsCaseStudy onNavigateToContact={onNavigateToContact} />
      )}

      {/* ALL CASE STUDIES GRID VIEW */}
      {activeTab === 'grid' && (
        <>
          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 glass-card p-4 rounded-2xl border border-sky-500/20">
            
            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-sky-400 text-slate-950 shadow-md shadow-sky-400/30'
                      : 'bg-sky-950/40 text-sky-200/80 hover:bg-sky-500/10 border border-sky-500/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-sky-300/60 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search stack or title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-sky-950/50 border border-sky-500/20 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-sky-300/40 outline-none focus:border-sky-400 transition-colors"
              />
            </div>
          </div>

          {/* Projects Grid */}
          {filteredPortfolio.length === 0 ? (
            <div className="text-center py-20 glass-card rounded-3xl border border-sky-500/20">
              <p className="text-sky-200/60 text-sm">No case studies found matching your criteria.</p>
              <button 
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }} 
                className="mt-4 text-xs font-bold text-sky-400 underline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPortfolio.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'talent-os-recruitment-platform') {
                      setActiveTab('featured');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else {
                      onOpenCaseStudy(item);
                    }
                  }}
                  className="group cursor-pointer glass-card rounded-3xl overflow-hidden border border-sky-500/20 hover:border-sky-400/50 transition-all duration-300 glow-card flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#081228] via-transparent to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3.5 py-1.5 rounded-full bg-slate-950/90 backdrop-blur-md text-white text-xs font-extrabold uppercase tracking-wider border border-sky-400/60 shadow-xl flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                          <span>{item.category}</span>
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-sky-100/80 leading-relaxed mb-4 line-clamp-3">
                        {item.shortDesc}
                      </p>

                      <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-900/50 text-center mb-4 border border-sky-500/15">
                        {item.metrics.map((m, idx) => (
                          <div key={idx}>
                            <div className="text-xs font-extrabold text-gradient-sky">{m.value}</div>
                            <div className="text-[9px] text-sky-200/60 uppercase font-bold">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-sky-500/15 text-xs font-mono text-sky-200/60">
                    <div className="flex gap-1.5 overflow-hidden">
                      {item.tags.slice(0, 3).map(t => (
                        <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-sky-950/60 border border-sky-500/10">
                          #{t}
                        </span>
                      ))}
                    </div>
                    <span className="text-sky-400 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1 flex-shrink-0">
                      View Case Study <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Footer Banner */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-sky-400/30 text-center max-w-4xl mx-auto bg-gradient-to-r from-sky-900/30 via-[#071126] to-sky-950/50 shadow-2xl">
        <h2 className="text-2xl font-extrabold text-white mb-3">Have a Similar Complex System in Mind?</h2>
        <p className="text-sky-100/80 text-sm max-w-xl mx-auto mb-6">
          Our senior software architects can review your current code or PRD and provide an actionable technical proposal.
        </p>
        <button
          onClick={() => onNavigateToContact('Inquiry regarding custom product architecture')}
          className="px-8 py-3.5 bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold rounded-xl shadow-lg shadow-sky-400/25 transition-all"
        >
          Request Architectural Review
        </button>
      </div>

    </div>
  );
};
