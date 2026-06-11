'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BentoCard, BentoHeader } from './BentoCard';

const LINES = [
  { tag: '⟢ agent.init', msg: 'Bootstrapping intent classifier · v4.2', tone: 'gold' },
  { tag: '⟢ pipeline', msg: 'Routing inbound · WhatsApp → CRM · 412 ops', tone: 'slate' },
  { tag: '⟢ infer', msg: 'Latency p95 = 184ms · within SLO', tone: 'slate' },
  { tag: '⟢ optimize', msg: 'Pruned 14 dead branches · -32% tokens', tone: 'gold' },
  { tag: '⟢ schedule', msg: 'Daily executive digest queued · 09:00', tone: 'slate' },
  { tag: '⟢ status', msg: 'All agents nominal · uptime 99.998%', tone: 'green' },
];

export function IntelligenceUnitBlock() {
  const [cursor, setCursor] = useState(true);
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    const blink = setInterval(() => setCursor((c) => !c), 520);
    return () => clearInterval(blink);
  }, []);

  useEffect(() => {
    if (revealed >= LINES.length) {
      const reset = setTimeout(() => setRevealed(0), 2600);
      return () => clearTimeout(reset);
    }
    const advance = setTimeout(() => setRevealed((r) => r + 1), 820);
    return () => clearTimeout(advance);
  }, [revealed]);

  return (
    <BentoCard className="lg:col-span-2" index={2}>
      <div className="flex h-full flex-col gap-6">
        <BentoHeader
          eyebrow="03 / The Intelligence Unit"
          title="AI agents that compound your throughput."
        />

        <p className="text-fluid-sm leading-relaxed text-slate-250/75">
          Repetitive workflows replaced by always-on agents — measured, observable, and tuned.
        </p>

        <div className="mt-auto overflow-hidden rounded-2xl border border-white/5 bg-ink-950/80">
          <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.02] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400/60" />
              <span className="h-2 w-2 rounded-full bg-amber-400/60" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/60" />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-450">
              ceballo / agent.log
            </span>
          </div>
          <div className="h-44 overflow-hidden p-3 font-mono text-[10.5px] leading-relaxed">
            {LINES.slice(0, revealed).map((l, i) => (
              <motion.div
                key={`${i}-${revealed}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex gap-2"
              >
                <span
                  className={
                    l.tone === 'gold'
                      ? 'text-gold-300'
                      : l.tone === 'green'
                        ? 'text-emerald-400/85'
                        : 'text-slate-450'
                  }
                >
                  {l.tag}
                </span>
                <span className="text-slate-250/85">{l.msg}</span>
              </motion.div>
            ))}
            <div className="mt-1 flex items-center text-slate-450">
              <span className="text-gold-300">$</span>
              <span className="ml-2">awaiting next directive</span>
              <span
                className={`ml-1 inline-block h-3 w-1.5 bg-gold-300 ${cursor ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
