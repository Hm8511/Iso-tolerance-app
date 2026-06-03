/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MathHoleLetters, MathShaftLetters, MathItGrades } from '../utils/toleranceEngine';

interface IsoControlsProps {
  holeLetter: string;
  holeGrade: number;
  shaftLetter: string;
  shaftGrade: number;
  onUpdate: (fields: Partial<{
    holeLetter: string;
    holeGrade: number;
    shaftLetter: string;
    shaftGrade: number;
  }>) => void;
}

export const IsoControls: React.FC<IsoControlsProps> = ({
  holeLetter,
  holeGrade,
  shaftLetter,
  shaftGrade,
  onUpdate,
}) => {
  return (
    <div className="space-y-4">
      {/* Hole Controls */}
      <div className="bg-[#0A0B0D]/60 p-3 rounded border border-orange-500/15 space-y-3">
        <div className="flex justify-between items-center border-b border-[#2A2D33] pb-1.5">
          <span className="text-xs font-bold text-orange-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full border border-orange-500 bg-orange-500/10 inline-block"></span>
            Hole ISO Class
          </span>
          <span className="text-[9px] uppercase font-mono tracking-wider text-slate-500 px-1.5 py-0.5 rounded bg-[#16181D] border border-[#2A2D33]">
            Hole Info
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-2" id="hole-iso-inputs">
          <div>
            <label htmlFor="hole-letter-select" className="block text-[9px] text-slate-400 uppercase font-mono tracking-wider mb-1">
              Letter Class (EI Coefficient)
            </label>
            <select
              id="hole-letter-select"
              value={holeLetter}
              onChange={(e) => onUpdate({ holeLetter: e.target.value })}
              className="w-full bg-[#16181D] border border-[#3A3F47] hover:border-orange-500/50 rounded p-1.5 text-white font-mono text-xs focus:outline-none focus:border-orange-500 transition-colors"
            >
              {MathHoleLetters.map((letter) => (
                <option key={letter} value={letter}>
                  {letter} {letter === 'H' ? '(Standard/Base)' : ''}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="hole-grade-select" className="block text-[9px] text-slate-400 uppercase font-mono tracking-wider mb-1">
              IT Tolerance Grade
            </label>
            <select
              id="hole-grade-select"
              value={holeGrade}
              onChange={(e) => onUpdate({ holeGrade: parseInt(e.target.value) })}
              className="w-full bg-[#16181D] border border-[#3A3F47] hover:border-orange-500/50 rounded p-1.5 text-white font-mono text-xs focus:outline-none focus:border-orange-500 transition-colors"
            >
              {MathItGrades.map((grade) => (
                <option key={grade} value={grade}>
                  IT {grade}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Shaft Controls */}
      <div className="bg-[#0A0B0D]/60 p-3 rounded border border-teal-500/15 space-y-3">
        <div className="flex justify-between items-center border-b border-[#2A2D33] pb-1.5">
          <span className="text-xs font-bold text-teal-400 flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-teal-500 border border-teal-400 inline-block rounded-xs"></span>
            Shaft ISO Class
          </span>
          <span className="text-[9px] uppercase font-mono tracking-wider text-slate-500 px-1.5 py-0.5 rounded bg-[#16181D] border border-[#2A2D33]">
            Shaft Info
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-2" id="shaft-iso-inputs">
          <div>
            <label htmlFor="shaft-letter-select" className="block text-[9px] text-slate-400 uppercase font-mono tracking-wider mb-1">
              Letter Class (es Coefficient)
            </label>
            <select
              id="shaft-letter-select"
              value={shaftLetter}
              onChange={(e) => onUpdate({ shaftLetter: e.target.value })}
              className="w-full bg-[#16181D] border border-[#3A3F47] hover:border-teal-500/50 rounded p-1.5 text-white font-mono text-xs focus:outline-none focus:border-teal-500 transition-colors"
            >
              {MathShaftLetters.map((letter) => (
                <option key={letter} value={letter}>
                  {letter} {letter === 'h' ? '(Standard/Base)' : ''}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="shaft-grade-select" className="block text-[9px] text-slate-400 uppercase font-mono tracking-wider mb-1">
              IT Tolerance Grade
            </label>
            <select
              id="shaft-grade-select"
              value={shaftGrade}
              onChange={(e) => onUpdate({ shaftGrade: parseInt(e.target.value) })}
              className="w-full bg-[#16181D] border border-[#3A3F47] hover:border-teal-500/50 rounded p-1.5 text-white font-mono text-xs focus:outline-none focus:border-teal-500 transition-colors"
            >
              {MathItGrades.map((grade) => (
                <option key={grade} value={grade}>
                  IT {grade}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
