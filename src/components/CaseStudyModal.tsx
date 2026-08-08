import React from 'react';
import { X, ArrowUpRight, Check, ShieldAlert, Zap, Star } from 'lucide-react';
import { PortfolioItem, PageId } from '../types';

interface CaseStudyModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onNavigateToContact: (note: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ item, onClose, onNavigateToContact }) => {
  if (!item) return null;

  const handleStartSimilar = () => {
    onNavigateToContact(`Inquiry regarding Case Study: ${item.title} (${item.category})`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#030816]/85 backdrop-blur-xl animate-fade-in" id="case-study-modal-overlay">
      <div 
        className="relative w-full max-w-4xl glass-modal rounded-3xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        id="case-study-modal-body"
      >
        {/* Header Banner */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden flex-shrink-0">
          <img 
            src={item.image} 
            alt={item.title} 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060e20] via-[#060e20]/70 to-transparent" />
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-900/80 border border-sky-400/30 text-sky-200 flex items-center justify-center hover:bg-sky-400 hover:text-slate-950 transition-colors z-10"
            id="close-case-study-modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-6 left-6 right-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-400/20 border border-sky-400/40 text-sky-300 text-xs font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
              {item.category} • Launched {item.year}
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">{item.title}</h2>
            <p className="text-sm sm:text-base text-sky-100/80 mt-2 max-w-2xl">{item.shortDesc}</p>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-grow">
          {/* Metrics Grid */}
          <div className="grid grid-cols-3 gap-4 glass-card p-4 sm:p-6 rounded-2xl border border-sky-500/20">
            {item.metrics.map((m, idx) => (
              <div key={idx} className="text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-gradient-sky">{m.value}</div>
                <div className="text-xs text-sky-200/60 mt-1 uppercase tracking-wider font-semibold">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full bg-sky-500/10 text-sky-300 text-xs font-mono border border-sky-400/20">
                #{tag}
              </span>
            ))}
          </div>

          {/* Challenge & Solution */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 glass-card rounded-2xl border-l-4 border-sky-400/80">
              <h4 className="text-sm font-extrabold text-sky-300 uppercase tracking-wider flex items-center gap-2 mb-2">
                <ShieldAlert className="w-4 h-4 text-sky-400" />
                The Technical Challenge
              </h4>
              <p className="text-sm text-sky-100/80 leading-relaxed">{item.challenge}</p>
            </div>

            <div className="p-6 glass-card rounded-2xl border-l-4 border-sky-300/80">
              <h4 className="text-sm font-extrabold text-sky-200 uppercase tracking-wider flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-sky-300" />
                Engineering Solution
              </h4>
              <p className="text-sm text-sky-100/80 leading-relaxed">{item.solution}</p>
            </div>
          </div>

          {/* Detailed Description */}
          <div>
            <h4 className="text-lg font-bold text-white mb-3">Architectural Overview</h4>
            <p className="text-sm text-sky-100/80 leading-relaxed">{item.fullDesc}</p>
          </div>


        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-sky-500/20 bg-slate-950/80 flex flex-col sm:flex-row items-center justify-between gap-4 flex-shrink-0">
          <div className="text-xs text-sky-200/60">
            Client Partner: <span className="text-white font-bold">{item.clientName}</span>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-sky-500/20 text-sky-200 hover:bg-sky-500/10 text-sm font-semibold transition-colors w-1/2 sm:w-auto"
            >
              Close
            </button>
            <button
              onClick={handleStartSimilar}
              className="px-6 py-2.5 bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-sky-400/25 transition-all flex items-center justify-center gap-2 w-1/2 sm:w-auto"
            >
              <span>Build Similar Product</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
