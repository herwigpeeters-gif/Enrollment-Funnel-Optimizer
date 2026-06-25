import React from "react";
import { Sparkles, AlertTriangle, CheckCircle, ArrowRight, Lightbulb } from "lucide-react";
import { OptimizationResponse } from "../types";

interface AuditSummaryProps {
  data: OptimizationResponse;
}

export default function AuditSummary({ data }: AuditSummaryProps) {
  const isFallback = data.isFallback;

  return (
    <div className="space-y-8" id="audit-summary-section">
      {/* API Key Warning if using fallback pre-audited data */}
      {isFallback && data.apiKeyWarning && (
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl" id="api-key-warning">
          <div className="flex items-start">
            <AlertTriangle className="h-5 w-5 text-amber-600 mr-3 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-amber-800">
                Using Local Seeded Expert Audit & Redesign Simulator
              </p>
              <p className="text-xs text-amber-700 mt-1">
                You can add your own <strong className="font-semibold">GEMINI_API_KEY</strong> in the <strong className="font-semibold">Secrets panel</strong> (Settings icon in bottom-left/top-right) to enable fully dynamic real-time auditing of custom text and copy.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="metrics-grid">
        {/* Cognitive Load */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between" id="metric-cognitive-load">
          <div>
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Cognitive Load Index</h3>
              <span className="text-xs px-2.5 py-1 bg-amber-50 text-amber-700 font-medium rounded-full">Friction Measure</span>
            </div>
            <p className="text-xs text-gray-400 mb-6">
              Measures the amount of mental effort required by a visitor to decide on a next step. Higher scores mean increased frustration and exit probability.
            </p>
          </div>
          <div className="flex items-center justify-around py-4">
            <div className="text-center">
              <div className="text-xs text-gray-400 font-mono">BEFORE</div>
              <div className="text-4xl font-bold text-red-500 mt-1 font-display">{data.cognitiveLoadScoreBefore}/100</div>
              <div className="text-xs text-red-400 mt-1 font-medium">Paralyzing Noise</div>
            </div>
            <div className="h-12 w-px bg-gray-100"></div>
            <div className="text-center">
              <div className="text-xs text-gray-400 font-mono">AFTER</div>
              <div className="text-4xl font-bold text-emerald-500 mt-1 font-display">{data.cognitiveLoadScoreAfter}/100</div>
              <div className="text-xs text-emerald-500 mt-1 font-medium">Clarity Achieved</div>
            </div>
          </div>
          <div className="mt-4 bg-emerald-50 p-3 rounded-xl flex items-center">
            <Sparkles className="h-4 w-4 text-emerald-600 mr-2 flex-shrink-0" />
            <span className="text-xs text-emerald-800 font-medium">
              Over {data.cognitiveLoadScoreBefore - data.cognitiveLoadScoreAfter}% reduction in visual friction!
            </span>
          </div>
        </div>

        {/* Bounce Rate */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between" id="metric-bounce-rate">
          <div>
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Estimated Page Bounce Rate</h3>
              <span className="text-xs px-2.5 py-1 bg-sky-50 text-sky-700 font-medium rounded-full">Retention Estimate</span>
            </div>
            <p className="text-xs text-gray-400 mb-6">
              Percentage of prospective students who leave the page without interacting with any program options.
            </p>
          </div>
          <div className="flex items-center justify-around py-4">
            <div className="text-center">
              <div className="text-xs text-gray-400 font-mono">BEFORE</div>
              <div className="text-4xl font-bold text-gray-400 mt-1 font-display">{data.bounceRateEstimateBefore}%</div>
              <div className="text-xs text-gray-400 mt-1 font-medium">High Drop-offs</div>
            </div>
            <div className="h-12 w-px bg-gray-100"></div>
            <div className="text-center">
              <div className="text-xs text-gray-400 font-mono">AFTER</div>
              <div className="text-4xl font-bold text-sky-600 mt-1 font-display">{data.bounceRateEstimateAfter}%</div>
              <div className="text-xs text-sky-500 mt-1 font-medium">Doubled Interest</div>
            </div>
          </div>
          <div className="mt-4 bg-sky-50 p-3 rounded-xl flex items-center">
            <CheckCircle className="h-4 w-4 text-sky-600 mr-2 flex-shrink-0" />
            <span className="text-xs text-sky-800 font-medium">
              Saving {data.bounceRateEstimateBefore - data.bounceRateEstimateAfter} out of every 100 visitors from abandoning!
            </span>
          </div>
        </div>
      </div>

      {/* Key Friction Analysis */}
      <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100" id="friction-analysis">
        <h3 className="text-base font-semibold text-gray-900 font-display flex items-center mb-4">
          <AlertTriangle className="h-5 w-5 text-amber-500 mr-2" />
          Friction Audit: What Causes Drop-offs Today?
        </h3>
        <div className="space-y-4" id="friction-points">
          {data.keyFrictionAnalysis.map((point, index) => (
            <div key={index} className="flex items-start bg-white p-4 rounded-xl shadow-xs border border-gray-100">
              <span className="flex items-center justify-center h-6 w-6 rounded-full bg-amber-50 text-amber-700 text-xs font-bold font-mono mr-3 flex-shrink-0 mt-0.5">
                {index + 1}
              </span>
              <p className="text-xs text-gray-600 leading-relaxed">{point}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Copywriting Makeover Table */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm" id="copywriting-makeovers">
        <h3 className="text-base font-semibold text-gray-900 font-display flex items-center mb-2">
          <Lightbulb className="h-5 w-5 text-indigo-500 mr-2" />
          High-Converting CTA Makeovers
        </h3>
        <p className="text-xs text-gray-500 mb-6">
          Reframing commands to highlight target benefits instead of administrative duties.
        </p>

        <div className="overflow-x-auto rounded-xl border border-gray-100" id="makeover-table-container">
          <table className="min-w-full divide-y divide-gray-100 text-left">
            <thead className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Original Label</th>
                <th className="px-4 py-3"></th>
                <th className="px-4 py-3">Optimized Action Copy</th>
                <th className="px-4 py-3">Psychological Leverage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs text-gray-600">
              {data.copywritingMakeovers.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50/50">
                  <td className="px-4 py-4 font-mono text-gray-400 line-through max-w-[150px] truncate">{item.original}</td>
                  <td className="px-2 py-4">
                    <ArrowRight className="h-4 w-4 text-indigo-500" />
                  </td>
                  <td className="px-4 py-4 font-semibold text-indigo-950 bg-indigo-50/20">{item.makeover}</td>
                  <td className="px-4 py-4 text-gray-500 max-w-sm leading-relaxed">{item.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Persuasive Board Value Pointers */}
      <div className="bg-indigo-900 text-white p-6 rounded-2xl shadow-md" id="persuasive-pointers">
        <h4 className="text-sm font-semibold text-indigo-200 uppercase tracking-wider mb-3">CRO Value Case for Stakeholders</h4>
        <div className="space-y-3" id="pointers-list">
          {data.persuasiveValuePointers.map((pointer, index) => (
            <div key={index} className="flex items-start">
              <span className="text-emerald-400 mr-2 mt-0.5">✔</span>
              <p className="text-xs text-indigo-100 leading-relaxed">{pointer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
