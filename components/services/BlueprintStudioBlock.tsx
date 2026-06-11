'use client';

import { motion } from 'framer-motion';
import { BentoCard, BentoHeader } from './BentoCard';

const DELIVERABLES = [
  'Interactive Wireframes',
  'High-Fidelity Prototypes',
  'Design Systems',
  'Motion Specifications',
];

export function BlueprintStudioBlock() {
  return (
    <BentoCard className="lg:col-span-2 lg:row-span-2" index={1}>
      <div className="flex h-full flex-col gap-6">
        <BentoHeader
          eyebrow="02 / Blueprint Studio"
          title="UI/UX engineered for retention."
        />

        <p className="text-fluid-sm leading-relaxed text-slate-250/75">
          Highly attractive, interactive wireframes and interfaces built for
          customer retention — production-ready with zero hand-off loss.
        </p>

        <ul className="flex flex-col gap-2">
          {DELIVERABLES.map((d, i) => (
            <motion.li
              key={d}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: 0.2 + i * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-2.5 text-fluid-xs text-slate-250/85 transition-colors group-hover:border-gold-500/15"
            >
              <span className="h-1 w-1 rounded-full bg-gold-500" />
              {d}
            </motion.li>
          ))}
        </ul>

        <div className="relative mt-auto h-44 overflow-hidden rounded-2xl border border-white/5 bg-ink-950/60">
          <BlueprintToUIVisual />
        </div>
      </div>
    </BentoCard>
  );
}

function BlueprintToUIVisual() {
  return (
    <div className="absolute inset-0">
      <svg viewBox="0 0 320 180" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="bp-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F1E2A6" />
            <stop offset="100%" stopColor="#bda054" />
          </linearGradient>
        </defs>

        <g className="transition-opacity duration-700 group-hover:opacity-0" opacity="0.7">
          <rect x="20" y="22" width="120" height="10" rx="2" fill="none" stroke="#718096" strokeWidth="0.6" strokeDasharray="3 2" />
          <rect x="20" y="40" width="80" height="6" rx="1" fill="none" stroke="#718096" strokeWidth="0.5" strokeDasharray="2 2" />
          <rect x="20" y="58" width="280" height="44" rx="3" fill="none" stroke="#718096" strokeWidth="0.6" strokeDasharray="3 2" />
          <rect x="20" y="110" width="86" height="44" rx="3" fill="none" stroke="#718096" strokeWidth="0.6" strokeDasharray="3 2" />
          <rect x="116" y="110" width="86" height="44" rx="3" fill="none" stroke="#718096" strokeWidth="0.6" strokeDasharray="3 2" />
          <rect x="212" y="110" width="86" height="44" rx="3" fill="none" stroke="#718096" strokeWidth="0.6" strokeDasharray="3 2" />
          <line x1="0" y1="14" x2="320" y2="14" stroke="#718096" strokeWidth="0.4" strokeDasharray="2 3" opacity="0.4" />
          <line x1="160" y1="0" x2="160" y2="180" stroke="#718096" strokeWidth="0.4" strokeDasharray="2 3" opacity="0.4" />
        </g>

        <g className="opacity-0 transition-opacity duration-700 group-hover:opacity-100">
          <rect x="20" y="20" width="280" height="2" rx="1" fill="url(#bp-gold)" opacity="0.8" />
          <rect x="20" y="30" width="160" height="14" rx="2" fill="url(#bp-gold)" opacity="0.95" />
          <rect x="20" y="50" width="220" height="6" rx="1" fill="#bda054" opacity="0.5" />
          <rect x="20" y="60" width="180" height="6" rx="1" fill="#bda054" opacity="0.4" />

          <rect x="20" y="78" width="280" height="50" rx="4" fill="#070C18" stroke="url(#bp-gold)" strokeWidth="0.7" />
          <circle cx="40" cy="103" r="10" fill="url(#bp-gold)" opacity="0.9" />
          <rect x="58" y="92" width="80" height="6" rx="1" fill="#E2E8F0" opacity="0.85" />
          <rect x="58" y="104" width="120" height="4" rx="1" fill="#718096" opacity="0.6" />
          <rect x="58" y="112" width="60" height="4" rx="1" fill="#718096" opacity="0.4" />
          <rect x="240" y="96" width="48" height="16" rx="8" fill="url(#bp-gold)" opacity="0.85" />

          <g transform="translate(20 138)">
            <rect width="86" height="22" rx="4" fill="#101a36" stroke="#bda054" strokeWidth="0.6" />
            <rect x="8" y="9" width="40" height="4" rx="1" fill="#bda054" opacity="0.8" />
            <circle cx="72" cy="11" r="3" fill="url(#bp-gold)" />
          </g>
          <g transform="translate(116 138)">
            <rect width="86" height="22" rx="4" fill="#101a36" stroke="#bda054" strokeWidth="0.6" opacity="0.7" />
            <rect x="8" y="9" width="46" height="4" rx="1" fill="#bda054" opacity="0.6" />
          </g>
          <g transform="translate(212 138)">
            <rect width="86" height="22" rx="4" fill="#101a36" stroke="#bda054" strokeWidth="0.6" opacity="0.7" />
            <rect x="8" y="9" width="32" height="4" rx="1" fill="#bda054" opacity="0.6" />
          </g>
        </g>

        <motion.line
          x1="0"
          y1="90"
          x2="320"
          y2="90"
          stroke="url(#bp-gold)"
          strokeWidth="0.8"
          opacity="0.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      <div className="pointer-events-none absolute bottom-2 left-3 flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-gold-100/70">
        <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
        Wireframe → Production · hover to advance
      </div>
    </div>
  );
}
