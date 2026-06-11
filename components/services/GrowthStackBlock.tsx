'use client';

import { motion } from 'framer-motion';
import { BentoCard, BentoHeader } from './BentoCard';

const STAGES = [
  { label: 'Captured', value: '100%', width: '100%', tone: 0.95 },
  { label: 'Qualified', value: '38%', width: '38%', tone: 0.7 },
  { label: 'Closed', value: '12%', width: '12%', tone: 1 },
];

export function GrowthStackBlock() {
  return (
    <BentoCard className="lg:col-span-2" index={1}>
      <div className="flex h-full flex-col gap-6">
        <BentoHeader
          eyebrow="04 / Growth Stack"
          title="Conversion systems that close paid leads."
        />

        <p className="text-fluid-sm leading-relaxed text-slate-250/75">
          Dedicated funnels built to capture, track, and close — every click
          attributed, every lead routed.
        </p>

        <div className="mt-auto rounded-2xl border border-white/5 bg-ink-950/70 p-4">
          <div className="mb-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider">
            <span className="text-gold-100/80">Pipeline Funnel</span>
            <span className="text-slate-450">attribution: live</span>
          </div>
          <div className="flex flex-col gap-3">
            {STAGES.map((s, i) => (
              <div key={s.label} className="flex items-center gap-3">
                <span className="w-16 shrink-0 font-mono text-[9px] uppercase tracking-wider text-slate-450">
                  {s.label}
                </span>
                <div className="relative h-5 flex-1 overflow-hidden rounded-full bg-white/[0.04]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: s.width }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.1,
                      delay: 0.2 + i * 0.15,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="h-full rounded-full bg-gold-shine bg-[length:220%_220%]"
                    style={{ opacity: s.tone }}
                  />
                </div>
                <span className="w-9 shrink-0 text-right font-mono text-[10px] text-gold-100/85">
                  {s.value}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 font-mono text-[9px] uppercase tracking-wider text-slate-450">
            <span>Meta · Google · LinkedIn</span>
            <span className="text-emerald-400/80">ROAS 4.2×</span>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
