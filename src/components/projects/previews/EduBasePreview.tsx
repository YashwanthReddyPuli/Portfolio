import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  EDUBASE_ROLES,
  type EduBaseRoleId,
} from '../../../data/projectExamples';

export function EduBasePreview() {
  const [roleId, setRoleId] = useState<EduBaseRoleId>('student');
  const view = EDUBASE_ROLES.find((r) => r.id === roleId) ?? EDUBASE_ROLES[0];
  const maxBarValue = Math.max(...view.bars.map((b) => b.value));

  return (
    <div
      className="flex min-h-[340px] flex-col justify-between gap-6 rounded-[10px] border border-[var(--color-border)] bg-[#101010] p-5 sm:p-6"
      aria-label="EduBase role-based academic preview"
    >
      {/* Role Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="EduBase user role"
          className="inline-flex rounded-[6px] border border-[#2E2E32] bg-[#161618] p-0.5"
        >
          {EDUBASE_ROLES.map((role) => {
            const isSelected = role.id === roleId;
            return (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setRoleId(role.id)}
                className={`relative min-h-[38px] rounded-[4px] px-4 py-1.5 text-sm transition-colors ${
                  isSelected
                    ? 'font-medium text-[#F5F4F0]'
                    : 'text-[#B8B8C0] hover:text-[#F5F4F0]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="edubase-role-bg"
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-[4px] border border-[var(--color-accent)]/60 bg-[var(--color-accent)]/15"
                  />
                )}
                <span className="relative z-10">{role.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-[13px] text-[var(--color-text-muted)]">
          Sample data
        </span>
      </div>

      {/* Content */}
      <motion.div
        key={view.id}
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="flex flex-1 flex-col justify-between gap-6"
      >
        {/* Stats + Aligned Bar Chart */}
        <div className="grid grid-cols-1 items-end gap-6 sm:grid-cols-12">
          <div className="grid grid-cols-3 gap-4 border-b border-[var(--color-border)] pb-4 sm:col-span-6 sm:border-b-0 sm:pb-0">
            {view.stats.map((st) => (
              <div key={st.label}>
                <p className="text-[13px] text-[var(--color-text-muted)]">
                  {st.label}
                </p>
                <p className="mt-1 font-[var(--font-display)] text-2xl font-medium tabular-nums text-[#F5F4F0]">
                  {st.value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-5 items-end gap-2 sm:col-span-6">
            {view.bars.map((bar) => {
              const isTop = bar.value === maxBarValue;
              const barHeight = Math.max(12, Math.round((bar.value / 100) * 56));
              return (
                <div key={bar.label} className="flex flex-col items-center gap-1.5">
                  <span
                    className={`text-xs tabular-nums ${
                      isTop ? 'font-medium text-[var(--color-accent)]' : 'text-[#A1A1AA]'
                    }`}
                  >
                    {bar.value}
                  </span>
                  <span
                    style={{ height: `${barHeight}px` }}
                    className={`block w-full max-w-[26px] rounded-[3px] transition-all duration-300 ${
                      isTop ? 'bg-[var(--color-accent)]' : 'bg-[#424247]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-xs text-[#C4C4CC]">{bar.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Compact Academic Table */}
        <div className="border-t border-[var(--color-border)] pt-2">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-[13px] text-[var(--color-text-muted)]">
                {view.tableHeaders.map((h, i) => (
                  <th
                    key={h}
                    className={`py-2.5 pr-3 font-normal ${i === 2 ? 'hidden sm:table-cell' : ''}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]/70">
              {view.rows.map((row) => (
                <tr key={row.col1}>
                  <td className="py-2.5 pr-3 text-[#F5F4F0]">{row.col1}</td>
                  <td className="py-2.5 pr-3 text-[#C4C4CC]">{row.col2}</td>
                  <td className="hidden py-2.5 pr-3 text-[#A1A1AA] sm:table-cell">
                    {row.col3}
                  </td>
                  <td className="py-2.5 text-right font-medium text-[var(--color-accent)] sm:text-left">
                    {row.col4}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
