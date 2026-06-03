/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CalculationResult } from '../types';
import { ArrowUpRight, ArrowDownRight, Scale } from 'lucide-react';

interface ToleranceStatsProps {
  result: CalculationResult;
}

export const ToleranceStats: React.FC<ToleranceStatsProps> = ({ result }) => {
  const {
    holeClass,
    shaftClass,
    holeEI,
    holeES,
    holeMax,
    holeMin,
    holeSpan,
    shaftEi,
    shaftEs,
    shaftMax,
    shaftMin,
    shaftSpan,
  } = result;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="tolerance-stats-container">
      {/* Hole Card */}
      <div className="bg-[#0F1115] p-4 rounded border border-[#2A2D33] shadow-sm relative overflow-hidden" id="hole-stats-card">
        <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
        
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-[10px] font-bold uppercase text-orange-400 tracking-wider">
              Hole Diameter Limits (EI / ES)
            </h3>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-xl font-black text-slate-100 font-mono">
                {holeClass}
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                ({holeES >= 0 ? `+${Math.round(holeES)}` : Math.round(holeES)} / {holeEI >= 0 ? `+${Math.round(holeEI)}` : Math.round(holeEI)} µm)
              </span>
            </div>
          </div>
          <div className="bg-orange-500/10 text-orange-400 px-1.5 py-0.5 rounded border border-orange-500/20">
            <span className="text-[9px] font-bold uppercase tracking-widest font-mono">HOLE</span>
          </div>
        </div>

        <div className="space-y-2 font-mono text-xs">
          <div className="flex justify-between items-center py-1.5 border-b border-[#2A2D33]/60 hover:bg-black/30 px-1 rounded-sm transition-colors">
            <span className="text-slate-400 tracking-tight flex items-center gap-1.5">
              <ArrowUpRight className="w-3 h-3 text-orange-450" />
              Max Diameter (D_max):
            </span>
            <span className="font-bold text-white">
              {holeMax.toFixed(4)} mm
            </span>
          </div>

          <div className="flex justify-between items-center py-1.5 border-b border-[#2A2D33]/60 hover:bg-black/30 px-1 rounded-sm transition-colors">
            <span className="text-slate-400 tracking-tight flex items-center gap-1.5">
              <ArrowDownRight className="w-3 h-3 text-orange-500" />
              Min Diameter (D_min):
            </span>
            <span className="font-bold text-white">
              {holeMin.toFixed(4)} mm
            </span>
          </div>

          <div className="flex justify-between items-center py-1.5 hover:bg-black/30 px-1 rounded-sm transition-colors">
            <span className="text-slate-400 tracking-tight flex items-center gap-1.5">
              <Scale className="w-3 h-3 text-orange-300" />
              Tolerance Zone (IT):
            </span>
            <div className="text-right">
              <span className="font-bold text-orange-350">
                {holeSpan.toFixed(4)} mm
              </span>
              <span className="text-[9px] text-slate-500 font-mono ml-1.5 bg-[#16181D] px-1 py-0.5 rounded border border-[#2A2D33]">
                {Math.round(holeES - holeEI)} µm
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Shaft Card */}
      <div className="bg-[#0F1115] p-4 rounded border border-[#2A2D33] shadow-sm relative overflow-hidden" id="shaft-stats-card">
        <div className="absolute top-0 left-0 w-1 h-full bg-teal-500"></div>
        
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-[10px] font-bold uppercase text-teal-400 tracking-wider">
              Shaft Diameter Limits (ei / es)
            </h3>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-xl font-black text-slate-100 font-mono">
                {shaftClass}
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                ({shaftEs >= 0 ? `+${Math.round(shaftEs)}` : Math.round(shaftEs)} / {shaftEi >= 0 ? `+${Math.round(shaftEi)}` : Math.round(shaftEi)} µm)
              </span>
            </div>
          </div>
          <div className="bg-teal-500/10 text-teal-400 px-1.5 py-0.5 rounded border border-teal-500/20">
            <span className="text-[9px] font-bold uppercase tracking-widest font-mono">SHAFT</span>
          </div>
        </div>

        <div className="space-y-2 font-mono text-xs">
          <div className="flex justify-between items-center py-1.5 border-b border-[#2A2D33]/60 hover:bg-black/30 px-1 rounded-sm transition-colors">
            <span className="text-slate-400 tracking-tight flex items-center gap-1.5">
              <ArrowUpRight className="w-3 h-3 text-teal-350" />
              Max Diameter (d_max):
            </span>
            <span className="font-bold text-white">
              {shaftMax.toFixed(4)} mm
            </span>
          </div>

          <div className="flex justify-between items-center py-1.5 border-b border-[#2A2D33]/60 hover:bg-black/30 px-1 rounded-sm transition-colors">
            <span className="text-slate-400 tracking-tight flex items-center gap-1.5">
              <ArrowDownRight className="w-3 h-3 text-teal-500" />
              Min Diameter (d_min):
            </span>
            <span className="font-bold text-white">
              {shaftMin.toFixed(4)} mm
            </span>
          </div>

          <div className="flex justify-between items-center py-1.5 hover:bg-black/30 px-1 rounded-sm transition-colors">
            <span className="text-slate-400 tracking-tight flex items-center gap-1.5">
              <Scale className="w-3 h-3 text-teal-400" />
              Tolerance Zone (IT):
            </span>
            <div className="text-right">
              <span className="font-bold text-teal-350">
                {shaftSpan.toFixed(4)} mm
              </span>
              <span className="text-[9px] text-slate-500 font-mono ml-1.5 bg-[#16181D] px-1 py-0.5 rounded border border-[#2A2D33]">
                {Math.round(shaftEs - shaftEi)} µm
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
