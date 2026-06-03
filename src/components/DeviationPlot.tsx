/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { CalculationResult } from '../types';

interface DeviationPlotProps {
  result: CalculationResult;
}

export const DeviationPlot: React.FC<DeviationPlotProps> = ({ result }) => {
  const {
    holeEI,
    holeES,
    shaftEi,
    shaftEs,
    holeClass,
    shaftClass,
  } = result;

  // Find maximum absolute value to scale appropriately
  const absMax = Math.max(
    Math.abs(holeES),
    Math.abs(holeEI),
    Math.abs(shaftEs),
    Math.abs(shaftEi),
    15 // Ensure some minimum scale so plots don't look overly expanded nearby 0
  );

  // We want to stretch / scale the plot so the max deviation sits at about 110px of offset
  // (leaving 20px padding at the 130px borders inside our 300px total tall height)
  const plotHeight = 300;
  const centerY = plotHeight / 2; // 150 is basic Zero Line
  const pxScale = 110 / absMax;

  // Hole coordinates
  const hTopY = centerY - (holeES * pxScale);
  const hBottomY = centerY - (holeEI * pxScale);
  const hHeight = Math.max(8, hBottomY - hTopY); // Ensure visible height

  // Shaft coordinates
  const sTopY = centerY - (shaftEs * pxScale);
  const sBottomY = centerY - (shaftEi * pxScale);
  const sHeight = Math.max(8, sBottomY - sTopY); // Ensure visible height

  // Generate nice dynamic ruler ticks
  const tickMultiplier = absMax > 400 ? 200 : absMax > 150 ? 50 : absMax > 50 ? 20 : 10;
  const majorTick = Math.ceil(absMax / tickMultiplier) * tickMultiplier;
  const minorTick = majorTick / 2;

  const ticks = [
    { value: majorTick, label: `+${majorTick} µm` },
    { value: minorTick, label: `+${minorTick} µm` },
    { value: 0, label: "0 (Nominal)" },
    { value: -minorTick, label: `-${minorTick} µm` },
    { value: -majorTick, label: `-${majorTick} µm` },
  ];

  return (
    <div className="bg-[#0F1115] p-4 rounded border border-[#2A2D33] shadow-sm" id="deviation-plot-section">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h2 className="text-sm font-bold uppercase text-slate-100 tracking-tight">Micro-Deviation Band Plot</h2>
          <p className="text-[10px] text-slate-500">
            Live vector mapping of Hole ({holeClass}) vs Shaft ({shaftClass}) relative to nominal.
          </p>
        </div>
        <div className="flex gap-3 font-mono text-[9px]">
          <div className="flex items-center gap-1.5 text-orange-400">
            <span className="w-2 h-2 bg-orange-500/20 border border-orange-500 rounded-sm inline-block"></span>
            Hole Zone
          </div>
          <div className="flex items-center gap-1.5 text-teal-400">
            <span className="w-2 h-2 bg-teal-500/20 border border-teal-500 rounded-sm inline-block"></span>
            Shaft Zone
          </div>
        </div>
      </div>

      <div className="relative border border-[#2A2D33] bg-[#0A0B0D] rounded overflow-hidden h-[300px]" id="plot-canvas-inner">
        <svg className="w-full h-full font-mono text-[10px]" viewBox="0 0 600 300" preserveAspectRatio="none">
          <defs>
            {/* Gradient for hole bar */}
            <linearGradient id="holeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f97316" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#ea580c" stopOpacity="0.15" />
            </linearGradient>

            {/* Gradient for shaft bar */}
            <linearGradient id="shaftGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0d9488" stopOpacity="0.15" />
            </linearGradient>

            {/* Hatch patterns to suggest dense mechanical body metal */}
            <pattern id="holeMetalHatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="2" height="4" fill="#ea580c" fillOpacity="0.12" />
            </pattern>
            <pattern id="shaftMetalHatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="2" height="4" fill="#0d9488" fillOpacity="0.12" />
            </pattern>
          </defs>

          {/* Grid lines and background guidelines */}
          {ticks.map((tick, index) => {
            const yPos = centerY - (tick.value * pxScale);
            const isZero = tick.value === 0;

            return (
              <g key={index}>
                {/* Horizontal reference row line */}
                <line
                  x1="50"
                  y1={yPos}
                  x2="590"
                  y2={yPos}
                  stroke={isZero ? "#d97706" : "#2A2D33"}
                  strokeWidth={isZero ? 1.5 : 0.5}
                  strokeDasharray={isZero ? "4 4" : "2 6"}
                  opacity={isZero ? 1 : 0.4}
                />
                
                {/* Ruler Text to left side */}
                <text
                  x="8"
                  y={yPos + 3.5}
                  fill={isZero ? "#f59e0b" : "#64748b"}
                  textAnchor="start"
                  className={isZero ? "font-bold text-[9px]" : "text-[8px]"}
                >
                  {tick.label}
                </text>
              </g>
            );
          })}

          {/* ZERO LINE Label Overlay */}
          <text
            x="585"
            y={centerY - 6}
            fill="#d97706"
            textAnchor="end"
            fontSize="8"
            letterSpacing="0.15em"
            opacity="0.8"
            className="font-bold hidden sm:block"
          >
            NOMINAL ZERO LINE (D)
          </text>

          {/* ----------------- HOLE TOLERANCE BAR ----------------- */}
          <g>
            {/* Glowing drop shadow filter is not needed, standard solid SVG path styling is more performant */}
            <motion.rect
              id="svgHoleRect"
              x="130"
              y={hTopY}
              width="150"
              height={hHeight}
              fill="url(#holeGradient)"
              stroke="#f97316"
              strokeWidth="1.5"
              rx="4"
              animate={{ y: hTopY, height: hHeight }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            />
            {/* Secondary industrial hatch cover */}
            <motion.rect
              id="svgHoleRectHatch"
              x="130"
              y={hTopY}
              width="150"
              height={hHeight}
              fill="url(#holeMetalHatch)"
              rx="4"
              animate={{ y: hTopY, height: hHeight }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              pointerEvents="none"
            />
            {/* Upper limit ES identifier text */}
            <motion.text
              id="svgHoleTextES"
              x="205"
              y={hTopY - 7}
              fill="#fb923c"
              textAnchor="middle"
              className="font-bold text-[9.5px]"
              animate={{ y: hTopY - 7 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            >
              {holeES >= 0 ? `+${Math.round(holeES)}` : Math.round(holeES)} µm (ES)
            </motion.text>
            {/* Lower Limit EI identifier text */}
            <motion.text
              id="svgHoleTextEI"
              x="205"
              y={hBottomY + 14}
              fill="#ea580c"
              textAnchor="middle"
              className="font-bold text-[9.5px]"
              animate={{ y: hBottomY + 14 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            >
              {holeEI >= 0 ? `+${Math.round(holeEI)}` : Math.round(holeEI)} µm (EI)
            </motion.text>
            
            {/* Centered Descriptor Label */}
            <motion.text
              x="205"
              y={hTopY + (hHeight / 2) + 4}
              fill="#ffedd5"
              textAnchor="middle"
              className="font-bold text-[10px]"
              animate={{ y: hTopY + (hHeight / 2) + 4 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              opacity={hHeight > 24 ? 0.9 : 0}
            >
              HOLE ({holeClass})
            </motion.text>
          </g>

          {/* ----------------- SHAFT TOLERANCE BAR ----------------- */}
          <g>
            <motion.rect
              id="svgShaftRect"
              x="320"
              y={sTopY}
              width="150"
              height={sHeight}
              fill="url(#shaftGradient)"
              stroke="#14b8a6"
              strokeWidth="1.5"
              rx="4"
              animate={{ y: sTopY, height: sHeight }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            />
            <motion.rect
              id="svgShaftRectHatch"
              x="320"
              y={sTopY}
              width="150"
              height={sHeight}
              fill="url(#shaftMetalHatch)"
              rx="4"
              animate={{ y: sTopY, height: sHeight }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              pointerEvents="none"
            />
            {/* Upper limit es identifier text */}
            <motion.text
              id="svgShaftTextes"
              x="395"
              y={sTopY - 7}
              fill="#2dd4bf"
              textAnchor="middle"
              className="font-bold text-[9.5px]"
              animate={{ y: sTopY - 7 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            >
              {shaftEs >= 0 ? `+${Math.round(shaftEs)}` : Math.round(shaftEs)} µm (es)
            </motion.text>
            {/* Lower Limit ei identifier text */}
            <motion.text
              id="svgShaftTextei"
              x="395"
              y={sBottomY + 14}
              fill="#0d9488"
              textAnchor="middle"
              className="font-bold text-[9.5px]"
              animate={{ y: sBottomY + 14 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            >
              {shaftEi >= 0 ? `+${Math.round(shaftEi)}` : Math.round(shaftEi)} µm (ei)
            </motion.text>

            {/* Centered Descriptor Label */}
            <motion.text
              x="395"
              y={sTopY + (sHeight / 2) + 4}
              fill="#f0fdfa"
              textAnchor="middle"
              className="font-bold text-[10px]"
              animate={{ y: sTopY + (sHeight / 2) + 4 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              opacity={sHeight > 24 ? 0.9 : 0}
            >
              SHAFT ({shaftClass})
            </motion.text>
          </g>
        </svg>

        {/* Floating background alignment key info */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#16181D] text-slate-400 text-[8px] font-mono border border-[#2A2D33] px-3 py-1 rounded">
          Ruler Bounds: &plusmn;{majorTick} microns (Auto-Scaling Layout)
        </div>
      </div>
    </div>
  );
};
