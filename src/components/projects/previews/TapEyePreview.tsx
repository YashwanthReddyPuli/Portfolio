import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TAPEYE_MODES,
  TAPEYE_WAVEFORM,
  type TapEyeMode,
} from '../../../data/projectExamples';

const FEATURE_POINTS = [
  { cx: 66, cy: 88, accent: true },
  { cx: 112, cy: 62, accent: false },
  { cx: 126, cy: 108, accent: false },
  { cx: 88, cy: 132, accent: false },
];

export function TapEyePreview() {
  const [activeMode, setActiveMode] = useState<TapEyeMode>('fusion');
  const current = TAPEYE_MODES.find((m) => m.id === activeMode) ?? TAPEYE_MODES[2];

  const visionActive = activeMode === 'vision' || activeMode === 'fusion';
  const audioActive = activeMode === 'audio' || activeMode === 'fusion';

  return (
    <div
      className="flex min-h-[340px] flex-col justify-between gap-5 rounded-[10px] border border-[var(--color-border)] bg-[#101010] p-5 sm:p-6"
      aria-label="TapEye multimodal assessment preview"
    >
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="TapEye analysis mode"
          className="inline-flex rounded-[6px] border border-[#2E2E32] bg-[#161618] p-0.5"
        >
          {TAPEYE_MODES.map((mode) => {
            const isSelected = activeMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveMode(mode.id)}
                className={`relative min-h-[38px] rounded-[4px] px-4 py-1.5 text-sm transition-colors ${
                  isSelected
                    ? 'font-medium text-[#F5F4F0]'
                    : 'text-[#B8B8C0] hover:text-[#F5F4F0]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="tapeye-mode-bg"
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-[4px] border border-[var(--color-accent)]/60 bg-[var(--color-accent)]/15"
                  />
                )}
                <span className="relative z-10">{mode.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-[13px] text-[var(--color-text-muted)]">
          Illustrative preview
        </span>
      </div>

      {/* Image + Audio Inputs (parent labels stay readable; only visual media dims) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Image Input */}
        <div className="flex flex-col gap-2.5">
          <span
            className={`text-[13px] font-medium transition-colors ${
              visionActive ? 'text-[#F5F4F0]' : 'text-[#A1A1AA]'
            }`}
          >
            Image
          </span>

          <div
            className={`relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border bg-[#0B0B0B] transition-colors ${
              visionActive
                ? 'border-[var(--color-accent)]/45'
                : 'border-[var(--color-border)]'
            }`}
          >
            <img
              src="/images/tapeye-sample.jpg"
              alt="Fresh apple sample for visual inspection"
              loading="lazy"
              className={`h-full w-full object-cover object-center transition-opacity duration-300 ${
                visionActive
                  ? 'opacity-100 brightness-[0.9] contrast-[1.06]'
                  : 'opacity-40 grayscale-[40%]'
              }`}
            />

            <svg
              viewBox="0 0 200 150"
              className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ${
                visionActive ? 'opacity-100' : 'opacity-35'
              }`}
              aria-hidden="true"
            >
              <path
                d="M44 40V26H58M142 26H156V40M156 118V132H142M58 132H44V118"
                stroke={visionActive ? '#FF572F' : '#71717A'}
                strokeWidth="1.6"
                fill="none"
              />

              {activeMode === 'fusion' && (
                <circle
                  cx="102"
                  cy="86"
                  r="22"
                  fill="none"
                  stroke="#FF572F"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  opacity="0.85"
                />
              )}

              {visionActive &&
                FEATURE_POINTS.map((pt, idx) => (
                  <g key={idx}>
                    <circle
                      cx={pt.cx}
                      cy={pt.cy}
                      r={pt.accent ? '4.5' : '2.8'}
                      fill="none"
                      stroke={pt.accent ? '#FF572F' : '#F5F4F0'}
                      strokeWidth="1"
                      opacity={pt.accent ? '0.95' : '0.7'}
                    />
                    <circle
                      cx={pt.cx}
                      cy={pt.cy}
                      r={pt.accent ? '1.6' : '1.1'}
                      fill={pt.accent ? '#FF572F' : '#F5F4F0'}
                    />
                  </g>
                ))}
            </svg>

            {visionActive && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[22%] bottom-[12.5%] top-[18%]"
              >
                <motion.div
                  initial={{ y: '0%' }}
                  animate={{ y: ['0%', '98%', '0%'] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full w-full"
                >
                  <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-85" />
                </motion.div>
              </div>
            )}
          </div>
        </div>

        {/* Audio Input */}
        <div className="flex flex-col gap-2.5">
          <span
            className={`text-[13px] font-medium transition-colors ${
              audioActive ? 'text-[#F5F4F0]' : 'text-[#A1A1AA]'
            }`}
          >
            Audio
          </span>

          <div
            className={`flex aspect-[4/3] w-full items-center justify-center rounded-[6px] border bg-[#0B0B0B] px-4 transition-colors ${
              audioActive
                ? 'border-[var(--color-accent)]/45'
                : 'border-[var(--color-border)]'
            }`}
          >
            <svg
              viewBox="0 0 240 88"
              className={`h-24 w-full transition-opacity duration-300 ${
                audioActive ? 'opacity-100' : 'opacity-40'
              }`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line x1="0" y1="44" x2="240" y2="44" stroke="#303034" strokeWidth="1" />
              {TAPEYE_WAVEFORM.map((val, i) => {
                const x = (i / (TAPEYE_WAVEFORM.length - 1)) * 236 + 2;
                const h = Math.max(2.5, Math.abs(val) * 36);
                const isPeak = i >= 3 && i <= 12;
                return (
                  <line
                    key={i}
                    x1={x}
                    y1={44 - h}
                    x2={x}
                    y2={44 + h}
                    stroke={audioActive ? (isPeak ? '#FF572F' : '#D6D6D3') : '#52525B'}
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Output — never clipped */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--color-border)] pt-4">
        <span className="text-[13px] font-medium text-[var(--color-accent)]">
          {activeMode === 'fusion' ? 'Combined' : current.label}
        </span>
        <p className="text-sm text-[#D4D4D8]">{current.outputLabel}</p>
      </div>
    </div>
  );
}
