import React, { useState } from "react";
import { Eye, Calendar, Sparkles, MessageSquare, Download, Award, UserCheck, Star, Info } from "lucide-react";
import { CTA, VisitorPersona } from "../types";

interface PageSimulatorProps {
  ctas: CTA[];
  personas: VisitorPersona[];
  programInfo: {
    title: string;
    school: string;
    tagline: string;
    location: string;
    duration: string;
    tuition: number;
    ranking: string;
    startDate: string;
    requirements: string;
  };
}

export default function PageSimulator({ ctas, personas, programInfo }: PageSimulatorProps) {
  const [activeTab, setActiveTab] = useState<"before" | "after">("after");
  const [selectedPersona, setSelectedPersona] = useState<VisitorPersona | null>(personas[0]);
  const [showAmbassadorChat, setShowAmbassadorChat] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState<string | null>(null);

  const handleCtaClick = (label: string) => {
    setShowConfirmation(`You clicked: "${label}". In a real environment, this triggers a high-converting dedicated modal instead of dumping the user onto a generic external application form.`);
    setTimeout(() => setShowConfirmation(null), 6000);
  };

  const getPersonaHighlight = (ctaId: string) => {
    if (!selectedPersona) return false;
    if (selectedPersona.stage === "awareness" && ctaId === "cta-brochure") return true;
    if (selectedPersona.stage === "consideration" && ctaId === "cta-session") return true;
    if (selectedPersona.stage === "decision" && ctaId === "cta-apply") return true;
    return false;
  };

  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl overflow-hidden shadow-xl border border-slate-800" id="page-simulator-section">
      {/* Simulation Header / Controls */}
      <div className="p-6 bg-slate-950 border-b border-slate-800 space-y-4" id="simulation-header">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="text-[10px] px-2 py-0.5 bg-indigo-500/10 text-indigo-400 font-bold uppercase tracking-wider rounded-md border border-indigo-500/20">
              Interactive Design Sandbox
            </span>
            <h3 className="text-lg font-bold text-white font-display mt-1 font-sans">AMS Program Page UX Redesign</h3>
          </div>
          
          {/* Before/After Toggle */}
          <div className="inline-flex bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab("before")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center ${
                activeTab === "before"
                  ? "bg-red-500 text-white shadow-md"
                  : "text-slate-400 hover:text-slate-200"
              }`}
              id="btn-toggle-before"
            >
              <Eye className="h-3.5 w-3.5 mr-1.5" />
              Before (Crowded Setup)
            </button>
            <button
              onClick={() => setActiveTab("after")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center ${
                activeTab === "after"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-400 hover:text-slate-200"
              }`}
              id="btn-toggle-after"
            >
              <Sparkles className="h-3.5 w-3.5 mr-1.5" />
              After (Prioritized Strategy)
            </button>
          </div>
        </div>

        {/* Persona Selector Row */}
        <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 space-y-2" id="persona-selector-container">
          <div className="text-xs text-slate-400 font-semibold flex items-center">
            <UserCheck className="h-4 w-4 text-indigo-400 mr-2" />
            Select a Prospective Student Persona to Simulate Their Intent Level:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {personas.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPersona(p)}
                className={`flex items-center text-left p-3 rounded-lg border transition-all text-xs ${
                  selectedPersona?.id === p.id
                    ? "bg-indigo-950/40 border-indigo-500/50 text-white ring-2 ring-indigo-500/20"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                }`}
                id={`persona-btn-${p.id}`}
              >
                <img
                  src={p.avatar}
                  alt={p.name}
                  className="h-8 w-8 rounded-full border border-slate-700 object-cover mr-2.5 flex-shrink-0"
                />
                <div>
                  <div className="font-bold">{p.name}</div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-1">
                    <span>{p.role} • </span>
                    <span className="font-semibold text-indigo-400">{p.awarenessLevel}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {selectedPersona && (
            <div className="mt-3 bg-slate-950/60 p-3 rounded-lg text-[11px] text-slate-300 border-l-2 border-indigo-500 leading-relaxed animate-fade-in" id="persona-context-card">
              <span className="font-semibold text-white">Visitor State & Need:</span> &ldquo;{selectedPersona.motivation}&rdquo; <br />
              <span className="text-indigo-400 font-medium text-[10px]">Core Target CTA: </span> 
              <span className="font-semibold">
                {selectedPersona.stage === "awareness" 
                  ? "Download Curriculum Brochure (Information Seek)" 
                  : selectedPersona.stage === "consideration" 
                    ? "Info Session Signup (Interactive Verification)" 
                    : "Apply Now Portal (Conversion Submit)"}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Banner */}
      {showConfirmation && (
        <div className="bg-indigo-900 text-indigo-100 p-4 border-b border-indigo-800 text-xs text-center flex justify-center items-center font-medium" id="cta-confirmation">
          <Sparkles className="h-4 w-4 text-amber-400 mr-2" />
          {showConfirmation}
        </div>
      )}

      {/* Simulator Canvas */}
      <div className="p-6 bg-slate-950/20" id="simulation-canvas">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Program Description */}
          <div className="lg:col-span-8 space-y-6 bg-slate-900/30 p-6 rounded-2xl border border-slate-800">
            {/* School Header */}
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-wider text-indigo-400 font-bold">{programInfo.school}</span>
              <h1 className="text-2xl md:text-3xl font-bold text-white font-display tracking-tight leading-tight">{programInfo.title}</h1>
              <p className="text-xs text-slate-300 italic">{programInfo.tagline}</p>
            </div>

            {/* Quick Badges Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 text-xs">
              <div>
                <span className="text-slate-500 block text-[9px] uppercase font-bold">Duration</span>
                <span className="text-slate-200 font-semibold">{programInfo.duration.split(" (")[0]}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[9px] uppercase font-bold">Location</span>
                <span className="text-slate-200 font-semibold">{programInfo.location}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[9px] uppercase font-bold">Language</span>
                <span className="text-slate-200 font-semibold">English</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[9px] uppercase font-bold">Tuition Fee</span>
                <span className="text-slate-200 font-semibold">€{programInfo.tuition.toLocaleString()}</span>
              </div>
            </div>

            {/* Elite Academic Ranking Banner */}
            <div className="bg-indigo-950/20 p-4 rounded-xl border border-indigo-900/30 flex items-start gap-3">
              <Award className="h-5 w-5 text-indigo-400 mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider block">Prestigious Standing</span>
                <p className="text-xs text-indigo-200 mt-0.5">{programInfo.ranking}</p>
              </div>
            </div>

            {/* Program Content Overview */}
            <div className="space-y-4">
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Program Differentiators</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
                  <span className="h-7 w-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold flex items-center justify-center mb-2 font-mono">01</span>
                  <h5 className="text-xs font-bold text-white">Global Leadership Track</h5>
                  <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">A core self-awareness development journey focusing on collaboration, global citizenship, and real leadership competencies.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
                  <span className="h-7 w-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold flex items-center justify-center mb-2 font-mono">02</span>
                  <h5 className="text-xs font-bold text-white">In-Company Master Project</h5>
                  <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">Students spend several months solving real-world strategic business consultancy challenges for actual enterprise clients.</p>
                </div>
              </div>
            </div>

            {/* Responsive Hero CTA for After Mode */}
            {activeTab === "after" && (
              <div className="bg-gradient-to-r from-indigo-950/50 to-slate-900 p-6 rounded-xl border border-indigo-500/30 space-y-4 relative overflow-hidden" id="after-hero-banner">
                <div className="absolute top-0 right-0 h-24 w-24 bg-indigo-500/10 rounded-full blur-2xl"></div>
                
                <div className="space-y-1">
                  <span className="text-[9px] uppercase font-bold text-indigo-400 tracking-wider">Start Your Management Journey</span>
                  <h4 className="text-sm font-bold text-white">Take Your Next Step with Antwerp Management School</h4>
                  <p className="text-[11px] text-slate-400">Our upcoming cohort intakes are open for recent graduates seeking high-impact careers.</p>
                </div>

                <div className="flex flex-wrap gap-3.5 pt-2" id="after-hero-ctas">
                  {selectedPersona?.stage === "awareness" ? (
                    <button
                      onClick={() => handleCtaClick(ctas.find(c => c.id === "cta-brochure")?.proposedLabel || "")}
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg shadow-lg flex items-center gap-2 transform active:scale-95 transition-all"
                      id="hero-cta-brochure-focused"
                    >
                      <Download className="h-4 w-4" />
                      Get Complete Curriculum & Career Guide (PDF)
                    </button>
                  ) : selectedPersona?.stage === "consideration" ? (
                    <button
                      onClick={() => handleCtaClick(ctas.find(c => c.id === "cta-session")?.proposedLabel || "")}
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg shadow-lg flex items-center gap-2 transform active:scale-95 transition-all"
                      id="hero-cta-session-focused"
                    >
                      <Calendar className="h-4 w-4" />
                      Book Next Online Info Session (Live Q&A)
                    </button>
                  ) : (
                    <button
                      onClick={() => handleCtaClick(ctas.find(c => c.id === "cta-apply")?.proposedLabel || "")}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg shadow-lg flex items-center gap-2 transform active:scale-95 transition-all"
                      id="hero-cta-apply-focused"
                    >
                      <Star className="h-4 w-4 text-amber-300 fill-amber-300" />
                      Secure Your Intake - Start Your Application
                    </button>
                  )}

                  {selectedPersona?.stage !== "awareness" && (
                    <button
                      onClick={() => handleCtaClick("Get Curriculum Brochure")}
                      className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold rounded-lg border border-slate-700 flex items-center gap-1.5 transition-all"
                      id="hero-secondary-brochure"
                    >
                      Get Curriculum Brochure
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Panel containing CTAs */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4" id="sidebar-cta-card">
              <div className="border-b border-slate-800 pb-3">
                <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">Enrollment Desk</span>
                <h4 className="text-sm font-bold text-white font-display">Admissions Next Steps</h4>
              </div>

              {/* BEFORE layout (all 5 competing CTAs stacked equally) */}
              {activeTab === "before" ? (
                <div className="space-y-3" id="before-cta-stack">
                  <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-xl mb-4 text-[11px] text-red-300 flex items-start leading-relaxed">
                    <Info className="h-4 w-4 text-red-400 mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>The Problem:</strong> 5 equal-priority, competing call to actions with zero hierarchy. The candidate suffers cognitive overload.
                    </span>
                  </div>

                  {ctas.map((cta) => (
                    <button
                      key={cta.id}
                      onClick={() => handleCtaClick(cta.originalLabel)}
                      className="w-full text-center py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold rounded-lg border border-slate-700 text-xs transition-all flex items-center justify-center gap-2"
                      id={`before-btn-${cta.id}`}
                    >
                      <span>{cta.originalLabel}</span>
                    </button>
                  ))}
                  <div className="text-[10px] text-slate-500 text-center italic mt-2">
                    All buttons share the same size, styling, and relative priority.
                  </div>
                </div>
              ) : (
                /* AFTER layout (prioritized CTAs) */
                <div className="space-y-4" id="after-cta-stack">
                  
                  {/* Primary CTA Slot */}
                  <div className="space-y-1.5">
                    <span className="text-[9px] uppercase font-bold text-emerald-400 tracking-widest block font-mono">Primary Action</span>
                    
                    <button
                      onClick={() => handleCtaClick("Start Your Application")}
                      className={`w-full py-3 text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                        getPersonaHighlight("cta-apply")
                          ? "bg-emerald-600 hover:bg-emerald-500 text-white ring-4 ring-emerald-500/20 scale-[1.02]"
                          : "bg-indigo-600 hover:bg-indigo-500 text-white"
                      }`}
                      id="after-primary-action-btn"
                    >
                      <UserCheck className="h-4 w-4" />
                      Start Your Application
                    </button>
                    <p className="text-[10px] text-slate-400 text-center leading-tight">
                      Best for candidates ready to submit credentials.
                    </p>
                  </div>

                  {/* Secondary CTA Options */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-800">
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-widest block font-mono">Explore & Nurture</span>
                    
                    {/* Brochure CTA */}
                    <button
                      onClick={() => handleCtaClick("Download Brochure")}
                      className={`w-full py-2.5 text-xs font-semibold rounded-lg border text-left px-3 flex items-center justify-between transition-all ${
                        getPersonaHighlight("cta-brochure")
                          ? "bg-indigo-950/50 border-indigo-500/80 text-white font-bold ring-2 ring-indigo-500/30 scale-[1.01]"
                          : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"
                      }`}
                      id="after-secondary-brochure-btn"
                    >
                      <span className="flex items-center gap-2">
                        <Download className="h-3.5 w-3.5 text-indigo-400" />
                        Download PDF Brochure
                      </span>
                      {getPersonaHighlight("cta-brochure") && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 bg-indigo-500 text-white rounded">Recommended</span>
                      )}
                    </button>

                    {/* Info Session CTA */}
                    <button
                      onClick={() => handleCtaClick("Register for Info Session")}
                      className={`w-full py-2.5 text-xs font-semibold rounded-lg border text-left px-3 flex items-center justify-between transition-all ${
                        getPersonaHighlight("cta-session")
                          ? "bg-indigo-950/50 border-indigo-500/80 text-white font-bold ring-2 ring-indigo-500/30 scale-[1.01]"
                          : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"
                      }`}
                      id="after-secondary-session-btn"
                    >
                      <span className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                        Sign Up for Next Webinar
                      </span>
                      {getPersonaHighlight("cta-session") && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 bg-indigo-500 text-white rounded">Recommended</span>
                      )}
                    </button>
                  </div>

                  {/* Clean up */}
                  <div className="pt-2 border-t border-slate-800 space-y-1 text-slate-500">
                    <div className="text-[10px] uppercase font-bold tracking-widest font-mono text-slate-500 mb-1">Streamlined Options</div>
                    <p className="text-[10px] leading-relaxed">
                      ❌ <span className="line-through">Book a Tour</span> &amp; <span className="line-through">Contact Us</span> buttons have been removed from the stack to prevent decision overload. They are integrated into a supportive, conversational concierge.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Ambassador Chat Widget */}
            {activeTab === "after" && (
              <div className="bg-slate-900 border border-indigo-500/20 p-4 rounded-2xl relative overflow-hidden" id="ambassador-chat-widget">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <span className="absolute bottom-0 right-0 h-2 w-2 bg-emerald-500 rounded-full ring-2 ring-slate-900"></span>
                      <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80"
                        alt="Emma"
                        className="h-8 w-8 rounded-full border border-indigo-400/40 object-cover"
                      />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white">Ask Student Ambassador Emma</h5>
                      <p className="text-[10px] text-slate-400">Master in Management &rsquo;25 Grad</p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowAmbassadorChat(!showAmbassadorChat)}
                    className="p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold flex items-center gap-1 transition-all"
                    id="btn-toggle-chat"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    Chat
                  </button>
                </div>

                {showAmbassadorChat && (
                  <div className="mt-3 pt-3 border-t border-slate-800 space-y-3 animate-fade-in" id="chat-expanded">
                    <div className="bg-slate-950 p-2.5 rounded-xl text-[11px] text-slate-300 leading-relaxed">
                      &ldquo;Hi! I completed my MIM program last month and spent my consultancy project at a major bank in Brussels. Ask me anything about studies, student housing, or life in Antwerp!&rdquo;
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Type your question..."
                        className="bg-slate-950 border border-slate-850 text-slate-300 text-[11px] rounded-lg px-2.5 py-1.5 flex-grow focus:outline-none focus:border-indigo-500"
                        id="chat-input"
                      />
                      <button
                        onClick={() => handleCtaClick("Chat Message Sent")}
                        className="bg-indigo-600 hover:bg-indigo-500 px-2 rounded-lg text-white font-bold text-xs"
                        id="chat-send-btn"
                      >
                        ➔
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
