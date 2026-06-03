/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CalculatorState, CalculationResult, FitPreset } from '../types';

export const heavySizeSteps = [3, 6, 10, 18, 30, 50, 80, 120, 180, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150];

export const itMultipliers: Record<number, number> = {
  1: 1.5, 2: 2.2, 3: 3.5, 4: 5, 5: 7, 6: 10, 7: 16, 8: 25, 9: 40, 10: 64, 11: 100, 12: 160, 13: 250, 14: 400, 15: 640, 16: 1000
};

export const MathHoleLetters = [
  "A","B","C","CD","D","E","EF","F","FG","G","H","JS","K","M","N","P","R","S","T","U","V","X","Y","Z","ZA","ZB","ZC"
];

export const MathShaftLetters = [
  "a","b","c","cd","d","e","ef","f","fg","g","h","js","k","m","n","p","r","s","t","u","v","x","y","z","za","zb","zc"
];

export const MathItGrades = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];

export const deviationFactors: Record<string, number> = {
  'A': 280, 'B': 140, 'C': 95, 'CD': 60, 'D': 40, 'E': 20, 'EF': 12, 'F': 8, 'FG': 5, 'G': 2, 'H': 0, 'JS': 0,
  'K': -1.5, 'M': -4.5, 'N': -8, 'P': -14, 'R': -19, 'S': -26, 'T': -33, 'U': -42, 'V': -52, 'X': -66, 'Y': -82, 'Z': -105, 'ZA': -135, 'ZB': -170, 'ZC': -220,
  
  'a': -280, 'b': -140, 'c': -95, 'cd': -60, 'd': -40, 'e': -20, 'ef': -12, 'f': -8, 'fg': -5, 'g': -2, 'h': 0, 'js': 0,
  'k': 1.5, 'm': 4.5, 'n': 8, 'p': 14, 'r': 19, 's': 26, 't': 33, 'u': 42, 'v': 52, 'x': 66, 'y': 82, 'z': 105, 'za': 135, 'zb': 170, 'zc': 220
};

export const fitPresets: FitPreset[] = [
  {
    name: "H7/g6",
    category: "Clearance Fit",
    holeLetter: "H",
    holeGrade: 7,
    shaftLetter: "g",
    shaftGrade: 6,
    description: "Precision Sliding Fit",
    application: "Locating parts that must move/rotate relative to each other with minimal play, e.g. grinding spindle sleeves, sliding gears."
  },
  {
    name: "H8/f7",
    category: "Clearance Fit",
    holeLetter: "H",
    holeGrade: 8,
    shaftLetter: "f",
    shaftGrade: 7,
    description: "Close Running Fit",
    application: "Standard mechanical shafts/journals running with lubrication under normal load, e.g. gearboxes, centrifugal pumps, heavy bearings."
  },
  {
    name: "H11/c11",
    category: "Clearance Fit",
    holeLetter: "H",
    holeGrade: 11,
    shaftLetter: "c",
    shaftGrade: 11,
    description: "Loose Running Fit",
    application: "Heavy duty construction or agricultural machines with large clearances, open to dust, dirt, thermal expansions."
  },
  {
    name: "H7/h6",
    category: "Clearance Fit",
    holeLetter: "H",
    holeGrade: 7,
    shaftLetter: "h",
    shaftGrade: 6,
    description: "Locating Clearance Fit",
    application: "Parts assembled and disassembled with ease. Great locator with tight clearances, e.g. guide pins, pulleys, tailstocks."
  },
  {
    name: "H7/js6",
    category: "Transition Fit",
    holeLetter: "H",
    holeGrade: 7,
    shaftLetter: "js",
    shaftGrade: 6,
    description: "Slight Transition / Close Fit",
    application: "Very accurate centering, assembly/disassembly requires a rubber mallet or light hand tap, e.g. precision gears on shafts."
  },
  {
    name: "H7/k6",
    category: "Transition Fit",
    holeLetter: "H",
    holeGrade: 7,
    shaftLetter: "k",
    shaftGrade: 6,
    description: "True Transition / Push Fit",
    application: "Intermediate fit, generally clearance is zero or tiny interference. Disassembly possible without damage. Used for ball bearings on shafts."
  },
  {
    name: "H8/n7",
    category: "Transition Fit",
    holeLetter: "H",
    holeGrade: 8,
    shaftLetter: "n",
    shaftGrade: 7,
    description: "High Transition / Force Fit",
    application: "Heavy-duty transition fit. Frequently results in interference. Requires mechanical arbor press, e.g. tight drive gear hubs."
  },
  {
    name: "H7/p6",
    category: "Interference Fit",
    holeLetter: "H",
    holeGrade: 7,
    shaftLetter: "p",
    shaftGrade: 6,
    description: "Standard Press Fit",
    application: "Permanent assembly, parts are fitted rigid. Requires hydraulic push, e.g. steel bushings inside iron housing, pump impellers."
  },
  {
    name: "H7/s6",
    category: "Interference Fit",
    holeLetter: "H",
    holeGrade: 7,
    shaftLetter: "s",
    shaftGrade: 6,
    description: "Heavy Press / Shrink Fit",
    application: "Extreme rigid connection. High torque transmission. Assembled by heating the hole or freezing the shaft, e.g. heavy electric motor rotors."
  },
  {
    name: "H8/u7",
    category: "Interference Fit",
    holeLetter: "H",
    holeGrade: 8,
    shaftLetter: "u",
    shaftGrade: 7,
    description: "Severe Interlocking Force Fit",
    application: "Highly stressed structural fits, railway carriage wheels, heavy marine crankshaft sections."
  }
];

