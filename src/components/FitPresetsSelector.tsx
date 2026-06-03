/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { fitPresets } from '../utils/toleranceEngine';
import { FitPreset } from '../types';
import { BookOpen, HelpCircle } from 'lucide-react';

interface FitPresetsSelectorProps {
  currentHoleClass: string;
  currentShaftClass: string;
  controlMode: 'iso' | 'manual';
  onSelectPreset: (preset: FitPreset) => void;
}

export const FitPresetsSelector: React.FC<FitPresetsSelectorProps> = ({
  currentHoleClass,
  currentShaftClass,
  controlMode,
  onSelectPreset,
}) => {
  return (
    <div className="bg-[#0F1115] p-4 rounded border border-[#2A2D33] shadow-sm space-y-4" id="fit-presets-selector-section">
      <div className="flex items-center gap-2 border-b border-[#2A2D33] pb-3">
        <BookOpen className="w-4 h-4 text-blue-500" />
        <div>
          <h3 className="text-sm font-bold text-slate-100 font-sans uppercase tracking-tight">
            ISO 286 Fit Handbook Presets
          </h3>
          <p className="text-[10px] text-slate-500">
            Standard handbook pairings for engineering heavy rotors, bearings, journal joints and press hubs.
          </p>
        </div>
      </div>

      {controlMode === 'manual' ? (
        <div className="bg-black/35 p-6 rounded text-center border border-dashed border-[#2A2D33] text-xs text-slate-500">
          <HelpCircle className="w-5 h-5 mx-auto mb-1.5 opacity-40 animate-pulse" />
          Presets are inactive in manual override mode. Toggle to <strong>ISO Standard Auto</strong> mode to auto-assign preset constants.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5" id="presets-grid">
          {fitPresets.map((preset) => {
            const isSelected = 
              preset.holeLetter.toUpperCase() + preset.holeGrade === currentHoleClass.toUpperCase() &&
              preset.shaftLetter.toLowerCase() + preset.shaftGrade === currentShaftClass.toLowerCase();

            // Determine badge theme colors for categories
            let catBadge = "bg-green-500/10 text-green-400 border-green-500/20";
            if (preset.category === 'Transition Fit') {
              catBadge = "bg-amber-500/10 text-amber-400 border-amber-500/20";
            } else if (preset.category === 'Interference Fit') {
              catBadge = "bg-red-500/10 text-red-400 border-red-500/20";
            }

            return (
              <button
                key={preset.name}
                id={`btn-preset-${preset.name.replace('/', '-')}`}
                onClick={() => onSelectPreset(preset)}
                className={`text-left p-3 rounded border transition-all flex flex-col justify-between cursor-pointer group hover:scale-[1.005] ${
                  isSelected
                    ? "bg-blue-600/10 border-blue-500 text-slate-100 ring-1 ring-blue-550/25"
                    : "bg-[#0A0B0D]/50 hover:bg-[#0A0B0D]/80 border-[#2A2D33] hover:border-[#3A3F47] text-slate-300"
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="font-mono font-bold text-xs text-slate-100 bg-[#16181D] border border-[#2A2D33] px-1.5 py-0.5 rounded group-hover:bg-[#1E2129] transition-colors">
                      {preset.name}
                    </span>
                    <span className={`text-[8px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded border ${catBadge}`}>
                      {preset.category.split(' ')[0]}
                    </span>
                  </div>
                  <h4 className="font-bold text-[11px] text-slate-200 line-clamp-1 mb-1 group-hover:text-blue-400 transition-colors">
                    {preset.description}
                  </h4>
                  <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed group-hover:text-slate-450 transition-colors">
                    {preset.application}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
