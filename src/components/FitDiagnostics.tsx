/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CalculationResult } from '../types';
import { fitPresets } from '../utils/toleranceEngine';
import { Check, AlertTriangle, HelpCircle, Activity } from 'lucide-react';

interface FitDiagnosticsProps {
  result: CalculationResult;
}

export const FitDiagnostics: React.FC<FitDiagnosticsProps> = ({ result }) => {
  const {
    maxClearance,
    minClearance,
    fitType,
    holeClass,
    shaftClass,
  } = result;

  // Let's check if the current setup matches any standard fit presets
  const activePreset = fitPresets.find(p => 
    p.holeLetter.toUpperCase() + p.holeGrade === holeClass.toUpperCase() &&
    p.shaftLetter.toLowerCase() + p.shaftGrade === shaftClass.toLowerCase()
  );

  // Determine fit descriptions and visual styles
  let cardBg = "bg-green-500/5 border-green-500/25 text-green-400";
  let badgeColor = "bg-green-500/10 text-green-400 border-green-500/20";
  let title = "Clearance Fit";
  let explanation = "The shaft is systematically smaller than the hole. Parts can slide, guide, or run freely relative to each other with proper lubrication.";
  let metricsList = [
    { label: "Maximum Clearance", value: maxClearance, class: "text-green-300 font-bold" },
    { label: "Minimum Clearance", value: minClearance, class: "text-green-400 font-bold" },
  ];

  if (fitType === 'INTERFERENCE') {
    cardBg = "bg-red-500/5 border-red-500/25 text-red-400";
    badgeColor = "bg-red-500/10 text-red-400 border-red-500/20";
    title = "Interference Fit";
    explanation = "The shaft is systematically larger than the hole. Assembly forms a solid lock. Requires hydraulic arbor press, thermal expansion (heating hole), or thermal contraction (cooling shaft).";
    // For interference, we show absolute values since it represents physical overlap
    metricsList = [
      { label: "Maximum Interference", value: Math.abs(minClearance), class: "text-red-300 font-bold" },
      { label: "Minimum Interference", value: Math.abs(maxClearance), class: "text-red-400 font-bold" },
    ];
  } else if (fitType === 'TRANSITION') {
    cardBg = "bg-amber-500/5 border-amber-500/25 text-amber-400";
    badgeColor = "bg-amber-500/10 text-amber-400 border-amber-500/20";
    title = "Transition Fit";
    explanation = "The tolerance zones overlap. Depending on physical production variations, the actual assembly components can form either a tight clearance fit or a slight interference fit.";
    metricsList = [
      { label: "Maximum Clearance", value: maxClearance, class: "text-green-300 font-semibold" },
      // minClearance is negative, representing the maximum interference
      { label: "Maximum Interference", value: Math.abs(minClearance), class: "text-red-300 font-semibold" },
    ];
  }

  return (
    <div className={`border rounded p-4 shadow-sm transition-all duration-300 ${cardBg}`} id="fit-diagnostics-container">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2A2D33]/40 pb-3 mb-3">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded ${badgeColor}`}>
            {fitType === 'CLEARANCE' && <Check className="w-4 h-4" />}
            {fitType === 'TRANSITION' && <HelpCircle className="w-4 h-4" />}
            {fitType === 'INTERFERENCE' && <AlertTriangle className="w-4 h-4" />}
          </div>
          <div>
            <div className="text-[9px] font-mono tracking-widest uppercase opacity-60">
              FIT DIAGNOSTICS RESULT
            </div>
            <h2 className="text-md font-bold tracking-tight uppercase mt-0.5 text-white">
              {title}
            </h2>
          </div>
        </div>

        <div className="flex flex-col bg-black/45 p-2 rounded border border-[#2A2D33]/60 min-w-[220px] font-mono text-xs space-y-1 shadow-inner">
          {metricsList.map((metric, idx) => (
            <div key={idx} className="flex justify-between items-center">
              <span className="text-slate-400 text-[11px]">{metric.label}:</span>
              <span className={`${metric.class} text-[11px]`}>
                {metric.value.toFixed(4)} mm
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start mt-3">
        {/* Fit Explanation Description */}
        <div className="lg:col-span-7 space-y-1.5">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1">
            <Activity className="w-3 h-3 text-slate-400" />
            Engineering Behavior Overview:
          </h4>
          <p className="text-[11px] text-slate-350 leading-relaxed">
            {explanation}
          </p>
        </div>

        {/* Preset Matching Box when active */}
        <div className="lg:col-span-5 bg-black/35 p-3 rounded border border-[#2A2D33]/85 space-y-1.5 text-xs">
          {activePreset ? (
            <>
              <div className="flex items-center justify-between">
                <span className="text-[9px] uppercase font-bold text-slate-500">
                  Preset Match
                </span>
                <span className="text-[9px] font-bold text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded-sm border border-amber-500/20 font-mono">
                  {activePreset.name}
                </span>
              </div>
              <div>
                <p className="font-bold text-slate-200 text-[11px]">
                  {activePreset.description}
                </p>
                <p className="text-[10px] text-slate-400 leading-normal mt-0.5 italic">
                  &ldquo;{activePreset.application}&rdquo;
                </p>
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col justify-center text-center py-2 text-slate-500">
              <span className="text-[9px] uppercase tracking-wider font-mono">
                Custom Config
              </span>
              <p className="text-[10px] leading-normal px-2 mt-0.5 italic">
                No matching handbook preset details. Custom limit offset rules are engaged.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
