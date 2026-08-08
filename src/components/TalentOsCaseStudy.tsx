import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  Users, 
  Layers, 
  Briefcase, 
  ChevronRight, 
  ChevronLeft, 
  Copy, 
  Check, 
  ShieldCheck, 
  TrendingUp, 
  Search, 
  Cpu, 
  ArrowUpRight,
  UserCheck,
  Zap,
  Target
} from 'lucide-react';

interface TalentOsCaseStudyProps {
  onNavigateToContact: (note: string) => void;
}

export const TalentOsCaseStudy: React.FC<TalentOsCaseStudyProps> = ({ onNavigateToContact }) => {
  // Audience Persona State
  const [activeRole, setActiveRole] = useState<'ceo' | 'design' | 'hr'>('ceo');

  // Decision Journey Chapter State
  const [activeChapter, setActiveChapter] = useState<number>(0);

  // Prototype Candidate Filter State
  const [candidateFilter, setCandidateFilter] = useState<'all' | 'strong' | 'review'>('all');

  // Copy Toast Notification State
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyMessage = async () => {
    const text = 'Hi, I would like to discuss a UX / Product Design opportunity for enterprise platforms with you.';
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      onNavigateToContact(text);
    }
  };

  const roleData = {
    ceo: {
      tag: 'CEO / Business Leader',
      title: 'From hiring activity to business visibility.',
      copy: 'A clear hiring system makes priority, risk and momentum visible—so leaders can act earlier and invest with confidence.',
      points: [
        'See capacity and hiring risk sooner',
        'Connect hiring execution to business demand',
        'Create confidence in decisions and accountability',
        'Make progress visible without status meetings'
      ],
      badge1Title: 'Earlier',
      badge1Text: 'Risk Visibility',
      badge2Title: 'Clearer',
      badge2Text: 'Decision Ownership'
    },
    design: {
      tag: 'Design Head',
      title: 'From scattered screens to a product system that scales.',
      copy: 'A clear design system and consistent interaction logic give teams the foundation to move faster without losing quality or coherence.',
      points: [
        'Create reusable enterprise UX patterns',
        'Bring consistency across complex modules',
        'Make AI behaviour understandable by design',
        'Bridge product intent and engineering delivery'
      ],
      badge1Title: 'Scalable',
      badge1Text: 'System Thinking',
      badge2Title: 'Intentional',
      badge2Text: 'AI Patterns'
    },
    hr: {
      tag: 'HR Leader',
      title: 'From operational pressure to confident people decisions.',
      copy: 'Recruiters and hiring managers can move candidates forward with fewer hand-offs, better context and a clear view of what matters next.',
      points: [
        'Reduce friction in daily hiring work',
        'See ownership and status at a glance',
        'Support fairer, more consistent evaluation',
        'Keep the human decision in control'
      ],
      badge1Title: 'Focused',
      badge1Text: 'Recruiter Workflow',
      badge2Title: 'Trusted',
      badge2Text: 'AI Assistance'
    }
  };

  const chapters = [
    {
      num: '01',
      title: 'Create Vacancy',
      heading: 'Begin with the business need, not a blank form.',
      description: 'Guided vacancy creation keeps mandatory information, approval rules and AI assistance in the right sequence.',
      tag: 'Less rework · Faster start',
      previewItems: ['Job Requirements Synthesis', 'Role Approval Matrix', 'AI Salary Benchmarking']
    },
    {
      num: '02',
      title: 'Discover Talent',
      heading: 'Turn a long list into an explainable shortlist.',
      description: 'AI surfaces recommendations with match evidence, while recruiters remain in control of the decision.',
      tag: 'AI as decision partner',
      previewItems: ['Semantic Skill Matching', 'Match Evidence Breakdown', 'One-Click Recruiter Shortlist']
    },
    {
      num: '03',
      title: 'Evaluate Consistently',
      heading: 'Make every interview a more structured conversation.',
      description: 'Guided feedback, suggested questions and shared criteria reduce ambiguity across interviewers.',
      tag: 'Fairer evaluation',
      previewItems: ['Competency Question Prompts', 'Structured Scorecards', 'Interviewer Bias Defense']
    },
    {
      num: '04',
      title: 'Accelerate Approval',
      heading: 'Give managers exactly what they need to decide.',
      description: 'Focused approval moments replace dashboard noise with contextual, accountable action.',
      tag: 'No decision hunting',
      previewItems: ['1-Click Approval Drawer', 'Risk Context Badges', 'Audit Log Trail']
    },
    {
      num: '05',
      title: 'Release Offer',
      heading: 'Move from selection to offer with confidence.',
      description: 'AI-assisted details, validation and preview improve consistency before the final release.',
      tag: 'Accurate by design',
      previewItems: ['Automated Offer Validation', 'Compensation Band Checks', 'Candidate Digital Signing']
    }
  ];

  const candidates = [
    {
      id: '1',
      name: 'Anika Sharma',
      role: 'Product Engineer · 8 yrs',
      skills: 'React · Node · System Architecture',
      matchScore: 94,
      tag: 'Best Fit',
      type: 'strong',
      avatarBg: 'from-amber-500 to-orange-600'
    },
    {
      id: '2',
      name: 'Rahul Menon',
      role: 'Product Engineer · 7 yrs',
      skills: 'React · AWS · CloudOps',
      matchScore: 89,
      tag: 'Strong',
      type: 'strong',
      avatarBg: 'from-sky-400 to-blue-600'
    },
    {
      id: '3',
      name: 'Neha Kapoor',
      role: 'Product Engineer · 9 yrs',
      skills: 'Node · Azure · Microservices',
      matchScore: 81,
      tag: 'Review',
      type: 'review',
      avatarBg: 'from-teal-400 to-emerald-600'
    },
    {
      id: '4',
      name: 'Vikram Singh',
      role: 'Product Engineer · 6 yrs',
      skills: 'Python · AWS · Gemini API',
      matchScore: 77,
      tag: 'Review',
      type: 'review',
      avatarBg: 'from-purple-400 to-indigo-600'
    }
  ];

  const filteredCandidates = candidates.filter(c => {
    if (candidateFilter === 'strong') return c.matchScore >= 85;
    if (candidateFilter === 'review') return c.matchScore < 85;
    return true;
  });

  return (
    <div className="space-y-12 animate-fade-in my-8 text-white">
      
      {/* SECTION 1: HERO HEADER */}
      <div className="relative rounded-3xl p-8 sm:p-12 border border-sky-400/30 bg-gradient-to-br from-[#0a1835] via-[#07132a] to-[#040a17] shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-6">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Hiring decisions, designed for <span className="text-gradient-sky">confidence.</span>
          </h1>

          <p className="text-base sm:text-xl text-sky-100/90 leading-relaxed font-medium max-w-3xl">
            A cinematic product story of how I shaped an enterprise recruitment platform that makes the path from vacancy to offer feel intelligent, accountable and remarkably clear.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <span className="px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-sky-500/20 text-sky-200 text-xs font-semibold">
              10+ Years of UX Practice
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-sky-500/20 text-sky-200 text-xs font-semibold">
              Enterprise B2B SaaS
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-sky-500/20 text-sky-200 text-xs font-semibold">
              Research → Strategy → Delivery
            </span>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={handleCopyMessage}
              className="px-6 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-sm shadow-lg shadow-sky-400/25 transition-all flex items-center gap-2"
            >
              {copied ? <Check className="w-4 h-4 text-slate-950" /> : <Copy className="w-4 h-4 text-slate-950" />}
              <span>{copied ? 'Message Copied to Clipboard!' : 'Copy Collaboration Message'}</span>
            </button>
            <button
              onClick={() => onNavigateToContact('Inquiry regarding Talent OS UX Case Study')}
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-sky-400/30 text-sky-200 hover:text-white text-sm font-semibold transition-all flex items-center gap-2"
            >
              <span>Discuss Talent OS Architecture</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 2: 01 / THE OPPORTUNITY */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-sky-500/20 space-y-8">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2">01 / The Opportunity</div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            One hiring process. Too many <span className="text-gradient-sky">invisible decisions.</span>
          </h2>
          <p className="text-sky-100/80 text-sm sm:text-base mt-3 max-w-3xl font-medium leading-relaxed">
            Behind every offer was a chain of recruiters, hiring managers, staffing leaders, policies and candidate signals. The work was not merely to redesign interfaces—it was to make the system legible for everyone moving through it.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-sky-500/20 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-sky-400" />
              What Needed to Change
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-sky-100/80">
              <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-500/10 flex gap-3">
                <span className="font-mono font-bold text-sky-400">01</span>
                <span>Recruiters were navigating disconnected actions, data and status changes across the hiring workflow.</span>
              </div>
              <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-500/10 flex gap-3">
                <span className="font-mono font-bold text-sky-400">02</span>
                <span>Hiring managers needed focused approvals—not another dense operational dashboard.</span>
              </div>
              <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-500/10 flex gap-3">
                <span className="font-mono font-bold text-sky-400">03</span>
                <span>Staffing leaders needed early risk visibility to intervene before roles slipped.</span>
              </div>
              <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-500/10 flex gap-3">
                <span className="font-mono font-bold text-sky-400">04</span>
                <span>AI needed to support decisions transparently, never obscure ownership.</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-sky-950/50 via-slate-900/80 to-slate-950 border border-sky-400/30 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-xs font-bold text-sky-400 uppercase tracking-widest">UX Leadership Quote</div>
              <blockquote className="text-lg sm:text-xl font-medium text-white italic leading-relaxed">
                “My role was to translate complex hiring operations into an experience people could use with speed, trust and clarity.”
              </blockquote>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-sky-500/20 text-center">
              <div>
                <div className="text-lg sm:text-2xl font-extrabold text-gradient-sky">3</div>
                <div className="text-[10px] text-sky-200/60 font-semibold uppercase">Decision Personas</div>
              </div>
              <div>
                <div className="text-lg sm:text-2xl font-extrabold text-gradient-sky">6+</div>
                <div className="text-[10px] text-sky-200/60 font-semibold uppercase">Connected Modules</div>
              </div>
              <div>
                <div className="text-lg sm:text-2xl font-extrabold text-gradient-sky">Full</div>
                <div className="text-[10px] text-sky-200/60 font-semibold uppercase">UX Ownership</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: 02 / VALUE BY AUDIENCE */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-sky-500/20 space-y-8">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2">02 / Value, by Audience</div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            The same product earns trust differently for <span className="text-gradient-sky">every decision maker.</span>
          </h2>
          <p className="text-sky-100/80 text-sm sm:text-base mt-2 font-medium">
            This is the client conversation I designed for: choose a lens and see the value that rises to the surface.
          </p>
        </div>

        {/* Persona Tabs */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          {(['ceo', 'design', 'hr'] as const).map(roleKey => (
            <button
              key={roleKey}
              onClick={() => setActiveRole(roleKey)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                activeRole === roleKey
                  ? 'bg-sky-400 text-slate-950 shadow-md shadow-sky-400/30'
                  : 'bg-slate-900 border border-sky-500/20 text-sky-200/80 hover:bg-sky-500/10'
              }`}
            >
              {roleData[roleKey].tag}
            </button>
          ))}
        </div>

        {/* Dynamic Persona Display */}
        <div className="grid md:grid-cols-3 gap-6 p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-sky-400/30 relative overflow-hidden">
          <div className="md:col-span-2 space-y-4">
            <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">{roleData[activeRole].tag}</span>
            <h3 className="text-2xl font-extrabold text-white leading-tight">{roleData[activeRole].title}</h3>
            <p className="text-sm text-sky-100/80 leading-relaxed font-medium">{roleData[activeRole].copy}</p>

            <div className="grid sm:grid-cols-2 gap-3 pt-4">
              {roleData[activeRole].points.map((pt, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-sky-950/50 border border-sky-500/15 flex items-center gap-2.5 text-xs text-sky-100/90 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 flex-shrink-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center gap-4 p-6 rounded-xl bg-gradient-to-b from-sky-950/60 to-slate-950 border border-sky-400/20 text-center">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-sky-500/20">
              <div className="text-xl font-extrabold text-gradient-sky">{roleData[activeRole].badge1Title}</div>
              <div className="text-xs text-sky-200/70 font-semibold">{roleData[activeRole].badge1Text}</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-sky-500/20">
              <div className="text-xl font-extrabold text-gradient-sky">{roleData[activeRole].badge2Title}</div>
              <div className="text-xs text-sky-200/70 font-semibold">{roleData[activeRole].badge2Text}</div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: 03 / THE HIRING DECISION JOURNEY */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-sky-500/20 space-y-8">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2">03 / The Hiring Decision Journey</div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            End-to-End Orchestrated <span className="text-gradient-sky">5-Chapter Workflow</span>
          </h2>
          <p className="text-sky-100/80 text-sm sm:text-base mt-2 font-medium">
            Click through the hiring stages below to inspect how each phase replaces operational noise with structured action.
          </p>
        </div>

        {/* Stepper Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {chapters.map((ch, idx) => (
            <button
              key={idx}
              onClick={() => setActiveChapter(idx)}
              className={`p-3 rounded-xl border text-left transition-all ${
                activeChapter === idx
                  ? 'bg-sky-400 text-slate-950 border-sky-300 font-bold shadow-md shadow-sky-400/20'
                  : 'bg-slate-900 border-sky-500/20 text-sky-200/70 hover:bg-sky-500/10'
              }`}
            >
              <div className="text-[10px] uppercase font-mono tracking-wider">{ch.num} Stage</div>
              <div className="text-xs font-bold truncate mt-0.5">{ch.title}</div>
            </button>
          ))}
        </div>

        {/* Active Stage Content Display */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-sky-400/30 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-block px-3 py-1 rounded-full bg-sky-400/20 border border-sky-400/30 text-sky-300 text-xs font-bold">
              {chapters[activeChapter].tag}
            </div>
            <div className="text-xs font-mono font-bold text-sky-400">Chapter {chapters[activeChapter].num} of 05</div>
            <h3 className="text-2xl font-bold text-white">{chapters[activeChapter].heading}</h3>
            <p className="text-sm text-sky-100/80 leading-relaxed">{chapters[activeChapter].description}</p>

            <div className="space-y-2 pt-2">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-400">Key Features:</div>
              {chapters[activeChapter].previewItems.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-sky-100/90">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-xl bg-[#040b19] border border-sky-500/20 space-y-4 font-mono text-xs text-sky-200/80">
            <div className="flex items-center justify-between pb-3 border-b border-sky-500/20">
              <span className="font-bold text-white">Talent OS • {chapters[activeChapter].title} Mode</span>
              <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
            </div>
            <div className="p-3 rounded bg-slate-900/80 border border-sky-500/15">
              &gt; Status: Active Workflow Phase {chapters[activeChapter].num}
            </div>
            <div className="p-3 rounded bg-slate-900/80 border border-sky-500/15">
              &gt; AI Grounding: Active Verification Rules
            </div>
            <div className="p-3 rounded bg-sky-950/60 border border-sky-400/30 text-sky-300 font-sans text-xs">
              ✦ {chapters[activeChapter].tag}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 5: 04 / DESIGN LAB - INTERACTIVE CANDIDATE MATCH */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-sky-500/20 space-y-8">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2">04 / Design Lab</div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Designed AI to be <span className="text-gradient-sky">visible, useful and accountable.</span>
          </h2>
          <p className="text-sky-100/80 text-sm sm:text-base mt-2 font-medium">
            The experience does not present intelligence as magic. It gives people a recommendation, the reason behind it, and a clear decision they own.
          </p>
        </div>

        {/* Interaction Principles */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-sky-500/20">
            <div className="text-xs font-extrabold text-sky-400 mb-1">Match Evidence</div>
            <div className="text-sm font-bold text-white">Why this candidate?</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/80 border border-sky-500/20">
            <div className="text-xs font-extrabold text-sky-400 mb-1">Confidence Signal</div>
            <div className="text-sm font-bold text-white">Never the only signal</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/80 border border-sky-500/20">
            <div className="text-xs font-extrabold text-sky-400 mb-1">Human Action</div>
            <div className="text-sm font-bold text-white">Always visible</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/80 border border-sky-500/20">
            <div className="text-xs font-extrabold text-sky-400 mb-1">Exception State</div>
            <div className="text-sm font-bold text-white">Clear recovery path</div>
          </div>
        </div>

        {/* Candidate Recommendation Interactive Demo */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-sky-400/30 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-sky-500/20">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-sky-400" />
                Interactive Shortlist Engine Demo
              </h3>
              <p className="text-xs text-sky-200/70">Test how recruiters filter AI candidate match evidence in real-time.</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setCandidateFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  candidateFilter === 'all' ? 'bg-sky-400 text-slate-950' : 'bg-slate-800 text-sky-200'
                }`}
              >
                All Candidates
              </button>
              <button
                onClick={() => setCandidateFilter('strong')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  candidateFilter === 'strong' ? 'bg-sky-400 text-slate-950' : 'bg-slate-800 text-sky-200'
                }`}
              >
                Strong Match (85%+)
              </button>
              <button
                onClick={() => setCandidateFilter('review')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  candidateFilter === 'review' ? 'bg-sky-400 text-slate-950' : 'bg-slate-800 text-sky-200'
                }`}
              >
                Needs Review (&lt;85%)
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {filteredCandidates.map(c => (
              <div key={c.id} className="p-4 rounded-xl bg-[#071328] border border-sky-500/20 hover:border-sky-400 transition-all flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.avatarBg} text-slate-950 font-extrabold text-xs flex items-center justify-center shadow-md`}>
                    {c.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{c.name}</div>
                    <div className="text-xs text-sky-200/70">{c.role}</div>
                    <div className="text-[10px] font-mono text-sky-400 mt-0.5">{c.skills}</div>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <div className="text-sm font-extrabold text-sky-300">{c.matchScore}% Fit</div>
                  <div className="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1">
                    <div className="h-full bg-sky-400 rounded-full" style={{ width: `${c.matchScore}%` }} />
                  </div>
                  <span className="inline-block mt-1 text-[9px] px-2 py-0.5 rounded bg-sky-400/20 text-sky-300 font-bold uppercase">
                    {c.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-sky-950/60 border border-sky-400/30 text-xs text-sky-200/90 leading-relaxed font-medium">
            <span className="font-bold text-sky-400">✦ AI Contextual Note:</span> Anika meets 8 of 9 core requirements and has the strongest recent-domain experience. Review availability before proceeding.
          </div>
        </div>
      </div>

      {/* SECTION 6: 05 / PRODUCT IMPACT & 06 / SENIOR DESIGN JUDGMENT */}
      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Product Impact */}
        <div className="glass-card rounded-3xl p-8 border border-sky-500/20 space-y-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-1">05 / Product Impact</div>
            <h3 className="text-2xl font-extrabold text-white">Success means faster action—without losing control.</h3>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-sky-500/20">
              <div className="text-lg font-extrabold text-sky-400">Faster</div>
              <p className="text-xs text-sky-100/80 mt-1">Reduced effort across vacancy creation, review and approval workflows.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-sky-500/20">
              <div className="text-lg font-extrabold text-sky-300">Clearer</div>
              <p className="text-xs text-sky-100/80 mt-1">A shared view of status, ownership, bottlenecks and next actions.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-sky-500/20">
              <div className="text-lg font-extrabold text-sky-200">Safer</div>
              <p className="text-xs text-sky-100/80 mt-1">Explainable AI and human confirmation at consequential moments.</p>
            </div>
          </div>
        </div>

        {/* Design Judgment Process */}
        <div className="glass-card rounded-3xl p-8 border border-sky-500/20 space-y-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-1">06 / Design Judgment</div>
            <h3 className="text-2xl font-extrabold text-white">The craft is in deciding what should feel simple.</h3>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-sky-500/20">
              <div className="font-mono text-sky-400 font-bold">01 Discover</div>
              <div className="text-sky-200/80 mt-1">Map people, workflow, policy and friction.</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-sky-500/20">
              <div className="font-mono text-sky-400 font-bold">02 Frame</div>
              <div className="text-sky-200/80 mt-1">Turn signals into product strategy.</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-sky-500/20">
              <div className="font-mono text-sky-400 font-bold">03 Prototype</div>
              <div className="text-sky-200/80 mt-1">Make journey tangible before build.</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-sky-500/20">
              <div className="font-mono text-sky-400 font-bold">04 Validate</div>
              <div className="text-sky-200/80 mt-1">Test real behaviour, not assumptions.</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-sky-500/20">
              <div className="font-mono text-sky-400 font-bold">05 Systemise</div>
              <div className="text-sky-200/80 mt-1">Build patterns that scale with product.</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-sky-500/20">
              <div className="font-mono text-sky-400 font-bold">06 Deliver</div>
              <div className="text-sky-200/80 mt-1">Partner through engineering build.</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-sky-950/60 border border-sky-400/20 text-xs text-sky-100/90 leading-relaxed font-medium">
            <strong>Core Pillars:</strong> Systems over screens · AI with restraint · Clarity builds trust
          </div>
        </div>

      </div>

    </div>
  );
};
