import React, { useState } from 'react';
import { 
  Layout, 
  Smartphone, 
  Cpu, 
  Cloud, 
  Palette, 
  ShieldCheck, 
  Check, 
  ArrowRight, 
  X,
  Sparkles,
  Code,
  TrendingUp,
  Terminal
} from 'lucide-react';
import { ServiceItem } from '../types';
import { SERVICES } from '../data/mockData';

interface ServicesViewProps {
  onNavigateToContact: (note: string) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({ onNavigateToContact }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout': return <Layout className="w-7 h-7 text-sky-400" />;
      case 'Smartphone': return <Smartphone className="w-7 h-7 text-sky-300" />;
      case 'Cpu': return <Cpu className="w-7 h-7 text-sky-400" />;
      case 'Cloud': return <Cloud className="w-7 h-7 text-sky-300" />;
      case 'Palette': return <Palette className="w-7 h-7 text-sky-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-7 h-7 text-sky-300" />;
      case 'Code': return <Code className="w-7 h-7 text-sky-400" />;
      case 'TrendingUp': return <TrendingUp className="w-7 h-7 text-sky-300" />;
      case 'Terminal': return <Terminal className="w-7 h-7 text-sky-400" />;
      case 'Sparkles': return <Sparkles className="w-7 h-7 text-sky-300" />;
      default: return <Layout className="w-7 h-7 text-sky-400" />;
    }
  };

  const handleStartService = (service: ServiceItem) => {
    onNavigateToContact(`Inquiry regarding service: ${service.title}`);
    setSelectedService(null);
  };

  return (
    <div className="py-[35px] px-6 max-w-7xl mx-auto space-y-[35px]">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-6">
          Our <span className="text-gradient-sky">Expertise</span>
        </h1>
        <p className="text-sky-100/80 text-base sm:text-lg leading-relaxed">
          Providing end-to-end technical solutions tailored to modern business requirements. Engineered for sub-second performance, high scale, and military-grade security.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((srv) => (
          <div 
            key={srv.id}
            className="p-8 glass-card rounded-3xl glow-card transition-all flex flex-col justify-between border border-sky-500/20"
          >
            <div>
              <div className="w-14 h-14 bg-sky-400/10 rounded-2xl flex items-center justify-center mb-6 border border-sky-400/20 shadow-inner">
                {getIcon(srv.iconName)}
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">{srv.title}</h3>
              <p className="text-sky-100/80 text-sm mb-6 leading-relaxed">
                {srv.shortDesc}
              </p>

              {/* Deliverables snippet */}
              <div className="space-y-2.5 mb-8 border-t border-sky-500/15 pt-4">
                <span className="text-[11px] font-bold text-sky-200/60 uppercase tracking-wider block">Key Deliverables:</span>
                {srv.deliverables.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-sky-100/90">
                    <Check className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-sky-200/60 mb-4 pt-4 border-t border-sky-500/15">
                <span>Scope: <strong className="text-white">Full Turnkey</strong></span>
                <span>Timeline: <strong className="text-white">{srv.avgTimeline}</strong></span>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setSelectedService(srv)}
                  className="w-full py-3 rounded-xl border border-sky-400/20 glass hover:bg-sky-500/10 transition-colors font-semibold text-xs text-sky-100"
                >
                  Inspect Details
                </button>
                <button 
                  onClick={() => handleStartService(srv)}
                  className="w-full py-3 rounded-xl bg-sky-400 hover:bg-sky-300 transition-colors font-semibold text-xs text-slate-950 shadow-md shadow-sky-400/20 flex items-center justify-center gap-1"
                >
                  <span>Book Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#081329] border border-sky-400/30 rounded-3xl p-8 shadow-2xl space-y-6 glass-modal">
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-sky-950/60 border border-sky-400/30 text-sky-200 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-400/20 border border-sky-400/30 flex items-center justify-center">
                {getIcon(selectedService.iconName)}
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-white">{selectedService.title}</h3>
                <span className="text-xs text-sky-300 font-semibold">Timeline: {selectedService.avgTimeline}</span>
              </div>
            </div>

            <p className="text-sm text-sky-100/80 leading-relaxed">
              {selectedService.fullDesc}
            </p>

            <div>
              <h4 className="text-xs font-extrabold text-sky-200/60 uppercase tracking-wider mb-3">Complete Scope Deliverables</h4>
              <div className="space-y-2">
                {selectedService.deliverables.map((del, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-sky-100 p-2.5 rounded-lg bg-sky-900/30 border border-sky-500/20">
                    <Check className="w-4 h-4 text-sky-400 flex-shrink-0" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-extrabold text-sky-200/60 uppercase tracking-wider mb-3">Primary Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {selectedService.techStack.map((tech) => {
                  const lower = tech.toLowerCase();
                  let icon = <Code className="w-3.5 h-3.5 text-sky-400" />;
                  if (lower.includes('react')) icon = <Code className="w-3.5 h-3.5 text-sky-400" />;
                  else if (lower.includes('node') || lower.includes('express')) icon = <Terminal className="w-3.5 h-3.5 text-sky-400" />;
                  else if (lower.includes('python') || lower.includes('ai') || lower.includes('llm') || lower.includes('vector')) icon = <Cpu className="w-3.5 h-3.5 text-sky-400" />;
                  else if (lower.includes('figma') || lower.includes('design')) icon = <Palette className="w-3.5 h-3.5 text-sky-400" />;
                  else if (lower.includes('aws') || lower.includes('cloud') || lower.includes('docker')) icon = <Cloud className="w-3.5 h-3.5 text-sky-400" />;
                  else if (lower.includes('ios') || lower.includes('android') || lower.includes('mobile')) icon = <Smartphone className="w-3.5 h-3.5 text-sky-400" />;
                  else if (lower.includes('seo') || lower.includes('analytics')) icon = <TrendingUp className="w-3.5 h-3.5 text-sky-400" />;
                  else if (lower.includes('audit') || lower.includes('security')) icon = <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />;

                  return (
                    <span key={tech} className="px-3 py-1.5 rounded-lg bg-sky-950/60 text-sky-200 text-xs font-mono border border-sky-400/20 flex items-center gap-1.5 shadow-sm">
                      {icon}
                      <span>{tech}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-sky-500/20 flex items-center justify-between">
              <div>
                <span className="text-xs text-sky-200/60 block">Project Delivery</span>
                <span className="text-base font-bold text-white">{selectedService.avgTimeline} Execution</span>
              </div>
              <button
                onClick={() => handleStartService(selectedService)}
                className="px-6 py-3 bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold rounded-xl shadow-lg shadow-sky-400/25 transition-all flex items-center gap-2 text-sm"
              >
                <span>Initiate Project Scope</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Solution Callout */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-sky-400/30 text-center max-w-4xl mx-auto bg-gradient-to-r from-sky-900/30 via-[#071126] to-sky-950/50 shadow-2xl">
        <Sparkles className="w-10 h-10 text-sky-400 mx-auto mb-4" />
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">Need a Custom Hybrid Architecture?</h2>
        <p className="text-sky-100/80 text-sm max-w-xl mx-auto mb-8 leading-relaxed">
          Many of our enterprise clients require bespoke multi-service engagements combining AI agent development, custom mobile apps, and SOC2 cloud audits.
        </p>
        <button
          onClick={() => onNavigateToContact('Custom Hybrid Engineering Engagement request')}
          className="px-8 py-3.5 bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold rounded-xl shadow-lg shadow-sky-400/25 transition-all"
        >
          Request Custom Proposal
        </button>
      </div>

    </div>
  );
};