export function calculateHeavyGeometricMean(size: number): number {
  if (size <= heavySizeSteps[0]) return Math.sqrt(1 * heavySizeSteps[0]);
  for (let i = 0; i < heavySizeSteps.length; i++) {
    if (size <= heavySizeSteps[i]) {
      const prev = heavySizeSteps[i - 1] || 1;
      return Math.sqrt(prev * heavySizeSteps[i]);
    }
  }
  return Math.sqrt(2500 * 3150); // Fallback upper extreme bounding
}

export function executeCalculations(state: CalculatorState): CalculationResult {
  const {
    controlMode,
    nominalSize,
    holeLetter,
    holeGrade,
    shaftLetter,
    shaftGrade,
    manualHoleEI,
    manualHoleES,
    manualShaftEs,
    manualShaftEi
  } = state;

  let hEI = 0; // Class Lower deviation in microns
  let hES = 0; // Class Upper deviation in microns
  let sEs = 0; // shaft Upper deviation in microns
  let sEi = 0; // shaft Lower deviation in microns

  let holeClass = "Manual";
  let shaftClass = "Manual";

  if (controlMode === 'iso') {
    holeClass = `${holeLetter}${holeGrade}`;
    shaftClass = `${shaftLetter}${shaftGrade}`;

    // Get geometric mean of size step
    const D = calculateHeavyGeometricMean(nominalSize);

    // Calculate tolerance unit (i) in microns
    // For sizes <= 500: i = 0.45 * cbrt(D) + 0.001 * D
    // For sizes > 500: I = 0.004 * D + 2.1 (from ISO 286 parts for large scale heavy machinery)
    let toleranceUnit = 0;
    if (nominalSize <= 500) {
      toleranceUnit = 0.45 * Math.cbrt(D) + 0.001 * D;
    } else {
      toleranceUnit = 0.004 * D + 2.1;
    }

    const multiplierH = itMultipliers[holeGrade] || 16;
    const multiplierS = itMultipliers[shaftGrade] || 16;

    const holeIT = toleranceUnit * multiplierH;
    const shaftIT = toleranceUnit * multiplierS;

    // ISO basic deviation logic
    const coeffH = deviationFactors[holeLetter] !== undefined ? deviationFactors[holeLetter] : 0;
    if (holeLetter === 'JS') {
      hES = holeIT / 2;
      hEI = -holeIT / 2;
    } else if (coeffH >= 0) {
      // Upper deviation is positive or zero
      // basic deviation represents Lower Deviation (EI)
      hEI = coeffH * Math.pow(D, 0.16);
      if (holeLetter === 'H') {
        hEI = 0;
      }
      hES = hEI + holeIT;
    } else {
      // Upper deviation is negative
      // coeffH < 0, basic deviation represents Upper Deviation (ES)
      hES = coeffH * Math.pow(D, 0.16);
      hEI = hES - holeIT;
    }

    const coeffS = deviationFactors[shaftLetter] !== undefined ? deviationFactors[shaftLetter] : 0;
    if (shaftLetter === 'js') {
      sEs = shaftIT / 2;
      sEi = -shaftIT / 2;
    } else if (coeffS <= 0) {
      // basic deviation represents Upper Deviation (es)
      sEs = coeffS * Math.pow(D, 0.16);
      if (shaftLetter === 'h') {
        sEs = 0;
      }
      sEi = sEs - shaftIT;
    } else {
      // coeffS > 0, basic deviation represents Lower Deviation (ei)
      sEi = coeffS * Math.pow(D, 0.16);
      sEs = sEi + shaftIT;
    }
  } else {
    // Manual overridden dev values
    hEI = manualHoleEI;
    hES = manualHoleES;
    sEs = manualShaftEs;
    sEi = manualShaftEi;
  }

  // Convert micron values to final physical millimeter sizes
  const holeMax = nominalSize + (hES / 1000);
  const holeMin = nominalSize + (hEI / 1000);
  const holeSpan = (hES - hEI) / 1000;

  const shaftMax = nominalSize + (sEs / 1000);
  const shaftMin = nominalSize + (sEi / 1000);
  const shaftSpan = (sEs - sEi) / 1000;

  // Clearance and Interference calculations (in mm)
  // Max Clearance = Max Hole diameter - Min Shaft diameter
  // Min Clearance = Min Hole diameter - Max Shaft diameter
  const maxClearance = holeMax - shaftMin;
  const minClearance = holeMin - shaftMax;

  let fitType: 'CLEARANCE' | 'INTERFERENCE' | 'TRANSITION' = 'TRANSITION';

  if (minClearance >= 0) {
    fitType = 'CLEARANCE';
  } else if (maxClearance <= 0) {
    fitType = 'INTERFERENCE';
  } else {
    fitType = 'TRANSITION';
  }

  // Advanced Scaler calculations for visual rendering of the plot peaks
  // Find maximum absolute deviation coordinate to scale both accurately within range
  const absoluteMax = Math.max(
    Math.abs(hES), Math.abs(hEI),
    Math.abs(sEs), Math.abs(sEi),
    10 // Safeguard minimum scale boundary
  );

  // We want to scale so the maximum peak roughly occupies 90px of height
  const pxScale = 90 / absoluteMax;

  // Let's ensure calculatedHeights have at least 15px so they remain highly visible
  const holeHeight = Math.max(16, (hES - hEI) * pxScale);
  const holeBottomOffset = hEI * pxScale;

  const shaftHeight = Math.max(16, (sEs - sEi) * pxScale);
  const shaftTopOffset = sEs * pxScale;

  return {
    nominalSize,
    holeClass,
    shaftClass,
    holeEI: hEI,
    holeES: hES,
    holeMax,
    holeMin,
    holeSpan,
    shaftEi: sEi,
    shaftEs: sEs,
    shaftMax,
    shaftMin,
    shaftSpan,
    maxClearance,
    minClearance,
    fitType,
    holeHeight,
    holeBottomOffset,
    shaftHeight,
    shaftTopOffset
  };
}
