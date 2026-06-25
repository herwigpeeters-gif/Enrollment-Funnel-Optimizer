import React, { useState } from "react";
import { Sparkles, Send, BrainCircuit, Lightbulb, AlertCircle, RefreshCw } from "lucide-react";
import { OptimizationResponse } from "../types";

interface AiCompanionProps {
  onNewAuditLoaded: (data: OptimizationResponse) => void;
  defaultProgramText: string;
}

export default function AiCompanion({ onNewAuditLoaded, defaultProgramText }: AiCompanionProps) {
  const [customText, setCustomText] = useState(defaultProgramText);
  const [customQuestions, setCustomQuestions] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customText.trim()) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          programText: customText,
          currentCtas: ["info session", "download brochure", "apply now", "book a tour", "contact us"],
          customQuestions: customQuestions || undefined
        })
      });

      if (!response.ok) {
        throw new Error("Failed to connect to the CRO optimization backend.");
      }

      const data = await response.json();
      onNewAuditLoaded(data);
    } catch (err: any) {
      console.error(err);
      setErrorMessage("Could not connect to optimization server. Check if your development server is running correctly.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl" id="ai-companion-section">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-100 rounded-xl text-indigo-700">
            <BrainCircuit className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 font-display">Deep AI Program Page Optimizer</h3>
            <p className="text-xs text-slate-500">Run a real-time CRO audit on custom program descriptions or draft alternative copy options.</p>
          </div>
        </div>
        <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
          <Sparkles className="h-3 w-3 text-indigo-600 fill-indigo-600 animate-pulse" />
          Gemini 3.5 Flash Powered
        </span>
      </div>

      <form onSubmit={handleAuditSubmit} className="space-y-4" id="ai-companion-form">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700 flex justify-between items-center">
            <span>Program Copy or Syllabus Details</span>
            <button
              type="button"
              onClick={() => {
                setCustomText(defaultProgramText);
                setCustomQuestions("");
              }}
              className="text-indigo-600 hover:text-indigo-500 font-medium text-[10px] flex items-center gap-1"
              id="btn-reset-default"
            >
              <RefreshCw className="h-3 w-3" /> Reset to Antwerp MIM
            </button>
          </label>
          <textarea
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            rows={5}
            placeholder="Paste your course description, modules, or pricing details here..."
            className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600"
            id="input-program-text"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700 block">
            Custom Recruiting Challenge or Target Profile (Optional)
          </label>
          <input
            type="text"
            value={customQuestions}
            onChange={(e) => setCustomQuestions(e.target.value)}
            placeholder="e.g., 'Targeting international profiles worried about tuition' or 'Promoting the Global Track better'"
            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600"
            id="input-custom-questions"
          />
        </div>

        {errorMessage && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-xl text-xs flex items-center gap-2" id="ai-error-banner">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-400 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
          id="btn-submit-ai-audit"
        >
          {isLoading ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" />
              Auditing Layout Mechanics with Gemini...
            </>
          ) : (
            <>
              <Send className="h-3.5 w-3.5" />
              Analyze and Generate Custom CTA Hierarchy
            </>
          )}
        </button>
      </form>

      {/* Instant Inspiration Tips */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3" id="quick-inspiration-tips">
        <div className="p-3.5 bg-white border border-slate-200 rounded-xl text-xs flex gap-2.5">
          <Lightbulb className="h-5 w-5 text-indigo-500 mt-0.5 flex-shrink-0" />
          <div className="space-y-1">
            <span className="font-bold text-slate-900 block">Fewer Choice, More Leads</span>
            <p className="text-slate-500 leading-normal">
              When users face too many decisions, they bounce. Prioritizing one clear main route and tucking minor options into friendly help flows boosts conversions dramatically.
            </p>
          </div>
        </div>
        <div className="p-3.5 bg-white border border-slate-200 rounded-xl text-xs flex gap-2.5">
          <Lightbulb className="h-5 w-5 text-indigo-500 mt-0.5 flex-shrink-0" />
          <div className="space-y-1">
            <span className="font-bold text-slate-900 block">Write for Action</span>
            <p className="text-slate-500 leading-normal">
              Change passive admin verbs like &quot;Download&quot; or &quot;Apply&quot; into value-driven action phrases like &quot;Get Curriculum Outcomes&quot; to build early excitement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
