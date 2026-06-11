'use client';

import { motion } from 'framer-motion';
import { BentoCard, BentoHeader } from './BentoCard';

const BARS = [42, 58, 47, 70, 64, 86, 78, 96];

export function DataInsightBlock() {
  return (
    <BentoCard className="lg:col-span-2" index={2}>
      <div className="flex h-full flex-col gap-6">
        <BentoHeader
          eyebrow="05 / Business Intelligence"
          title="Fragmented data, made operational."
        />

        <p className="text-fluid-sm leading-relaxed text-slate-250/75">
          Raw exports become executive dashboards — sales, ops, and finance in
          one visual control room.
        </p>

        <div className="mt-auto rounded-2xl border border-white/5 bg-ink-950/70 p-4">
          <div className="mb-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider">
            <span className="text-gold-100/80">Revenue Velocity</span>
            <span className="text-emerald-400/80">▲ 23.4% QoQ</span>
          </div>
          <div className="flex h-24 items-end gap-2">
            {BARS.map((h, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.15 + i * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex-1 origin-bottom rounded-t-sm"
                style={{
                  height: `${h}%`,
                  background:
                    i === BARS.length - 1
                      ? 'linear-gradient(180deg, #F1E2A6, #bda054)'
                      : 'linear-gradient(180deg, rgba(189,160,84,0.55), rgba(189,160,84,0.18))',
                }}
              />
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3 font-mono text-[9px] uppercase tracking-wider text-slate-450">
            <span>Exec Dashboards · Sales Analytics</span>
            <span>refresh: 5m</span>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
