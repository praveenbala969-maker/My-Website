import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  MapPin, 
  Phone, 
  Send, 
  CheckCircle2, 
  Clock, 
  MessageSquare
} from 'lucide-react';

interface ContactViewProps {
  prefillNote?: string;
  onClearPrefillNote?: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ prefillNote, onClearPrefillNote }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceInterest, setServiceInterest] = useState('Web Development');
  const [targetTimeline, setTargetTimeline] = useState('1 - 3 Months');
  const [projectBrief, setProjectBrief] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (prefillNote) {
      setProjectBrief(prev => prev ? `${prev}\n\n${prefillNote}` : prefillNote);
    }
  }, [prefillNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onClearPrefillNote) onClearPrefillNote();
    }, 1200);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setServiceInterest('Web Development');
    setTargetTimeline('1 - 3 Months');
    setProjectBrief('');
    setIsSubmitted(false);
  };

  return (
    <div className="py-[35px] px-6 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column (5 cols): Info & Quote */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-6">
              Initiate <span className="text-sky-400">Contact</span>.
            </h1>
            <p className="text-sky-100/80 text-base leading-relaxed">
              Whether you have a fully-fleshed RFP or just a visionary product spark, our technical strategy team is ready to evaluate your scope.
            </p>
          </div>

          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-5 p-4 glass-card rounded-2xl border border-sky-500/20">
              <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-sky-300 flex-shrink-0 bg-sky-400/10 border border-sky-400/20">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] text-sky-200/60 font-extrabold uppercase tracking-wider">Email Us</p>
                <p className="text-base font-semibold text-white">partnerships@nexusdigital.io</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-4 glass-card rounded-2xl border border-sky-500/20">
              <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-sky-300 flex-shrink-0 bg-sky-400/10 border border-sky-400/20">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] text-sky-200/60 font-extrabold uppercase tracking-wider">Headquarters</p>
                <p className="text-base font-semibold text-white">Innovation Tower, San Francisco, CA</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-4 glass-card rounded-2xl border border-sky-500/20">
              <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-sky-300 flex-shrink-0 bg-sky-400/10 border border-sky-400/20">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] text-sky-200/60 font-extrabold uppercase tracking-wider">Direct Hotline</p>
                <p className="text-base font-semibold text-white">+1 (415) 890-3412</p>
              </div>
            </div>
          </div>

          {/* Client Quote */}
          <div className="p-8 glass-card rounded-3xl border-l-4 border-sky-400 bg-sky-950/40 relative overflow-hidden">
            <p className="italic text-sky-100/80 text-sm leading-relaxed mb-4">
              "The team at Nexus didn't just build our app; they redefined how we approach technical debt and product-led growth."
            </p>
            <p className="font-bold text-sm text-white">— CTO, Fortune 500 Enterprise</p>
          </div>

          <div className="flex items-center gap-3 text-xs text-sky-200/60 px-2">
            <Clock className="w-4 h-4 text-sky-400" />
            <span>Average response time: <strong>under 2 hours</strong> on business days.</span>
          </div>
        </div>

        {/* Right Column (7 cols): Contact Form / Confirmation */}
        <div className="lg:col-span-7">
          <div className="glass-card p-8 sm:p-12 rounded-[2.5rem] border border-sky-400/30 shadow-2xl relative overflow-hidden glass-modal">
            
            {isSubmitted ? (
              <div className="text-center py-12 space-y-6 animate-fade-in" id="contact-success-state">
                <div className="w-16 h-16 bg-sky-400/20 text-sky-300 rounded-full flex items-center justify-center mx-auto border border-sky-400/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-extrabold text-white">Transmission Received</h3>
                <p className="text-sky-100/80 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{fullName}</strong>. Our partnership leads and senior architects have received your inquiry and will reach out to <strong className="text-white">{email}</strong> within 24 business hours.
                </p>

                <div className="p-4 rounded-2xl bg-sky-950/60 border border-sky-500/20 text-left text-xs space-y-2 text-sky-200/90 max-w-md mx-auto">
                  <div><strong>Selected Service:</strong> {serviceInterest}</div>
                  <div><strong>Target Timeline:</strong> {targetTimeline}</div>
                </div>

                <button
                  onClick={handleReset}
                  className="px-6 py-3 bg-sky-400/20 hover:bg-sky-400/30 text-sky-100 border border-sky-400/30 rounded-xl text-xs font-bold transition-colors"
                >
                  Send Another Transmission
                </button>
              </div>
            ) : (
              <form id="contact-form" className="space-y-6" onSubmit={handleSubmit}>
                <div className="flex items-center justify-between pb-4 border-b border-sky-500/15">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-sky-400" />
                    Project Transmission Form
                  </h3>
                  <span className="text-xs text-sky-200/60">Strict NDA Protected</span>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-sky-200/60 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Sarah Jenkins"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-sky-950/50 border border-sky-500/20 rounded-xl px-4 py-3 text-sm text-white placeholder-sky-300/40 outline-none focus:border-sky-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-sky-200/60 mb-2">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="s.jenkins@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-sky-950/50 border border-sky-500/20 rounded-xl px-4 py-3 text-sm text-white placeholder-sky-300/40 outline-none focus:border-sky-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-sky-200/60 mb-2">
                      Service Interest
                    </label>
                    <select
                      value={serviceInterest}
                      onChange={(e) => setServiceInterest(e.target.value)}
                      className="w-full bg-[#081329] border border-sky-500/20 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-sky-400 transition-colors appearance-none"
                    >
                      <option value="Web Development">Web Engineering</option>
                      <option value="Mobile Engineering">Mobile App Engineering</option>
                      <option value="AI & Automation">AI & Machine Learning</option>
                      <option value="Cloud Architecture">Cloud & DevOps</option>
                      <option value="UI/UX Design">UI/UX & Product Design</option>
                      <option value="Cybersecurity">Cybersecurity & Code Audit</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-sky-200/60 mb-2">
                      Target Timeline
                    </label>
                    <select
                      value={targetTimeline}
                      onChange={(e) => setTargetTimeline(e.target.value)}
                      className="w-full bg-[#081329] border border-sky-500/20 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-sky-400 transition-colors appearance-none"
                    >
                      <option value="< 1 Month (Urgent)">&lt; 1 Month (Urgent)</option>
                      <option value="1 - 3 Months">1 – 3 Months</option>
                      <option value="3 - 6 Months">3 – 6 Months</option>
                      <option value="Flexible / Long-term">Flexible / Long-term</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-sky-200/60 mb-2">
                    Project Brief / Scope Details *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Describe your product vision, required tech stack, or target launch timeline..."
                    value={projectBrief}
                    onChange={(e) => setProjectBrief(e.target.value)}
                    className="w-full bg-sky-950/50 border border-sky-500/20 rounded-xl px-4 py-3 text-sm text-white placeholder-sky-300/40 outline-none focus:border-sky-400 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold rounded-xl shadow-lg shadow-sky-400/25 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Encrypting Transmission...</span>
                  ) : (
                    <>
                      <span>Send Transmission</span>
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};
