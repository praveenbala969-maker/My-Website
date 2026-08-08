import React from 'react';
import { 
  Target, 
  Eye, 
  Heart, 
  ArrowRight,
  Lock,
  Users,
  ShieldCheck,
  Cpu,
  Layout,
  Code2,
  Server,
  CheckCircle2,
  Sparkles,
  MessageSquare
} from 'lucide-react';
import { PageId } from '../types';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {

  return (
    <div className="py-[35px] px-6 max-w-7xl mx-auto space-y-[35px]">
      
      {/* Top Banner */}
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
            Driven by <span className="text-sky-400">Performance</span>, Defined as One Team.
          </h1>
          <p className="text-sky-100/80 text-base sm:text-lg mb-6 leading-relaxed">
            We don't operate as disconnected freelancers or account managers. We are a unified, cross-functional engineering pod where architects, designers, developers, and QA leads build together from day one.
          </p>
          <p className="text-sky-100/70 text-sm mb-8 leading-relaxed">
            We act as your dedicated product engine—eliminating technical debt, streamlining user experience, and delivering production-ready enterprise software with radical transparency.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-sky-500/15">
            <div>
              <h4 className="text-3xl font-extrabold text-white">100%</h4>
              <p className="text-xs text-sky-200/60 mt-1">In-House Engineers</p>
            </div>
            <div>
              <h4 className="text-3xl font-extrabold text-white">98%</h4>
              <p className="text-xs text-sky-200/60 mt-1">Client Retention</p>
            </div>
            <div>
              <h4 className="text-3xl font-extrabold text-white">150+</h4>
              <p className="text-xs text-sky-200/60 mt-1">Products Delivered</p>
            </div>
            <div>
              <h4 className="text-3xl font-extrabold text-white">0%</h4>
              <p className="text-xs text-sky-200/60 mt-1">Outsourced Code</p>
            </div>
          </div>
        </div>

        {/* Interactive Team Operating Dashboard Graphic */}
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-sky-500/20 to-sky-300/10 opacity-30 blur-3xl rounded-3xl" />
          <div className="relative glass-card rounded-3xl p-6 sm:p-8 border border-sky-400/30 shadow-2xl space-y-6 bg-gradient-to-b from-[#0a1733] to-[#050d1e]">
            <div className="flex items-center justify-between pb-4 border-b border-sky-500/20">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-sky-400 animate-ping" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">Team Pod Workspace</span>
              </div>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-sky-400/20 text-sky-300 font-bold border border-sky-400/30">
                Active Co-Creation
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-sky-500/20 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Cpu className="w-5 h-5 text-sky-400" />
                  <div>
                    <div className="text-xs font-bold text-white">Architecture & Cloud Pod</div>
                    <div className="text-[10px] text-sky-200/60">Sub-second API latency & zero-downtime CI/CD</div>
                  </div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-sky-400" />
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-sky-500/20 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Layout className="w-5 h-5 text-sky-400" />
                  <div>
                    <div className="text-xs font-bold text-white">Design & UX Systems Pod</div>
                    <div className="text-[10px] text-sky-200/60">WCAG accessible & scalable visual frameworks</div>
                  </div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-sky-400" />
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-sky-500/20 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Code2 className="w-5 h-5 text-sky-400" />
                  <div>
                    <div className="text-xs font-bold text-white">Full-Stack & AI Integration Pod</div>
                    <div className="text-[10px] text-sky-200/60">Type-safe React, Next.js & Gemini AI pipelines</div>
                  </div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-sky-400" />
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-sky-500/20 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-sky-400" />
                  <div>
                    <div className="text-xs font-bold text-white">Security & QA Compliance Pod</div>
                    <div className="text-[10px] text-sky-200/60">Automated pen-testing, SOC2 & IP protection</div>
                  </div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-sky-400" />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-sky-950/60 border border-sky-400/20 text-xs text-sky-100/90 flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-sky-400 flex-shrink-0" />
              <div>
                <span className="font-bold text-white">Direct Team Access: </span>
                <span>You collaborate directly with our core engineering leads in your shared Slack channel.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission, Vision, Values */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="p-8 glass-card rounded-3xl border border-sky-500/20">
          <div className="w-12 h-12 rounded-xl bg-sky-400/10 text-sky-400 flex items-center justify-center mb-6 border border-sky-400/20">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Our Mission</h3>
          <p className="text-xs sm:text-sm text-sky-100/80 leading-relaxed">
            To democratize enterprise-grade software engineering for ambitious companies through radical transparency, clean modular code, and sub-second execution speed.
          </p>
        </div>

        <div className="p-8 glass-card rounded-3xl border border-sky-500/20">
          <div className="w-12 h-12 rounded-xl bg-sky-400/10 text-sky-300 flex items-center justify-center mb-6 border border-sky-400/20">
            <Eye className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Our Vision</h3>
          <p className="text-xs sm:text-sm text-sky-100/80 leading-relaxed">
            To be the global benchmark for high-performance digital product engineering and human-centric design systems.
          </p>
        </div>

        <div className="p-8 glass-card rounded-3xl border border-sky-500/20">
          <div className="w-12 h-12 rounded-xl bg-sky-400/10 text-sky-400 flex items-center justify-center mb-6 border border-sky-400/20">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Core Values</h3>
          <p className="text-xs sm:text-sm text-sky-100/80 leading-relaxed">
            Engineering rigor over shortcuts, customer obsession over vanity metrics, and zero compromise on security and IP protection.
          </p>
        </div>
      </div>

      {/* Unified Team Collective Section */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-sky-400/30 bg-gradient-to-br from-[#081738] via-[#050e24] to-[#030814] shadow-2xl space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            A Unified Team of Architects & Craftspeople
          </h2>
          <p className="text-sky-100/80 text-sm sm:text-base leading-relaxed">
            We don't hand off projects to junior contractors or layer account managers between you and the code. Instead, we operate as a tight, cross-functional engineering pod—combining deep systems architecture, accessible UI design, full-stack mastery, and continuous security auditing under one shared roof.
          </p>
        </div>

        {/* Co-Creation Interactive Capabilities Cards */}
        <div className="grid md:grid-cols-3 gap-6 pt-4">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-sky-500/20 hover:border-sky-400/50 transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-400/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Full-Stack Co-Engineers</h3>
            <p className="text-xs text-sky-100/70 leading-relaxed">
              Every engineer on our team writes type-safe TypeScript, builds cloud-native microservices, and understands real-time user interface performance.
            </p>
            <div className="pt-2 flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 rounded-md bg-sky-950/90 text-[10px] text-sky-300 font-mono border border-sky-500/20">TypeScript</span>
              <span className="px-2.5 py-1 rounded-md bg-sky-950/90 text-[10px] text-sky-300 font-mono border border-sky-500/20">React & Next.js</span>
              <span className="px-2.5 py-1 rounded-md bg-sky-950/90 text-[10px] text-sky-300 font-mono border border-sky-500/20">Node.js</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/80 border border-sky-500/20 hover:border-sky-400/50 transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-400/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
              <Layout className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Human-Centered Product Design</h3>
            <p className="text-xs text-sky-100/70 leading-relaxed">
              Our UX designers sit alongside systems architects from day one, crafting responsive interfaces that pass WCAG accessibility standards and delight users.
            </p>
            <div className="pt-2 flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 rounded-md bg-sky-950/90 text-[10px] text-sky-300 font-mono border border-sky-500/20">Design Systems</span>
              <span className="px-2.5 py-1 rounded-md bg-sky-950/90 text-[10px] text-sky-300 font-mono border border-sky-500/20">Figma to Code</span>
              <span className="px-2.5 py-1 rounded-md bg-sky-950/90 text-[10px] text-sky-300 font-mono border border-sky-500/20">WCAG 2.1 AA</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/80 border border-sky-500/20 hover:border-sky-400/50 transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-400/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Zero-Trust Security & QA</h3>
            <p className="text-xs text-sky-100/70 leading-relaxed">
              Security is baked in, not bolted on. We run automated end-to-end regression tests and penetration audits on every release pipeline.
            </p>
            <div className="pt-2 flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 rounded-md bg-sky-950/90 text-[10px] text-sky-300 font-mono border border-sky-500/20">SOC2 Prepared</span>
              <span className="px-2.5 py-1 rounded-md bg-sky-950/90 text-[10px] text-sky-300 font-mono border border-sky-500/20">OWASP Defenses</span>
              <span className="px-2.5 py-1 rounded-md bg-sky-950/90 text-[10px] text-sky-300 font-mono border border-sky-500/20">Cypress & Playwright</span>
            </div>
          </div>
        </div>

        {/* Team Promise Callout */}
        <div className="p-6 sm:p-8 rounded-2xl bg-sky-950/50 border border-sky-400/30 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-sky-400/20 text-sky-300 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Direct Access in Your Slack Channel</h4>
              <p className="text-xs text-sky-100/80 mt-0.5">
                When you partner with us, you join our shared Slack workspace with real-time access to the exact engineers building your application.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-extrabold text-xs transition-all flex items-center gap-2 flex-shrink-0 shadow-lg shadow-sky-400/20"
          >
            <span>Start Collaboration</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Team Culture & Collaboration Pillars */}
      <div className="glass-card rounded-3xl p-8 sm:p-10 border border-sky-400/30 bg-gradient-to-r from-sky-950/40 via-[#07132a] to-slate-950 space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h3 className="text-2xl font-extrabold text-white mb-2">How We Work Together as One Team</h3>
          <p className="text-xs sm:text-sm text-sky-100/80">
            Our culture is built on four non-negotiable principles that ensure consistency, transparency, and momentum.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-sky-500/20 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-sky-400/10 text-sky-400 flex items-center justify-center font-bold font-mono text-xs border border-sky-400/20">
              01
            </div>
            <h4 className="text-sm font-bold text-white">Zero Silos</h4>
            <p className="text-xs text-sky-100/70 leading-relaxed">
              Designers review code logic, and engineers review UX prototypes before any feature is committed.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-sky-500/20 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-sky-400/10 text-sky-400 flex items-center justify-center font-bold font-mono text-xs border border-sky-400/20">
              02
            </div>
            <h4 className="text-sm font-bold text-white">Direct Communication</h4>
            <p className="text-xs text-sky-100/70 leading-relaxed">
              You talk directly with the engineers building your product on Slack or Teams—no middle layers.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-sky-500/20 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-sky-400/10 text-sky-400 flex items-center justify-center font-bold font-mono text-xs border border-sky-400/20">
              03
            </div>
            <h4 className="text-sm font-bold text-white">100% Peer Code Reviews</h4>
            <p className="text-xs text-sky-100/70 leading-relaxed">
              Every pull request requires approval from a principal architect and security auditor before deployment.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-sky-500/20 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-sky-400/10 text-sky-400 flex items-center justify-center font-bold font-mono text-xs border border-sky-400/20">
              04
            </div>
            <h4 className="text-sm font-bold text-white">Shared Ownership</h4>
            <p className="text-xs text-sky-100/70 leading-relaxed">
              We take full responsibility for product stability, post-launch performance, and continuous growth.
            </p>
          </div>
        </div>
      </div>

      {/* Compliance & Security Standards */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-sky-400/30 bg-[#071126]/60 shadow-2xl">
        <div className="max-w-3xl mx-auto text-center">
          <Lock className="w-10 h-10 text-sky-400 mx-auto mb-4" />
          <h3 className="text-2xl font-extrabold text-white mb-4">Security & IP Compliance Guarantees</h3>
          <p className="text-sky-100/80 text-sm leading-relaxed mb-8">
            All code built by Nexus Digital is subject to strict static analysis, vulnerability scanning, and 100% intellectual property assignment. We routinely support SOC2 Type II, HIPAA, and GDPR auditing standards.
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-sky-200">
            <span className="px-4 py-2 rounded-full bg-sky-950/60 border border-sky-400/20">✓ SOC2 Ready</span>
            <span className="px-4 py-2 rounded-full bg-sky-950/60 border border-sky-400/20">✓ HIPAA Compliant</span>
            <span className="px-4 py-2 rounded-full bg-sky-950/60 border border-sky-400/20">✓ Full IP Transfer</span>
            <span className="px-4 py-2 rounded-full bg-sky-950/60 border border-sky-400/20">✓ Strict NDA Enforcement</span>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center pt-8">
        <button
          onClick={() => onNavigate('contact')}
          className="px-10 py-4 bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold rounded-xl shadow-lg shadow-sky-400/25 transition-all inline-flex items-center gap-2"
        >
          <span>Initiate Partnership Call</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};

