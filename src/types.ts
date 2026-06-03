/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ControlMode = 'iso' | 'manual';

export interface CalculatorState {
  controlMode: ControlMode;
  nominalSize: number; // in mm
  holeLetter: string;
  holeGrade: number;
  shaftLetter: string;
  shaftGrade: number;
  manualHoleEI: number; // in µm
  manualHoleES: number; // in µm
  manualShaftEs: number; // in µm
  manualShaftEi: number; // in µm
}

export interface CalculationResult {
  nominalSize: number;
  holeClass: string;
  shaftClass: string;
  
  // Hole Limits
  holeEI: number; // µm
  holeES: number; // µm
  holeMax: number; // mm
  holeMin: number; // mm
  holeSpan: number; // mm (tolerance zone)
  
  // Shaft Limits
  shaftEi: number; // µm
  shaftEs: number; // µm
  shaftMax: number; // mm
  shaftMin: number; // mm
  shaftSpan: number; // mm (tolerance zone)
  
  // Fit metrics
  maxClearance: number; // mm
  minClearance: number; // mm
  fitType: 'CLEARANCE' | 'INTERFERENCE' | 'TRANSITION';
  
  // Plot positions
  holeHeight: number; // pixels / units for visual rendering
  holeBottomOffset: number; // relative to zero line
  shaftHeight: number; // pixels / units for visual rendering
  shaftTopOffset: number; // relative to zero line
}

export interface FitPreset {
  name: string;
  category: 'Clearance Fit' | 'Transition Fit' | 'Interference Fit';
  holeLetter: string;
  holeGrade: number;
  shaftLetter: string;
  shaftGrade: number;
  description: string;
  application: string;
}
