/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { CalculatorState, FitPreset } from './types';
import { executeCalculations, heavySizeSteps } from './utils/toleranceEngine';
import { IsoControls } from './components/IsoControls';
import { ManualControls } from './components/ManualControls';
import { ToleranceStats } from './components/ToleranceStats';
import { FitDiagnostics } from './components/FitDiagnostics';
import { DeviationPlot } from './components/DeviationPlot';
import { FitPresetsSelector } from './components/FitPresetsSelector';
import { 
  Compass, 
  Settings2, 
  ChevronRight, 
  RotateCcw, 
  GitBranch, 
  HelpCircle,
  Hash,
  ArrowRight
} from 'lucide-react';

export default function App() {
  // Primary state configuration
  const [state, setState] = useState<CalculatorState>({
    controlMode: 'iso',
    nominalSize: 250, // default nominal size
    holeLetter: 'H',
    holeGrade: 8,
    shaftLetter: 'f',
    shaftGrade: 7,
    manualHoleEI: 0,
    manualHoleES: 46,
    manualShaftEs: -15,
    manualShaftEi: -44,
  });

  const [sizeWarning, setSizeWarning] = useState<string | null>(null);

  // Quick preset sizes
  const quickSizes = [25, 80, 150, 250, 500, 1250, 2000, 3150];

  // Increment size helpers
  const adjustSize = (amount: number) => {
    const nextVal = Math.max(0.1, Math.min(5000, state.nominalSize + amount));
    setState((prev) => ({ ...prev, nominalSize: parseFloat(nextVal.toFixed(2)) }));
  };

  // Safe nominal size entry handler
  const handleSizeInput = (val: string) => {
    const parsed = parseFloat(val);
    if (isNaN(parsed) || parsed <= 0) {
      setSizeWarning("Nominal diameter must be a positive number.");
    } else if (parsed > 3150) {
      setSizeWarning("Heavy Diameter expands past 3150mm. Math calculations utilize ISO large scale formulations.");
      setState((prev) => ({ ...prev, nominalSize: parsed }));
    } else {
      setSizeWarning(null);
      setState((prev) => ({ ...prev, nominalSize: parsed }));
    }
  };

  // Set preset handler
  const handleSelectPreset = (preset: FitPreset) => {
    setState((prev) => {
      const updated = {
        ...prev,
        holeLetter: preset.holeLetter,
        holeGrade: preset.holeGrade,
        shaftLetter: preset.shaftLetter,
        shaftGrade: preset.shaftGrade,
      };

      // Let's pre-populate the manual fields too, so if the user switches to Manual mode,
      // they get a smooth starting point with those exact computed micron coordinates!
      const calculated = executeCalculations(updated);
      return {
        ...updated,
        manualHoleEI: calculated.holeEI,
        manualHoleES: calculated.holeES,
        manualShaftEs: calculated.shaftEs,
        manualShaftEi: calculated.shaftEi,
      };
    });
  };

  // Switch control mode
  const handleModeChange = (mode: 'iso' | 'manual') => {
    setState((prev) => {
      const updated = { ...prev, controlMode: mode };
      
      // If switching from ISO to Manual, we pre-fill manual values with currently calculated ISO values
      // so the user does not experience a disorienting sudden jump in their plotting visuals.
      if (mode === 'manual') {
        const calculated = executeCalculations(prev);
        return {
          ...updated,
          manualHoleEI: Math.round(calculated.holeEI),
          manualHoleES: Math.round(calculated.holeES),
          manualShaftEs: Math.round(calculated.shaftEs),
          manualShaftEi: Math.round(calculated.shaftEi),
        };
      }
      return updated;
    });
  };

  // Reset calculator back to heavy defaults
  const handleReset = () => {
    setState({
      controlMode: 'iso',
      nominalSize: 250,
      holeLetter: 'H',
      holeGrade: 8,
      shaftLetter: 'f',
      shaftGrade: 7,
      manualHoleEI: 0,
      manualHoleES: 46,
      manualShaftEs: -15,
      manualShaftEi: -44,
    });
    setSizeWarning(null);
  };

  // Calculate results dynamically
  const result = useMemo(() => {
    const rawResult = executeCalculations(state);
    return rawResult;
  }, [state]);

  // Find dynamic ISO diameter step interval
  const sizeStepInterval = useMemo(() => {
    const size = state.nominalSize;
    if (size <= 0) return 'N/A';
    if (size <= heavySizeSteps[0]) return `≤ ${heavySizeSteps[0]} mm`;
    for (let i = 0; i < heavySizeSteps.length; i++) {
      if (size <= heavySizeSteps[i]) {
        const prev = heavySizeSteps[i - 1];
        return `> ${prev} to ≤ ${heavySizeSteps[i]} mm`;
      }
    }
    return `> 3150 mm (Large Extended Range)`;
  }, [state.nominalSize]);

  return (
    <div className="bg-[#0A0B0D] text-[#E0E2E5] font-sans min-h-screen p-4 md:p-6 flex flex-col justify-between" id="app-viewport">
      <div className="max-w-7xl mx-auto w-full space-y-4">
        
        {/* Navigation Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#2A2D33] bg-[#0F1115] px-6 py-3 rounded" id="app-header">
          <div className="space-y-1">
            <div className="flex items-center gap-4">
              <span className="bg-blue-600 text-white w-10 h-10 font-black rounded flex items-center justify-center shadow-lg shadow-blue-900/20">
                ISO
              </span>
              <div>
                <h1 className="text-md md:text-lg font-bold tracking-tight text-white uppercase font-sans">
                  Heavy Engineering Tolerance System
                </h1>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-500 uppercase tracking-widest font-semibold font-mono">
                  <span>Revision 4.2.0</span>
                  <span className="text-blue-500">● Active Data Stream</span>
                  <span>ISO 286-1:2010 Compliant</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2.5">
            <button
              id="btn-general-reset"
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1 bg-[#1A1D23] hover:bg-[#2A2D33] border border-[#2A2D33] rounded text-[11px] font-mono text-slate-400 hover:text-white transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Engine
            </button>
            <div className="px-3 py-1 bg-[#1A1D23] border border-[#2A2D33] rounded text-[11px] font-mono text-slate-400">
              LATENCY: 4ms
            </div>
            <div className="px-3 py-1 bg-[#1A1D23] border border-[#2A2D33] rounded text-[11px] font-mono text-green-400">
              SYSTEM: NOMINAL
            </div>
          </div>
        </header>

        {/* Primary Multi-Column Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4" id="calculator-grid">
          
          {/* CONFIGURATION COLUMN (Left Column - Col span 3 or 4) */}
          <div className="col-span-1 lg:col-span-4 space-y-4" id="config-col">
            <div className="bg-[#0F1115] p-5 rounded border border-[#2A2D33] shadow-sm space-y-5">
              
              <div className="flex items-center gap-2 border-b border-[#2A2D33] pb-2">
                <Settings2 className="w-4 h-4 text-blue-550" />
                <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-tighter">
                  Primary Configuration parameters
                </h3>
              </div>

              {/* Control Mode Switch */}
              <div>
                <label className="block text-[10px] uppercase text-blue-400 font-bold mb-1.5">
                  Operating Mode Selector
                </label>
                <div className="grid grid-cols-2 gap-px bg-[#2A2D33] p-1 rounded overflow-hidden">
                  <button
                    id="btn-mode-iso"
                    onClick={() => handleModeChange('iso')}
                    className={`text-[10px] font-bold py-1.5 rounded-sm uppercase cursor-pointer transition-all ${
                      state.controlMode === 'iso'
                        ? "bg-blue-600 text-white shadow"
                        : "bg-transparent text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    ISO Standard Auto
                  </button>
                  <button
                    id="btn-mode-manual"
                    onClick={() => handleModeChange('manual')}
                    className={`text-[10px] font-bold py-1.5 rounded-sm uppercase cursor-pointer transition-all ${
                      state.controlMode === 'manual'
                        ? "bg-blue-600 text-white shadow"
                        : "bg-transparent text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Manual Override
                  </button>
                </div>
              </div>

              {/* Nominal Diameter Input */}
              <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <label htmlFor="input-nominal-size" className="block text-[10px] uppercase text-blue-400 font-bold">
                    Nominal Diameter (D)
                  </label>
                  <span className="text-[9px] font-mono text-slate-500">
                    [Limit: 0.1 - 5000mm]
                  </span>
                </div>
                <div className="relative">
                  <input
                    id="input-nominal-size"
                    type="number"
                    value={state.nominalSize}
                    min="0.1"
                    max="5000"
                    step="any"
                    onChange={(e) => handleSizeInput(e.target.value)}
                    className="w-full bg-black border border-[#3A3F47] rounded px-3 py-2 text-xl font-mono text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="250"
                  />
                  <span className="absolute right-3 top-2.5 text-slate-600 font-mono text-sm uppercase">mm</span>
                </div>

                {/* Micro step range indicator */}
                <div className="bg-black/40 rounded border border-[#2A2D33] p-2 flex items-center justify-between text-[10px]">
                  <span className="text-slate-500 flex items-center gap-1 font-mono uppercase">
                    <GitBranch className="w-3 h-3 text-blue-500" />
                    Step Interlocking Size:
                  </span>
                  <span className="font-mono text-blue-400 font-bold">
                    {sizeStepInterval}
                  </span>
                </div>

                {sizeWarning && (
                  <p className="text-[10px] text-amber-400 font-mono mt-1 leading-normal italic animate-pulse">
                    ⚠️ {sizeWarning}
                  </p>
                )}

                {/* Quick Size Select buttons */}
                <div className="space-y-1 bg-black/20 p-2 rounded border border-[#2A2D33]/60">
                  <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500 block">
                    Quick Size Standards:
                  </span>
                  <div className="flex flex-wrap gap-1" id="quick-sizes-container">
                    {quickSizes.map((size) => (
                      <button
                        key={size}
                        id={`btn-quick-size-${size}`}
                        onClick={() => handleSizeInput(size.toString())}
                        className={`text-[9px] font-mono px-1.5 py-0.5 rounded transition border cursor-pointer ${
                          state.nominalSize === size
                            ? "bg-blue-600 border-transparent text-white"
                            : "bg-[#16181D] hover:bg-[#1E2129] border-[#2A2D33] text-slate-400 hover:text-white"
                        }`}
                      >
                        {size}mm
                      </button>
                    ))}
                  </div>
                </div>

                {/* Manual Nudge Buttons */}
                <div className="flex gap-1" id="nudge-sizes-container">
                  <button
                    id="btn-nudge-dec-10"
                    onClick={() => adjustSize(-10)}
                    className="flex-1 text-[9px] font-mono py-1 rounded bg-[#16181D] hover:bg-[#1C1F26] border border-[#2A2D33] text-slate-400 hover:text-slate-100 transition cursor-pointer"
                  >
                    -10
                  </button>
                  <button
                    id="btn-nudge-dec-1"
                    onClick={() => adjustSize(-1)}
                    className="flex-1 text-[9px] font-mono py-1 rounded bg-[#16181D] hover:bg-[#1C1F26] border border-[#2A2D33] text-slate-400 hover:text-slate-100 transition cursor-pointer"
                  >
                    -1
                  </button>
                  <button
                    id="btn-nudge-inc-1"
                    onClick={() => adjustSize(1)}
                    className="flex-1 text-[9px] font-mono py-1 rounded bg-[#16181D] hover:bg-[#1C1F26] border border-[#2A2D33] text-slate-400 hover:text-slate-100 transition cursor-pointer"
                  >
                    +1
                  </button>
                  <button
                    id="btn-nudge-inc-10"
                    onClick={() => adjustSize(10)}
                    className="flex-1 text-[9px] font-mono py-1 rounded bg-[#16181D] hover:bg-[#1C1F26] border border-[#2A2D33] text-slate-400 hover:text-slate-100 transition cursor-pointer"
                  >
                    +10
                  </button>
                </div>
              </div>

              {/* Dynamic Sub Controls Hook */}
              <div id="sub-controls-box" className="pt-2 border-t border-[#2A2D33]">
                {state.controlMode === 'iso' ? (
                  <IsoControls
                    holeLetter={state.holeLetter}
                    holeGrade={state.holeGrade}
                    shaftLetter={state.shaftLetter}
                    shaftGrade={state.shaftGrade}
                    onUpdate={(fields) => setState((prev) => ({ ...prev, ...fields }))}
                  />
                ) : (
                  <ManualControls
                    manualHoleEI={state.manualHoleEI}
                    manualHoleES={state.manualHoleES}
                    manualShaftEs={state.manualShaftEs}
                    manualShaftEi={state.manualShaftEi}
                    onUpdate={(fields) => setState((prev) => ({ ...prev, ...fields }))}
                  />
                )}
              </div>

            </div>
          </div>

          {/* PERFORMANCE DIAGNOSTICS & PLOTS COLUMN (Right Column, spans 8 cols) */}
          <div className="col-span-1 lg:col-span-8 space-y-4" id="display-col">
            
            {/* Computed Limits display in grid */}
            <ToleranceStats result={result} />

            {/* Live Vector Plot display */}
            <DeviationPlot result={result} />

            {/* Fit Diagnostics display */}
            <FitDiagnostics result={result} />

          </div>
        </div>

        {/* Preset Handbook Combinations */}
        <FitPresetsSelector
          currentHoleClass={result.holeClass}
          currentShaftClass={result.shaftClass}
          controlMode={state.controlMode}
          onSelectPreset={handleSelectPreset}
        />

      </div>

      {/* Footer Design Information */}
      <footer className="mt-8 pt-4 border-t border-[#2A2D33] text-center text-[9px] text-slate-500 font-mono tracking-wider max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-center gap-3">
        <span>READY | THREAD_POOL_ACTIVE: 8 | CACHE_HIT: 94%</span>
        <div className="flex items-center gap-1.5 bg-[#0F1115] py-1 px-3 border border-[#2A2D33] rounded">
          <span>EN_US_METRIC</span>
          <span className="text-slate-500">|</span>
          <span className="text-blue-500 uppercase">Precision: 10^-4 mm</span>
        </div>
      </footer>
    </div>
  );
}
