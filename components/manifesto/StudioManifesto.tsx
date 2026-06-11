'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitHeading } from '@/components/ui/SplitHeading';

const PILLARS = [
  {
    n: '01',
    title: 'Engineering as craftsmanship.',
    body: 'Every commit is reviewed, every system observed. No throwaway code, no hidden complexity.',
  },
  {
    n: '02',
    title: 'Design as systems thinking.',
    body: 'Interfaces are not decoration — they are the operating layer of the business.',
  },
  {
    n: '03',
    title: 'Automation as compounding.',
    body: 'Every workflow we touch returns time, accuracy, and capacity to your team.',
  },
];

const MARQUEE = [
  'High Performance Software',
  'Beautiful User Interfaces',
  'Automated Workflows',
  'Enterprise Systems',
  'AI Agents',
  'Cloud Infrastructure',
  'Digital Transformation',
];

export function StudioManifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const xMarquee = useTransform(scrollYProgress, [0, 1], ['0%', '-40%']);

  return (
    <section
      id="studio"
      ref={ref}
      className="relative isolate overflow-hidden bg-ink-950 py-28 sm:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-bg opacity-[0.1]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index="CT / 005" title="The Studio" />
            <SplitHeading
              as="h2"
              text="A small studio. An obsessive standard."
              splitBy="word"
              className="mt-6 font-display text-fluid-3xl font-medium leading-[1.05] tracking-tight text-slate-150 text-balance"
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 max-w-lg text-fluid-base font-light leading-relaxed text-slate-250/80"
            >
              Ceballo Tech is a senior-only engineering studio. We pair
              architectural rigor with the design taste of a luxury house —
              every system we ship feels inevitable, because it was engineered
              to be.
            </motion.p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4">
              {PILLARS.map((p, i) => (
                <motion.div
                  key={p.n}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10% 0px' }}
                  transition={{
                    duration: 0.7,
                    delay: 0.15 + i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative grid grid-cols-12 items-start gap-4 rounded-2xl border border-white/8 bg-white/[0.015] p-6 transition-colors hover:border-gold-500/30 sm:p-8"
                >
                  <span className="col-span-12 font-mono text-[10px] uppercase tracking-ultra text-gold-300 sm:col-span-2">
                    {p.n}
                  </span>
                  <div className="col-span-12 flex flex-col gap-2 sm:col-span-10">
                    <h3 className="font-display text-fluid-lg font-medium text-slate-150">
                      {p.title}
                    </h3>
                    <p className="text-fluid-sm leading-relaxed text-slate-250/75">
                      {p.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-24 overflow-hidden border-y border-white/8 py-8 mask-fade-x">
          <motion.div
            style={{ x: xMarquee }}
            className="flex shrink-0 items-center gap-12 gpu whitespace-nowrap font-display text-[clamp(2.5rem,1.5rem+4vw,6rem)] font-medium tracking-tight"
          >
            {[...MARQUEE, ...MARQUEE].map((w, i) => (
              <span key={i} className="flex items-center gap-12">
                <span
                  className={
                    i % 2 === 0 ? 'gold-text' : 'text-slate-150/30'
                  }
                >
                  {w}
                </span>
                <span className="h-2 w-2 rounded-full bg-gold-500/60" />
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
