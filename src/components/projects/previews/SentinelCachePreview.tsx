import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SENTINEL_SCENARIOS,
  type PipelineNodeId,
  type SentinelScenarioId,
} from '../../../data/projectExamples';

const NODES: { id: PipelineNodeId; label: string; x: number; y: number; w: number }[] = [
  { id: 'request', label: 'Request', x: 56, y: 92, w: 82 },
  { id: 'embed', label: 'Embedding', x: 162, y: 92, w: 94 },
  { id: 'qdrant', label: 'Qdrant', x: 270, y: 92, w: 82 },
  { id: 'guard', label: 'Safety guard', x: 392, y: 46, w: 108 },
  { id: 'cache', label: 'Cache', x: 516, y: 46, w: 78 },
  { id: 'llm', label: 'LLM', x: 446, y: 138, w: 80 },
  { id: 'response', label: 'Response', x: 616, y: 92, w: 88 },
];

const EDGES: { id: string; d: string }[] = [
  { id: 'req-emb', d: 'M97 92 H115' },
  { id: 'emb-qdr', d: 'M209 92 H229' },
  { id: 'qdr-grd', d: 'M311 86 C326 86 326 46 338 46' },
  { id: 'qdr-llm', d: 'M311 98 C340 98 358 138 406 138' },
  { id: 'grd-cac', d: 'M446 46 H477' },
  { id: 'grd-llm', d: 'M392 64 C392 92 414 114 432 120' },
  { id: 'cac-res', d: 'M555 46 C566 46 566 84 572 86' },
  { id: 'llm-res', d: 'M486 138 C538 138 552 98 572 98' },
];

export function SentinelCachePreview() {
  const [scenarioId, setScenarioId] = useState<SentinelScenarioId>('bypass');
  const scenario =
    SENTINEL_SCENARIOS.find((s) => s.id === scenarioId) ?? SENTINEL_SCENARIOS[2];

  return (
    <div
      className="flex min-h-[340px] flex-col justify-between gap-6 rounded-[10px] border border-[var(--color-border)] bg-[#101010] p-5 sm:p-6"
      aria-label="SentinelCache routing diagram"
    >
      {/* Simple Tabs */}
      <div
        role="tablist"
        aria-label="SentinelCache routing scenario"
        className="inline-flex w-fit rounded-[6px] border border-[#2E2E32] bg-[#161618] p-0.5"
      >
        {SENTINEL_SCENARIOS.map((s) => {
          const isSelected = s.id === scenarioId;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setScenarioId(s.id)}
              className={`relative min-h-[38px] rounded-[4px] px-4 py-1.5 text-sm transition-colors ${
                isSelected
                  ? 'font-medium text-[#F5F4F0]'
                  : 'text-[#B8B8C0] hover:text-[#F5F4F0]'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="sentinel-tab-bg"
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-[4px] border border-[var(--color-accent)]/60 bg-[var(--color-accent)]/15"
                />
              )}
              <span className="relative z-10">{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* Routing Diagram */}
      <div className="overflow-x-auto py-2">
        <svg
          viewBox="6 14 662 156"
          className="h-auto w-full min-w-[460px]"
          role="img"
          aria-label={`Routing flow for ${scenario.label}`}
        >
          {EDGES.map((edge) => {
            const active = scenario.activeEdgeIds.includes(edge.id);
            return (
              <path
                key={edge.id}
                d={edge.d}
                fill="none"
                stroke={active ? '#FF572F' : '#323236'}
                strokeWidth={active ? '2' : '1.2'}
                strokeDasharray={active && edge.id === 'grd-llm' ? '4 3' : undefined}
                className="transition-colors duration-250"
              />
            );
          })}

          {NODES.map((node) => {
            const active = scenario.activeNodes.includes(node.id);
            const isAlert = node.id === 'guard' && scenario.guardTriggered;
            return (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                <rect
                  x={-node.w / 2}
                  y={-18}
                  width={node.w}
                  height={36}
                  rx={6}
                  fill={isAlert ? 'rgba(255,87,47,0.16)' : active ? '#19191B' : '#121213'}
                  stroke={isAlert ? '#FF572F' : active ? '#8E8E98' : '#2D2D31'}
                  strokeWidth={active ? '1.3' : '1'}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isAlert ? '#FF7A56' : active ? '#F5F4F0' : '#8A8A93'}
                  fontSize="12"
                  fontWeight={active ? '500' : '400'}
                  fontFamily="var(--font-sans)"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* One Request + One Concise Result */}
      <div className="flex flex-col justify-between gap-2 border-t border-[var(--color-border)] pt-4 sm:flex-row sm:items-baseline sm:gap-6">
        <p className="text-[15px] text-[#F5F4F0]">&ldquo;{scenario.request}&rdquo;</p>
        <p className="shrink-0 text-sm font-medium text-[var(--color-accent)]">
          {scenario.result}
        </p>
      </div>
    </div>
  );
}
