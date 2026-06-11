'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { InteractiveCanvas } from './InteractiveCanvas';
import { HeroBadge } from './HeroBadge';
import { SplitHeading } from '@/components/ui/SplitHeading';

const easing = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-ink-radial"
    >
      <div className="absolute inset-0 grid-bg opacity-40 mask-fade-b" />
      <InteractiveCanvas />

      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgba(189,160,84,0.10) 0%, transparent 60%)',
        }}
      />

      <div className="absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col px-4 pb-16 pt-36 sm:px-8 sm:pt-44 md:pt-48">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: easing, delay: 0.4 }}
          className="flex flex-wrap items-center gap-3 text-fluid-xs uppercase tracking-ultra text-gold-500/90"
        >
          <span className="font-mono text-[10px] text-gold-500/70">CT / 001</span>
          <span className="h-px w-12 bg-gradient-to-r from-gold-500/70 to-transparent" />
          <span>Software Engineering · Digital Transformation</span>
        </motion.div>

        <div className="mt-8 flex flex-1 flex-col justify-center gap-12 md:flex-row md:items-end md:gap-16">
          <div className="flex-1">
            <SplitHeading
              as="h1"
              text="Architecting Elite Digital Infrastructure."
              splitBy="word"
              stagger={0.08}
              delay={0.5}
              className="font-display text-[clamp(3rem,2rem+6vw,8.5rem)] font-medium leading-[0.95] tracking-[-0.02em] text-slate-150"
            />

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easing, delay: 1.2 }}
              className="mt-10 max-w-xl text-fluid-base font-light leading-relaxed text-slate-250/80 text-balance"
            >
              We engineer high-performance software, beautiful user
              interfaces, and automated workflows designed to{' '}
              <span className="text-gold-100">accelerate business operations</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easing, delay: 1.5 }}
              className="mt-10 grid max-w-md grid-cols-3 gap-6"
            >
              {[
                { v: '120+', l: 'Systems Shipped' },
                { v: '99.99%', l: 'Uptime SLAs' },
                { v: '14', l: 'Countries' },
              ].map((s) => (
                <div key={s.l} className="border-l border-gold-500/20 pl-3">
                  <div className="gold-text font-display text-2xl font-semibold">
                    {s.v}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-450">
                    {s.l}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="flex flex-col items-center gap-6 md:items-end">
            <HeroBadge />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.8 }}
          className="mt-10 flex items-center justify-between border-t border-white/5 pt-6 text-fluid-xs uppercase tracking-wider text-slate-450"
        >
          <span className="font-mono text-[10px]">
            ⟢ Scroll to explore the system
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-gold-500/70"
          >
            <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
          </motion.span>
          <span className="hidden font-mono text-[10px] sm:inline">
            Studio · 22°34′N 88°22′E
          </span>
        </motion.div>
      </div>
    </section>
  );
}
