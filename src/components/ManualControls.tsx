/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface ManualControlsProps {
  manualHoleEI: number;
  manualHoleES: number;
  manualShaftEs: number;
  manualShaftEi: number;
  onUpdate: (fields: Partial<{
    manualHoleEI: number;
    manualHoleES: number;
    manualShaftEs: number;
    manualShaftEi: number;
  }>) => void;
}

export const ManualControls: React.FC<ManualControlsProps> = ({
  manualHoleEI,
  manualHoleES,
  manualShaftEs,
  manualShaftEi,
  onUpdate,
}) => {
  return (
    <div className="space-y-4">
      {/* Hole Upper & Lower Bounds */}
      <div className="bg-[#0A0B0D]/60 p-3 rounded border border-orange-500/15 space-y-3">
        <div className="flex justify-between items-center border-b border-[#2A2D33] pb-1.5">
          <span className="text-xs font-bold text-orange-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 inline-block animate-pulse"></span>
            Manual Hole (µm)
          </span>
          <span className="text-[9px] uppercase font-mono tracking-wider text-orange-300 px-1.5 py-0.5 rounded bg-orange-500/15 border border-orange-500/20">
            Manual Override
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2" id="hole-manual-inputs">
          <div>
            <label htmlFor="input-hole-ei" className="block text-[9px] text-slate-450 mb-1 font-mono uppercase">
              Lower Limit EI
            </label>
            <input
              id="input-hole-ei"
              type="number"
              value={manualHoleEI}
              onChange={(e) => onUpdate({ manualHoleEI: parseFloat(e.target.value) || 0 })}
              className="w-full bg-[#16181D] border border-orange-500/35 rounded p-1.5 text-white font-mono text-xs focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="0"
            />
          </div>
          <div>
            <label htmlFor="input-hole-es" className="block text-[9px] text-slate-450 mb-1 font-mono uppercase">
              Upper Limit ES
            </label>
            <input
              id="input-hole-es"
              type="number"
              value={manualHoleES}
              onChange={(e) => onUpdate({ manualHoleES: parseFloat(e.target.value) || 0 })}
              className="w-full bg-[#16181D] border border-orange-500/35 rounded p-1.5 text-white font-mono text-xs focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="46"
            />
          </div>
        </div>
        <p className="text-[9px] text-slate-500 italic">
          EI = Minimum deviation (µm). ES = Maximum deviation (µm).
        </p>
      </div>

      {/* Shaft Upper & Lower Bounds */}
      <div className="bg-[#0A0B0D]/60 p-3 rounded border border-teal-500/15 space-y-3">
        <div className="flex justify-between items-center border-b border-[#2A2D33] pb-1.5">
          <span className="text-xs font-bold text-teal-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded bg-teal-500 inline-block animate-pulse"></span>
            Manual Shaft (µm)
          </span>
          <span className="text-[9px] uppercase font-mono tracking-wider text-teal-300 px-1.5 py-0.5 rounded bg-teal-500/15 border border-teal-500/20">
            Manual Override
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2" id="shaft-manual-inputs">
          <div>
            <label htmlFor="input-shaft-es" className="block text-[9px] text-slate-450 mb-1 font-mono uppercase">
              Upper Limit es
            </label>
            <input
              id="input-shaft-es"
              type="number"
              value={manualShaftEs}
              onChange={(e) => onUpdate({ manualShaftEs: parseFloat(e.target.value) || 0 })}
              className="w-full bg-[#16181D] border border-teal-500/35 rounded p-1.5 text-white font-mono text-xs focus:outline-none focus:border-teal-500 transition-colors"
              placeholder="-15"
            />
          </div>
          <div>
            <label htmlFor="input-shaft-ei" className="block text-[9px] text-slate-450 mb-1 font-mono uppercase">
              Lower Limit ei
            </label>
            <input
              id="input-shaft-ei"
              type="number"
              value={manualShaftEi}
              onChange={(e) => onUpdate({ manualShaftEi: parseFloat(e.target.value) || 0 })}
              className="w-full bg-[#16181D] border border-teal-500/35 rounded p-1.5 text-white font-mono text-xs focus:outline-none focus:border-teal-500 transition-colors"
              placeholder="-44"
            />
          </div>
        </div>
        <p className="text-[9px] text-slate-500 italic">
          es = Maximum deviation (µm). ei = Minimum deviation (µm).
        </p>
      </div>
    </div>
  );
};
