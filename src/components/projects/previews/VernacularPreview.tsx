import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  VERNACULAR_SAMPLES,
  type VernacularLangId,
} from '../../../data/projectExamples';

export function VernacularPreview() {
  const [langId, setLangId] = useState<VernacularLangId>('te');
  const sample =
    VERNACULAR_SAMPLES.find((s) => s.id === langId) ?? VERNACULAR_SAMPLES[0];

  return (
    <div
      className="flex min-h-[340px] flex-col justify-between gap-6 rounded-[10px] border border-[var(--color-border)] bg-[#101010] p-5 sm:p-6"
      aria-label="Vernacular Grievance Chatbot preview"
    >
      {/* Language Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Sample complaint language"
          className="inline-flex rounded-[6px] border border-[#2E2E32] bg-[#161618] p-0.5"
        >
          {VERNACULAR_SAMPLES.map((lang) => {
            const isSelected = lang.id === langId;
            return (
              <button
                key={lang.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setLangId(lang.id)}
                className={`relative min-h-[38px] rounded-[4px] px-4 py-1.5 text-sm transition-colors ${lang.scriptClass} ${
                  isSelected
                    ? 'font-medium text-[#F5F4F0]'
                    : 'text-[#B8B8C0] hover:text-[#F5F4F0]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="vernacular-lang-bg"
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-[4px] border border-[var(--color-accent)]/60 bg-[var(--color-accent)]/15"
                  />
                )}
                <span className="relative z-10">{lang.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-[13px] text-[var(--color-text-muted)]">
          Sample data
        </span>
      </div>

      {/* Complaint + Routing Output (instant update, soft fade — never blank) */}
      <motion.div
        key={sample.id}
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="flex flex-1 flex-col justify-center gap-6"
      >
        <div className="min-h-[4.5rem]">
          <p className="text-[13px] text-[var(--color-text-muted)]">Complaint</p>
          <p
            className={`mt-2 text-lg leading-relaxed text-[#F5F4F0] sm:text-xl ${sample.scriptClass}`}
          >
            {sample.complaint}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 border-t border-[var(--color-border)] pt-5 sm:grid-cols-2">
          <div>
            <p className="text-[13px] text-[var(--color-text-muted)]">Department</p>
            <p className="mt-1.5 text-base font-medium text-[var(--color-accent)]">
              {sample.department}
            </p>
          </div>
          <div>
            <p className="text-[13px] text-[var(--color-text-muted)]">Ticket summary</p>
            <p className="mt-1.5 text-[15px] leading-snug text-[#E4E4E7]">
              {sample.ticketSummary}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
