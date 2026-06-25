import React, { useState } from "react";
import { TrendingUp, Users, Euro, Sparkles, AlertCircle, HelpCircle } from "lucide-react";
import { FunnelMetrics } from "../types";

interface FunnelCalculatorProps {
  initialMetrics: FunnelMetrics;
}

export default function FunnelCalculator({ initialMetrics }: FunnelCalculatorProps) {
  const [traffic, setTraffic] = useState(initialMetrics.traffic);
  const [currentConvRate, setCurrentConvRate] = useState(initialMetrics.currentConvRate);
  const [proposedConvRate, setProposedConvRate] = useState(initialMetrics.proposedConvRate);
  const [tuitionFee, setTuitionFee] = useState(initialMetrics.tuitionFee);
  const [cohortGoal, setCohortGoal] = useState(initialMetrics.enrollmentGoal);

  // Constants based on business school conversion norms
  const enquiryToAppRate = 0.35; // 35% of enquiries complete a formal application
  const appToEnrolledRate = 0.15; // 15% of submitted applications result in enrollment

  // Calculations
  const currentEnquiries = Math.round(traffic * (currentConvRate / 100));
  const proposedEnquiries = Math.round(traffic * (proposedConvRate / 100));
  const additionalEnquiries = proposedEnquiries - currentEnquiries;

  const currentEnrolled = Math.round(currentEnquiries * enquiryToAppRate * appToEnrolledRate);
  const proposedEnrolled = Math.round(proposedEnquiries * enquiryToAppRate * appToEnrolledRate);
  const additionalEnrolled = Math.max(0, proposedEnrolled - currentEnrolled);

  const currentRevenue = currentEnrolled * tuitionFee;
  const proposedRevenue = proposedEnrolled * tuitionFee;
  const additionalRevenue = additionalEnrolled * tuitionFee;

  const isCapped = proposedEnrolled > cohortGoal;

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-8" id="funnel-calculator-section">
      <div>
        <h3 className="text-lg font-semibold text-gray-950 font-display flex items-center">
          <TrendingUp className="h-5 w-5 text-indigo-600 mr-2" />
          Interactive Enrollment & Revenue Funnel Impact
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          Simulate how reducing cognitive load on your program page directly expands your student cohort and increases annual tuition revenue.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="calculator-body">
        {/* Sliders Area */}
        <div className="lg:col-span-5 space-y-6 bg-slate-50/50 p-5 rounded-2xl border border-slate-100" id="sliders-panel">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Simulate Variables</h4>
          
          {/* Annual Page Traffic */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-medium text-gray-700 flex items-center">
                Annual Page Traffic (Visitors)
                <span className="group relative ml-1 cursor-pointer">
                  <HelpCircle className="h-3.5 w-3.5 text-gray-400" />
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] p-2 rounded shadow-lg hidden group-hover:block w-48 z-10">
                    Unique landing page visitors annually to the Master in Management page.
                  </span>
                </span>
              </span>
              <span className="font-mono font-semibold text-indigo-700">{traffic.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="5000"
              max="100000"
              step="1000"
              value={traffic}
              onChange={(e) => setTraffic(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              id="traffic-slider"
            />
          </div>

          {/* Current Page Conversion Rate */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-medium text-gray-700">Current Lead Conversion Rate</span>
              <span className="font-mono font-semibold text-rose-600">{currentConvRate.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="4.0"
              step="0.1"
              value={currentConvRate}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                setCurrentConvRate(val);
                if (val >= proposedConvRate) setProposedConvRate(val + 0.2);
              }}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-500"
              id="current-conv-slider"
            />
          </div>

          {/* Proposed Page Conversion Rate */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-medium text-gray-700">Proposed Lead Conversion Rate</span>
              <span className="font-mono font-semibold text-emerald-600">{proposedConvRate.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min={(currentConvRate + 0.1).toFixed(1)}
              max="10.0"
              step="0.1"
              value={proposedConvRate}
              onChange={(e) => setProposedConvRate(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              id="proposed-conv-slider"
            />
          </div>

          {/* Tuition Fee */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-medium text-gray-600">Tuition Fee (€)</label>
              <div className="relative">
                <Euro className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-400" />
                <input
                  type="number"
                  value={tuitionFee}
                  onChange={(e) => setTuitionFee(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full bg-white text-xs pl-8 pr-2.5 py-2 rounded-lg border border-slate-200 text-gray-900 focus:outline-none focus:border-indigo-600"
                  id="tuition-fee-input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-medium text-gray-600">Cohort Goal (Cap)</label>
              <div className="relative">
                <Users className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-400" />
                <input
                  type="number"
                  value={cohortGoal}
                  onChange={(e) => setCohortGoal(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-full bg-white text-xs pl-8 pr-2.5 py-2 rounded-lg border border-slate-200 text-gray-900 focus:outline-none focus:border-indigo-600"
                  id="cohort-cap-input"
                />
              </div>
            </div>
          </div>

          <div className="bg-slate-200/50 p-3 rounded-lg text-[10px] text-gray-500 leading-relaxed" id="yield-explanation">
            <span className="font-semibold text-gray-700">Model Assumptions:</span> Standard university yield averages are applied: <strong>35%</strong> of leads submit a formal application, and <strong>15%</strong> of applicants formally enroll.
          </div>
        </div>

        {/* Output Metrics Panel */}
        <div className="lg:col-span-7 flex flex-col justify-between" id="calculator-output-panel">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="cohort-growth-visual">
            
            {/* Lead Incremental Card */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col justify-between" id="card-lead-growth">
              <div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Additional Inquiries</div>
              <div className="my-2">
                <span className="text-2xl font-bold text-gray-900 font-display">+{additionalEnquiries}</span>
                <span className="text-xs text-gray-500 ml-1">leads/yr</span>
              </div>
              <div className="text-[10px] text-gray-400 leading-tight">
                {currentEnquiries} (current) vs. {proposedEnquiries} (optimized)
              </div>
            </div>

            {/* Student Cohort Expansion Card */}
            <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 flex flex-col justify-between" id="card-cohort-expansion">
              <div className="text-[11px] font-semibold text-indigo-700 uppercase tracking-wider">Cohort Class Growth</div>
              <div className="my-2">
                <span className="text-2xl font-bold text-indigo-950 font-display">+{additionalEnrolled}</span>
                <span className="text-xs text-indigo-600 ml-1">students</span>
              </div>
              <div className="text-[10px] text-indigo-700 leading-tight">
                {currentEnrolled} (current) → {proposedEnrolled} (optimized)
              </div>
            </div>

            {/* Financial Lift Card */}
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex flex-col justify-between" id="card-financial-lift">
              <div className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wider">Incremental Revenue</div>
              <div className="my-2">
                <span className="text-2xl font-bold text-emerald-950 font-display">+{additionalRevenue.toLocaleString("en-EU", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })}</span>
              </div>
              <div className="text-[10px] text-emerald-700 leading-tight">
                Direct tuition growth based on a €{tuitionFee.toLocaleString()} fee.
              </div>
            </div>

          </div>

          {/* Visual Bar Comparison */}
          <div className="mt-6 space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-100" id="funnel-comparison-bar">
            <div>
              <div className="flex justify-between items-center text-xs text-gray-700 font-semibold">
                <span>Class Enrollment Utilization</span>
                <span>Cohort Target: {cohortGoal} students</span>
              </div>
              
              {/* Progress bars */}
              <div className="space-y-3 mt-3">
                {/* Current */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-gray-500">
                    <span>Current CTA Design ({currentEnrolled} Enrolled)</span>
                    <span>{Math.round((currentEnrolled / cohortGoal) * 100)}% Capacity</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-gray-400 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${Math.min(100, (currentEnrolled / cohortGoal) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Proposed */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-gray-600 font-medium">
                    <span className="text-emerald-700">Hierarchical CTA Design ({proposedEnrolled} Enrolled)</span>
                    <span className="text-emerald-700">{Math.round((proposedEnrolled / cohortGoal) * 100)}% Capacity</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${Math.min(100, (proposedEnrolled / cohortGoal) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {isCapped && (
              <div className="flex items-start bg-amber-50 text-amber-800 p-3 rounded-xl border border-amber-100 text-xs mt-3 leading-relaxed" id="capacity-warning">
                <AlertCircle className="h-4 w-4 text-amber-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Cohort Cap Reached:</strong> Optimized conversion generates {proposedEnrolled} students, exceeding your cohort goal of {cohortGoal}. This is an elite problem! It gives AMS the authority to raise entry standards, select higher-quality profiles, or expand to a second cohort track.
                </span>
              </div>
            )}
          </div>

          {/* Quick Business Pitch */}
          <div className="mt-6 bg-gradient-to-r from-indigo-900 to-indigo-950 text-white p-4 rounded-xl flex items-center justify-between" id="optimizer-pitch">
            <div className="space-y-1 pr-4">
              <span className="text-xs text-indigo-300 font-bold uppercase tracking-wider flex items-center">
                <Sparkles className="h-3.5 w-3.5 mr-1 text-amber-400" />
                The Power of Clarity
              </span>
              <p className="text-[11px] text-indigo-100 leading-relaxed">
                By simply styling <strong>one Primary focal point</strong> (Apply) and <strong>one low-friction capture point</strong> (Brochure), you increase lead flow. At €{tuitionFee.toLocaleString()}/student, capturing even <strong>2 more enrolled students</strong> pays for a complete website overhaul 10 times over.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
