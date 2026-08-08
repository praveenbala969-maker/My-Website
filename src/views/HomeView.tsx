import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Landmark, 
  ShoppingCart, 
  Activity, 
  GraduationCap, 
  Shield, 
  Building2, 
  Truck, 
  Sparkles,
  ShieldCheck,
  Zap,
  Plus,
  Minus,
  Code2,
  Cpu,
  Layers,
  ChevronRight,
  ChevronLeft,
  Star,
  Smartphone,
  Layout,
  Palette,
  Terminal,
  Server,
  FileCode,
  Globe,
  Atom,
  TrendingUp
} from 'lucide-react';
import { PageId, PortfolioItem } from '../types';
import { SERVICES, PORTFOLIO, TESTIMONIALS, FAQS } from '../data/mockData';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onOpenCaseStudy: (item: PortfolioItem) => void;
  onNavigateToContactWithNote: (note: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ 
  onNavigate, 
  onOpenCaseStudy,
  onNavigateToContactWithNote 
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeProcessStep, setActiveProcessStep] = useState<number>(1);

  // Hero Services Slider State
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Testimonials Slider State
  const [testimonialIndex, setTestimonialIndex] = useState<number>(0);
  const [isTestimonialHovered, setIsTestimonialHovered] = useState<boolean>(false);

  useEffect(() => {
    if (isTestimonialHovered) return;
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isTestimonialHovered]);

  const heroSlides = [
    {
      id: 'ui-ux',
      serviceName: 'UI/UX & Graphic Design',
      badge: 'Human-Centric Systems',
      icon: <Palette className="w-5 h-5 text-sky-400" />,
      title: 'Design Systems & Wireframe Prototypes',
      desc: 'Pixel-perfect component libraries, interactive wireframe prototypes, and accessibility-compliant UI designs.',
      image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=800',
      tags: ['Figma Tokens', 'Design Systems', 'Brand Identity', 'Prototypes']
    },
    {
      id: 'html-css',
      serviceName: 'HTML & CSS Web Development',
      badge: 'Lightweight & Fast',
      icon: <FileCode className="w-5 h-5 text-sky-300" />,
      title: 'Pixel-Perfect Responsive HTML & CSS Layouts',
      desc: 'Lightweight, WCAG compliant web markup styled with modern Tailwind CSS and optimized for sub-second speeds.',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800',
      tags: ['HTML5', 'CSS3', 'Tailwind CSS', 'WCAG 2.1 AA']
    },
    {
      id: 'react-next',
      serviceName: 'React & Next.js Frontend',
      badge: 'Interactive Web Apps',
      icon: <Layout className="w-5 h-5 text-sky-400" />,
      title: 'High-Performance Web Platforms & Applications',
      desc: 'Sub-second load speeds, modern SSR web architectures, and high-converting interactive web interfaces.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
      tags: ['React 18', 'Next.js', 'TypeScript', 'Tailwind CSS']
    },
    {
      id: 'node-backend',
      serviceName: 'Node.js Backend & API Dev',
      badge: 'Scalable Microservices',
      icon: <Server className="w-5 h-5 text-sky-300" />,
      title: 'High-Throughput Node.js APIs & Backends',
      desc: 'Resilient REST & GraphQL APIs, WebSocket real-time streaming, secure auth engines, and database ORMs.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800',
      tags: ['Node.js', 'Express', 'PostgreSQL', 'WebSockets']
    },
    {
      id: 'app-dev',
      serviceName: 'Mobile App Development',
      badge: 'Cross-Platform Apps',
      icon: <Smartphone className="w-5 h-5 text-sky-400" />,
      title: 'iOS & Android Native & Cross-Platform Apps',
      desc: 'Delivering fluid, 60fps mobile applications with offline persistence, real-time sync, and intuitive touch UX.',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
      tags: ['React Native', 'Flutter', 'iOS / Swift', 'Android / Kotlin']
    },
    {
      id: 'python-ai',
      serviceName: 'Python & AI Engineering',
      badge: 'Intelligent Automation',
      icon: <Sparkles className="w-5 h-5 text-sky-300" />,
      title: 'AI Agents, Gemini API & LLM Workflows',
      desc: 'LLM agent integrations, RAG vector search, Python scraping/automation bots, and predictive pipelines.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
      tags: ['Gemini AI', 'Python', 'Vector Search', 'AI Agents']
    }
  ];

  // Auto animate hero slides continuously
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const processSteps = [
    {
      num: 1,
      title: 'Discovery & Architecture Roadmap',
      desc: 'Deep technical analysis of system requirements, API boundaries, security compliance needs, and database schema prototyping.',
      highlights: ['Domain Modelling', 'Security Risk Assessment', 'Cloud Infrastructure Design']
    },
    {
      num: 2,
      title: 'UX/UI Prototyping & Design Tokens',
      desc: 'Creating high-fidelity interactive wireframes, component libraries, and visual design tokens verified with real end users.',
      highlights: ['Figma Design Systems', 'Interactive Micro-animations', 'Accessibility Auditing']
    },
    {
      num: 3,
      title: 'Core Development & Build Sprints',
      desc: 'Rapid development cycles with automated testing pipelines, continuous deployments, and complete code transparency.',
      highlights: ['Clean Modular Code', 'Unit & E2E Testing', 'Continuous Integration']
    },
    {
      num: 4,
      title: 'Performance Optimization & Launch',
      desc: 'Rigorous load testing, sub-second latency tuning, OWASP security hardening, and zero-downtime production deployment.',
      highlights: ['Core Web Vitals 95+', 'Penetration Testing', 'Automated Monitoring']
    }
  ];

  const currentSlide = heroSlides[currentSlideIndex];

  return (
    <div className="space-y-[35px] py-[35px]">
      
      {/* ================= HERO SECTION (DARK + MIXED GLOW) ================= */}
      <section className="relative py-[35px] px-6 overflow-hidden bg-slate-950/80 rounded-3xl border border-sky-500/20 shadow-2xl">
        {/* Multi-color ambient background glow effect */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Hero Column (6 cols) */}
          <div className="lg:col-span-6">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] mb-5 text-white tracking-tight">
              Engineering <span className="text-gradient-sky">Digital Dominance</span> for Modern Brands.
            </h1>
            <p className="text-base sm:text-lg text-sky-100/80 mb-10 max-w-xl leading-relaxed">
              We combine deep technical expertise with world-class design to build scalable software, high-performance web applications, and AI-driven experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => onNavigate('contact')} 
                className="px-8 py-4 bg-sky-400 hover:bg-sky-300 text-slate-950 rounded-xl font-bold transition-all shadow-lg shadow-sky-400/25 transform hover:-translate-y-1 flex items-center gap-2"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => onNavigate('portfolio')} 
                className="px-8 py-4 border border-sky-400/20 glass hover:bg-sky-500/10 text-sky-100 rounded-xl font-bold transition-all"
              >
                View Our Work
              </button>
            </div>

            {/* Quick stats under hero */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-sky-500/15">
              <div>
                <div className="text-2xl font-black text-white">150+</div>
                <div className="text-xs text-sky-200/60">Products Launched</div>
              </div>
              <div>
                <div className="text-2xl font-black text-white">98%</div>
                <div className="text-xs text-sky-200/60">Client Retention</div>
              </div>
              <div>
                <div className="text-2xl font-black text-white">&lt;50ms</div>
                <div className="text-xs text-sky-200/60">Avg App Latency</div>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Services Showcase Slider (6 cols) */}
          <div className="lg:col-span-6 relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-sky-500/20 to-sky-300/10 opacity-30 blur-3xl rounded-3xl" />
            
            <div 
              className="relative glass-card rounded-3xl p-5 sm:p-6 border border-sky-400/30 shadow-2xl overflow-hidden group"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Slide Image Container */}
              <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-sky-500/20 group/img">
                <img 
                  src={currentSlide.image} 
                  alt={currentSlide.title} 
                  className="w-full h-full object-cover transition-transform duration-700 scale-100 group-hover/img:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060e22] via-[#060e22]/50 to-transparent" />
                
                {/* Single Pill Badge for the current image */}
                <div className="absolute top-3.5 left-3.5 z-10">
                  <span className="px-3.5 py-1.5 rounded-full bg-slate-950/90 backdrop-blur-md text-white text-xs font-extrabold border border-sky-400/60 flex items-center gap-2 shadow-xl">
                    {currentSlide.icon}
                    <span>{currentSlide.serviceName}</span>
                  </span>
                </div>

                {/* Left / Right Arrow Controls over Image */}
                <button 
                  onClick={handlePrevSlide}
                  aria-label="Previous Slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/60 hover:bg-sky-400 text-white hover:text-slate-950 transition-all border border-sky-400/30 backdrop-blur-sm opacity-80 group-hover:opacity-100 z-10"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button 
                  onClick={handleNextSlide}
                  aria-label="Next Slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/60 hover:bg-sky-400 text-white hover:text-slate-950 transition-all border border-sky-400/30 backdrop-blur-sm opacity-80 group-hover:opacity-100 z-10"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Content Overlay at bottom of Image */}
                <div className="absolute bottom-4 left-4 right-4 space-y-2">
                  <h3 className="text-xl font-extrabold text-white leading-snug drop-shadow-md">
                    {currentSlide.title}
                  </h3>
                  <p className="text-xs text-sky-100/90 leading-relaxed line-clamp-2">
                    {currentSlide.desc}
                  </p>
                </div>
              </div>

              {/* Slider Footer: Centered Indicator Dots */}
              <div className="mt-4 pt-3 border-t border-sky-500/15 flex items-center justify-center">
                <div className="flex items-center gap-2">
                  {heroSlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlideIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === currentSlideIndex
                          ? 'w-7 bg-sky-400 shadow-[0_0_10px_#38bdf8]'
                          : 'w-2.5 bg-sky-900/80 hover:bg-sky-500/40'
                      }`}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ================= TECH & SERVICES ANIMATED TICKER (MILD DEEP BLUE GRADIENT SECTION) ================= */}
      <section className="py-[35px] bg-gradient-to-r from-[#071328] via-[#0e2246] to-[#071328] rounded-3xl border border-sky-400/25 shadow-xl shadow-sky-950/50 overflow-hidden relative text-white">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#071328] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#071328] to-transparent z-10 pointer-events-none" />
        
        <p className="text-center text-xs font-black text-sky-300 uppercase tracking-widest mb-6">
          Core Capabilities & Tech Stack
        </p>

        <div className="flex overflow-hidden select-none">
          <div className="animate-marquee flex items-center gap-6 whitespace-nowrap font-mono font-bold text-sky-200/90 text-sm sm:text-base pr-6">
            {[
              { name: 'React', icon: <Atom className="w-4 h-4 text-sky-400" /> },
              { name: 'TypeScript', icon: <FileCode className="w-4 h-4 text-sky-400" /> },
              { name: 'Node.js', icon: <Server className="w-4 h-4 text-sky-400" /> },
              { name: 'Next.js', icon: <Zap className="w-4 h-4 text-sky-400" /> },
              { name: 'Mobile App Dev', icon: <Smartphone className="w-4 h-4 text-sky-400" /> },
              { name: 'Python & AI', icon: <Cpu className="w-4 h-4 text-sky-400" /> },
              { name: 'UI/UX Design', icon: <Layout className="w-4 h-4 text-sky-400" /> },
              { name: 'Graphic Design', icon: <Palette className="w-4 h-4 text-sky-400" /> },
              { name: 'Quality Testing', icon: <ShieldCheck className="w-4 h-4 text-sky-400" /> },
              { name: 'HTML & CSS', icon: <Code2 className="w-4 h-4 text-sky-400" /> },
              { name: 'Digital Marketing', icon: <TrendingUp className="w-4 h-4 text-sky-400" /> },
              { name: 'React', icon: <Atom className="w-4 h-4 text-sky-400" /> },
              { name: 'TypeScript', icon: <FileCode className="w-4 h-4 text-sky-400" /> },
              { name: 'Node.js', icon: <Server className="w-4 h-4 text-sky-400" /> },
              { name: 'Next.js', icon: <Zap className="w-4 h-4 text-sky-400" /> },
              { name: 'Mobile App Dev', icon: <Smartphone className="w-4 h-4 text-sky-400" /> },
              { name: 'Python & AI', icon: <Cpu className="w-4 h-4 text-sky-400" /> },
              { name: 'UI/UX Design', icon: <Layout className="w-4 h-4 text-sky-400" /> },
              { name: 'Graphic Design', icon: <Palette className="w-4 h-4 text-sky-400" /> },
              { name: 'Quality Testing', icon: <ShieldCheck className="w-4 h-4 text-sky-400" /> },
              { name: 'HTML & CSS', icon: <Code2 className="w-4 h-4 text-sky-400" /> },
              { name: 'Digital Marketing', icon: <TrendingUp className="w-4 h-4 text-sky-400" /> }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 bg-slate-900/80 px-4 py-2 rounded-xl border border-sky-400/25 hover:border-sky-400 transition-colors shadow-sm">
                {item.icon}
                <span className="text-sky-100 font-sans text-xs sm:text-sm font-semibold">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES WE EMPOWER (MILD MIDNIGHT BLUE GRADIENT SECTION) ================= */}
      <section className="max-w-7xl mx-auto px-6 py-12 bg-gradient-to-b from-[#081730] via-[#0d2244] to-[#061024] rounded-3xl border border-sky-400/25 shadow-2xl relative overflow-hidden text-white">
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center mb-12 relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">Industries We Empower</h2>
          <p className="text-sky-100/80 max-w-2xl mx-auto font-medium">Specialized digital solutions engineered for high-stakes market sectors.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          <div className="p-8 bg-slate-900/80 backdrop-blur-md rounded-2xl text-center border border-sky-500/20 hover:border-sky-400 shadow-lg hover:shadow-sky-500/10 hover:-translate-y-1 transition-all cursor-pointer group" onClick={() => onNavigate('services')}>
            <div className="w-12 h-12 rounded-xl bg-sky-500/15 flex items-center justify-center mx-auto mb-4 text-sky-300 border border-sky-400/30 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
              <Landmark className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white text-lg">FinTech</h3>
            <p className="text-xs text-sky-200/70 mt-2 font-medium">Trading engines, asset portals, & sub-ms analytics</p>
          </div>

          <div className="p-8 bg-slate-900/80 backdrop-blur-md rounded-2xl text-center border border-sky-500/20 hover:border-sky-400 shadow-lg hover:shadow-sky-500/10 hover:-translate-y-1 transition-all cursor-pointer group" onClick={() => onNavigate('services')}>
            <div className="w-12 h-12 rounded-xl bg-sky-500/15 flex items-center justify-center mx-auto mb-4 text-sky-300 border border-sky-400/30 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white text-lg">E-Commerce</h3>
            <p className="text-xs text-sky-200/70 mt-2 font-medium">Headless storefronts & high-converting checkout</p>
          </div>

          <div className="p-8 bg-slate-900/80 backdrop-blur-md rounded-2xl text-center border border-sky-500/20 hover:border-sky-400 shadow-lg hover:shadow-sky-500/10 hover:-translate-y-1 transition-all cursor-pointer group" onClick={() => onNavigate('services')}>
            <div className="w-12 h-12 rounded-xl bg-sky-500/15 flex items-center justify-center mx-auto mb-4 text-sky-300 border border-sky-400/30 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white text-lg">HealthTech</h3>
            <p className="text-xs text-sky-200/70 mt-2 font-medium">HIPAA compliant telemetry & clinical dashboards</p>
          </div>

          <div className="p-8 bg-slate-900/80 backdrop-blur-md rounded-2xl text-center border border-sky-500/20 hover:border-sky-400 shadow-lg hover:shadow-sky-500/10 hover:-translate-y-1 transition-all cursor-pointer group" onClick={() => onNavigate('services')}>
            <div className="w-12 h-12 rounded-xl bg-sky-500/15 flex items-center justify-center mx-auto mb-4 text-sky-300 border border-sky-400/30 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white text-lg">EdTech</h3>
            <p className="text-xs text-sky-200/70 mt-2 font-medium">Interactive learning & real-time canvas tools</p>
          </div>
        </div>
      </section>

      {/* ================= ENGINEERING PROCESS (DARK GRADIENT WITH MIXED GLOW) ================= */}
      <section className="py-12 px-6 bg-slate-950/90 rounded-3xl border border-sky-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
                Our Engineering <span className="text-sky-400">Process</span>
              </h2>
              <p className="text-sky-100/80 mb-8 leading-relaxed">
                We utilize a structured, milestone-driven approach designed to turn your vision into production-ready software quickly, ensuring total code clarity and rapid execution.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 glass-card rounded-2xl border border-sky-400/20">
                  <ShieldCheck className="text-sky-400 mb-3 w-6 h-6" />
                  <h4 className="font-bold text-white mb-1">Secure Code</h4>
                  <p className="text-xs text-sky-200/60">OWASP compliance and rigorous static security audits.</p>
                </div>
                <div className="p-5 glass-card rounded-2xl border border-sky-400/20">
                  <Zap className="text-sky-300 mb-3 w-6 h-6" />
                  <h4 className="font-bold text-white mb-1">High Performance</h4>
                  <p className="text-xs text-sky-200/60">Sub-second load times and global edge caching.</p>
                </div>
              </div>
            </div>

            {/* Step Accordion / Selector (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              {processSteps.map((step) => {
                const isActive = activeProcessStep === step.num;
                return (
                  <div
                    key={step.num}
                    onClick={() => setActiveProcessStep(step.num)}
                    className={`p-6 rounded-2xl transition-all cursor-pointer border ${
                      isActive
                        ? 'glass-card bg-[#0b1733]/90 border-sky-400 shadow-xl shadow-sky-400/10'
                        : 'bg-slate-900/40 border-sky-500/10 hover:bg-slate-900/60 hover:border-sky-400/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-sm ${
                          isActive ? 'bg-sky-400 text-slate-950 shadow-md shadow-sky-400/30' : 'bg-slate-800 text-sky-200/60 border border-sky-500/10'
                        }`}>
                          0{step.num}
                        </div>
                        <h3 className="font-bold text-white text-lg">{step.title}</h3>
                      </div>
                      <ChevronRight className={`w-5 h-5 text-sky-200/60 transition-transform ${isActive ? 'rotate-90 text-sky-400' : ''}`} />
                    </div>

                    {isActive && (
                      <div className="mt-4 pt-4 border-t border-sky-500/15 text-sm text-sky-100/80 animate-fade-in">
                        <p className="mb-4 leading-relaxed">{step.desc}</p>
                        <div className="flex flex-wrap gap-2">
                          {step.highlights.map((h, i) => (
                            <span key={i} className="px-2.5 py-1 rounded-md bg-sky-400/10 text-sky-300 text-xs font-semibold border border-sky-400/20">
                              ✓ {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURED CASE STUDIES / PORTFOLIO (MILD DEEP BLUE GRADIENT SECTION) ================= */}
      <section className="max-w-7xl mx-auto px-6 py-12 bg-gradient-to-b from-[#081833] via-[#0b2042] to-[#071126] rounded-3xl border border-sky-400/25 shadow-2xl relative overflow-hidden text-white">
        <div className="absolute top-1/3 left-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12 relative z-10">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white">Selected <span className="text-gradient-sky">Projects</span></h2>
          </div>
          <button 
            onClick={() => onNavigate('portfolio')}
            className="px-6 py-2.5 bg-slate-900/80 rounded-full text-sm font-bold text-sky-200 hover:text-white border border-sky-400/30 hover:border-sky-400 shadow-md transition-all flex items-center gap-2"
          >
            <span>View All Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          {PORTFOLIO.slice(0, 2).map((item) => (
            <div 
              key={item.id}
              onClick={() => onOpenCaseStudy(item)}
              className="group cursor-pointer bg-slate-900/85 backdrop-blur-md rounded-3xl overflow-hidden border border-sky-500/20 hover:border-sky-400 shadow-xl hover:shadow-sky-500/10 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081228] via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1.5 rounded-full bg-slate-950/90 backdrop-blur-md text-white text-xs font-extrabold uppercase tracking-wider border border-sky-400/60 shadow-xl flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                    <span>{item.category}</span>
                  </span>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-sky-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-sky-100/80 leading-relaxed mb-6 font-medium">
                  {item.shortDesc}
                </p>

                <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-950/70 text-center mb-6 border border-sky-500/20">
                  {item.metrics.map((m, idx) => (
                    <div key={idx}>
                      <div className="text-sm font-extrabold text-sky-400">{m.value}</div>
                      <div className="text-[10px] text-sky-200/60 uppercase font-bold">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-sky-200/60">
                  <div className="flex gap-2">
                    {item.tags.slice(0, 3).map(t => <span key={t}>#{t}</span>)}
                  </div>
                  <span className="text-sky-400 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1 font-sans">
                    View Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= TESTIMONIALS SLIDER (DARK GRADIENT WITH MIXED GLOW EFFECT) ================= */}
      <section 
        onMouseEnter={() => setIsTestimonialHovered(true)}
        onMouseLeave={() => setIsTestimonialHovered(false)}
        className="py-12 px-6 bg-slate-950/90 rounded-3xl border border-sky-500/20 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">Partner <span className="text-gradient-sky">Testimonials</span></h2>
              <p className="text-sky-100/70 text-sm mt-1">Hear from executive leaders who trust Nexus Digital for core product engineering.</p>
            </div>

            {/* Slider Navigation Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                className="p-3 rounded-full bg-slate-900 border border-sky-500/30 text-sky-300 hover:text-white hover:border-sky-400 hover:bg-sky-950/60 transition-all shadow-lg"
                aria-label="Previous Testimonials"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="p-3 rounded-full bg-slate-900 border border-sky-500/30 text-sky-300 hover:text-white hover:border-sky-400 hover:bg-sky-950/60 transition-all shadow-lg"
                aria-label="Next Testimonials"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Testimonial Cards Grid Slider */}
          <div className="grid md:grid-cols-3 gap-8">
            {[0, 1, 2].map((offset) => {
              const item = TESTIMONIALS[(testimonialIndex + offset) % TESTIMONIALS.length];
              return (
                <div 
                  key={item.id + '-' + offset} 
                  className="p-8 glass-card rounded-3xl border border-sky-500/20 hover:border-sky-400/50 flex flex-col justify-between transition-all duration-500 shadow-xl"
                >
                  <div>
                    <div className="flex items-center gap-1 text-sky-400 mb-6">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-sky-400 text-sky-400" />
                      ))}
                    </div>
                    <p className="italic text-sky-100/90 text-sm leading-relaxed mb-6 font-medium">
                      "{item.quote}"
                    </p>
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-sky-500/15">
                    <img 
                      src={item.avatar} 
                      alt={item.author} 
                      className="w-11 h-11 rounded-full object-cover border-2 border-sky-400/50 shadow-md" 
                    />
                    <div>
                      <div className="font-bold text-white text-sm">{item.author}</div>
                      <div className="text-xs text-sky-200/70">{item.role}, <span className="text-sky-400 font-semibold">{item.company}</span></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Indicators */}
          <div className="flex justify-center items-center gap-2 mt-8">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setTestimonialIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  testimonialIndex === idx 
                    ? 'w-8 bg-sky-400 shadow-[0_0_10px_#38bdf8]' 
                    : 'w-2.5 bg-sky-950 border border-sky-500/30 hover:bg-sky-700/50'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQS (MILD MIDNIGHT BLUE GRADIENT SECTION) ================= */}
      <section className="max-w-4xl mx-auto px-6 py-12 bg-gradient-to-b from-[#091a38] via-[#0e2348] to-[#071228] rounded-3xl border border-sky-400/25 shadow-2xl relative overflow-hidden text-white">
        <div className="absolute top-0 right-10 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center mb-10 relative z-10">
          <h2 className="text-3xl font-extrabold text-white mb-3">Frequently Asked Questions</h2>
          <p className="text-sky-100/80 text-sm font-medium">Transparent answers regarding working models, security, and timelines.</p>
        </div>

        <div className="space-y-4 relative z-10">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div 
                key={idx}
                onClick={() => toggleFaq(idx)}
                className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-6 cursor-pointer border border-sky-500/20 hover:border-sky-400/60 shadow-md transition-all"
              >
                <div className="font-bold text-white text-base flex justify-between items-center gap-4">
                  <span>{faq.question}</span>
                  <div className="p-1.5 rounded-lg bg-sky-500/15 text-sky-300 border border-sky-400/30">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </div>

                {isOpen && (
                  <p className="mt-4 text-sky-100/80 text-sm leading-relaxed animate-fade-in pt-4 border-t border-sky-500/20 font-medium">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= FINAL CTA (DARK GRADIENT WITH MIXED GLOW) ================= */}
      <section className="px-6 py-[35px]">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-sky-950 via-[#071126] to-slate-950 border border-sky-400/30 rounded-[3rem] p-10 lg:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-sky-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
            Ready to Build the Future?
          </h2>
          <p className="text-sky-100/80 max-w-xl mx-auto text-base sm:text-lg mb-10 leading-relaxed">
            Partner with an elite software engineering agency that delivers sub-second speed, flawless design, and guaranteed IP ownership.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => onNavigate('contact')}
              className="px-10 py-5 bg-sky-400 text-slate-950 hover:bg-sky-300 rounded-full font-extrabold text-lg transition-all transform hover:scale-105 shadow-xl shadow-sky-400/30 flex items-center gap-2"
            >
              <span>Schedule a Strategy Call</span>
              <ArrowRight className="w-5 h-5 text-slate-950" />
            </button>
            <button 
              onClick={() => onNavigate('services')}
              className="px-8 py-5 border border-sky-400/30 glass hover:bg-sky-500/10 text-sky-100 rounded-full font-bold text-lg transition-all"
            >
              Explore Our Services
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

