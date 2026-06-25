import React, { useState } from "react";
import { Sparkles, TrendingUp, Layout, FileText, BrainCircuit, ShieldAlert, CheckSquare, GraduationCap, ChevronRight, Compass } from "lucide-react";
import { AMS_PROGRAM_INFO, INITIAL_CTAS, VISITOR_PERSONAS, DEFAULT_FUNNEL_METRICS, DEFAULT_PREAUDITED_RESPONSE } from "./data";
import AuditSummary from "./components/AuditSummary";
import PageSimulator from "./components/PageSimulator";
import FunnelCalculator from "./components/FunnelCalculator";
import AiCompanion from "./components/AiCompanion";
import { OptimizationResponse } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<"audit" | "simulator" | "funnel" | "optimizer">("audit");
  const [auditData, setAuditData] = useState<OptimizationResponse>(DEFAULT_PREAUDITED_RESPONSE);

  const handleNewAuditLoaded = (newAudit: OptimizationResponse) => {
    setAuditData(newAudit);
    // Automatically switch to the audit tab to show results
    setActiveTab("audit");
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased" id="main-app-container">
      
      {/* Premium Top Navigation bar */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-xs" id="top-navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 bg-indigo-900 rounded-xl flex items-center justify-center text-white font-bold text-lg font-display">
              A
            </div>
            <div>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block font-mono">Antwerp Management School</span>
              <span className="text-sm font-bold text-slate-900 font-display">Enrollment CRO Sandbox</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 text-xs text-gray-500 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              Workspace Active
            </div>
            <a 
              href="https://www.antwerpmanagementschool.be/en/program/master-management"
              target="_blank" 
              rel="noreferrer noopener"
              className="px-3.5 py-1.5 border border-gray-200 hover:border-gray-300 text-slate-700 font-semibold rounded-lg text-xs transition-all flex items-center gap-1.5"
              id="btn-view-live-page"
            >
              View Live MIM Page <ChevronRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Problem Statement Frame */}
      <section className="bg-gradient-to-b from-indigo-950 to-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-900" id="hero-statement">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 text-indigo-400 font-bold uppercase tracking-wider text-[10px] rounded-full border border-indigo-500/20">
            <ShieldAlert className="h-3.5 w-3.5 text-amber-400" />
            User Experience Friction Alert
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white font-display tracking-tight leading-tight max-w-4xl">
            Streamlining the Master in Management Conversion Journey
          </h2>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-3xl">
            Currently, the <strong className="font-semibold text-white">Master in Management</strong> program page delivers rich academic content but distracts prospects with <strong className="font-semibold text-indigo-300">5 competing visual CTAs</strong> (Brochure, Apply, Info Session, Book a Tour, and Contact Us) styled with equal priority. This lack of hierarchy leads to cognitive fatigue, higher landing page bounce rates, and leaky recruitment funnels.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-xs" id="quick-principles-row">
            <div className="bg-white/5 p-4 rounded-xl border border-white/5">
              <span className="text-amber-400 font-bold block mb-1">THE FRICTION</span>
              <p className="text-slate-300">Choice overload forces prospects to choose which stage they are in, leading to action paralysis.</p>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5">
              <span className="text-indigo-400 font-bold block mb-1">THE SOLUTION</span>
              <p className="text-slate-300">Structure actions into clear tiers: Primary (Apply), Secondary (Brochure), and Contextual Chat.</p>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5">
              <span className="text-emerald-400 font-bold block mb-1">THE OUTCOME</span>
              <p className="text-slate-300">Fewer clicks, relevant next-steps per intent level, and increased class enrollment yield.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Tabs Workspace Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="sandbox-workspace">
        
        {/* Workspace Navigation Bar */}
        <div className="flex border-b border-gray-200 overflow-x-auto space-x-6 mb-8 scrollbar-none" id="workspace-tabs-bar">
          <button
            onClick={() => setActiveTab("audit")}
            className={`pb-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === "audit"
                ? "border-indigo-600 text-indigo-700"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
            id="tab-btn-audit"
          >
            <FileText className="h-4.5 w-4.5" />
            CRO Friction Audit
          </button>
          
          <button
            onClick={() => setActiveTab("simulator")}
            className={`pb-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === "simulator"
                ? "border-indigo-600 text-indigo-700"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
            id="tab-btn-simulator"
          >
            <Layout className="h-4.5 w-4.5" />
            Interactive Layout Sandbox
          </button>
          
          <button
            onClick={() => setActiveTab("funnel")}
            className={`pb-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === "funnel"
                ? "border-indigo-600 text-indigo-700"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
            id="tab-btn-funnel"
          >
            <TrendingUp className="h-4.5 w-4.5" />
            ROI & Funnel Calculator
          </button>

          <button
            onClick={() => setActiveTab("optimizer")}
            className={`pb-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === "optimizer"
                ? "border-indigo-600 text-indigo-700"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
            id="tab-btn-optimizer"
          >
            <BrainCircuit className="h-4.5 w-4.5" />
            Deep AI Custom Auditor
          </button>
        </div>

        {/* Tab Content Canvas */}
        <div className="transition-all duration-300" id="tab-viewport">
          {activeTab === "audit" && (
            <div className="space-y-6" id="view-audit-tab">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-100 mb-2">
                <div>
                  <h4 className="text-base font-bold text-slate-900 font-display flex items-center gap-1.5">
                    <Compass className="h-4.5 w-4.5 text-indigo-600" />
                    Master in Management Conversion Audit
                  </h4>
                  <p className="text-xs text-gray-500">Expert behavioral analysis on how prospects read and complete program requests.</p>
                </div>
                <button
                  onClick={() => setActiveTab("simulator")}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs transition-all shadow-xs flex items-center gap-1.5"
                >
                  Enter Layout Simulator <ChevronRight className="h-3 w-3" />
                </button>
              </div>
              <AuditSummary data={auditData} />
            </div>
          )}

          {activeTab === "simulator" && (
            <div className="space-y-4" id="view-simulator-tab">
              <div className="bg-white p-5 rounded-xl border border-slate-100 mb-2">
                <h4 className="text-base font-bold text-slate-900 font-display">A/B Redesign Simulator</h4>
                <p className="text-xs text-gray-500 mt-1">
                  Interact with our side-by-side redesign playground. Witness how we transform five competing buttons into a clean hierarchy and see how the layout responds as you select different student personas.
                </p>
              </div>
              <PageSimulator 
                ctas={INITIAL_CTAS} 
                personas={VISITOR_PERSONAS} 
                programInfo={AMS_PROGRAM_INFO} 
              />
            </div>
          )}

          {activeTab === "funnel" && (
            <div className="space-y-4" id="view-funnel-tab">
              <FunnelCalculator initialMetrics={DEFAULT_FUNNEL_METRICS} />
            </div>
          )}

          {activeTab === "optimizer" && (
            <div className="space-y-4" id="view-optimizer-tab">
              <AiCompanion 
                onNewAuditLoaded={handleNewAuditLoaded} 
                defaultProgramText={AMS_PROGRAM_INFO.description} 
              />
            </div>
          )}
        </div>

      </main>

      {/* Strategic Blueprint Summary Section */}
      <section className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 mt-16" id="strategic-blueprint-section">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="border-b border-slate-800 pb-4">
            <h3 className="text-xl font-bold font-display text-white">Admissions Conversion Blueprint: Recommended Next-Steps</h3>
            <p className="text-xs text-slate-400 mt-1">Implementing an elite user journey on Antwerp Management School pages.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs" id="blueprint-steps-grid">
            
            {/* Step 1 */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold font-mono">01</span>
                <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Primary Hero Focus</h4>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Reposition <strong className="text-white">Apply Now</strong> as the focal primary button in the hero banner. Style it with the highest visual prominence (using contrasting brand fills). Reframe text from a passive command to an urgent benefit (e.g. <strong className="text-indigo-200 font-semibold">&ldquo;Secure Your Intake - Start Application&rdquo;</strong>).
              </p>
            </div>

            {/* Step 2 */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold font-mono">02</span>
                <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">The Brochure Catchpoint</h4>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Designate <strong className="text-white">Download Brochure</strong> as the primary Secondary CTA. Rather than hiding it or displaying it beside 4 other things, place it prominently as a warm lead capture box. Rewrite as <strong className="text-indigo-200 font-semibold">&ldquo;Get Complete Curriculum &amp; Career Guide (PDF)&rdquo;</strong> to maximize lead generation.
              </p>
            </div>

            {/* Step 3 */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold font-mono">03</span>
                <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Humanized Assistance</h4>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Consolidate <strong className="text-white">Contact Us</strong> and <strong className="text-white">Book a Tour</strong> into a welcoming, persistent, floating chat window such as <strong className="text-indigo-200 font-semibold">&ldquo;Chat with Emma - Student Ambassador&rdquo;</strong>. This builds direct relationship trust, answering custom inquiries while lowering form-filling friction.
              </p>
            </div>

          </div>

          {/* Quick final quote */}
          <div className="p-4 bg-slate-950/40 rounded-xl border border-slate-800 flex items-center justify-between text-xs" id="concluding-quote">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-indigo-400" />
              <span className="text-slate-300 font-medium">Prepared for Herwig Peeters and the Antwerp Management School admissions committee.</span>
            </div>
            <span className="text-[10px] text-slate-500 font-mono">AMS CRO-V1.0</span>
          </div>
        </div>
      </section>

      {/* Humble Footer */}
      <footer className="bg-slate-950 text-slate-600 text-center py-6 text-[10px]" id="app-footer">
        <p>© 2026 Antwerp Management School Enrollment CRO Optimization Sandbox. Built to demonstrate high-converting design hierarchy.</p>
      </footer>

    </div>
  );
}
