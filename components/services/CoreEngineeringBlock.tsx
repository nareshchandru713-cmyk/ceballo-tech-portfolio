'use client';

import { motion } from 'framer-motion';
import { Boxes, Smartphone, Code2, Globe } from 'lucide-react';
import { BentoCard, BentoHeader } from './BentoCard';
import { useTilt } from '@/hooks/useTilt';

const PILLARS = [
  {
    icon: Globe,
    label: 'Web Ecosystems',
    spec: 'Next.js · Edge SSR · WCAG 2.2',
  },
  {
    icon: Smartphone,
    label: 'Native & Cross-Platform',
    spec: 'iOS · Android · React Native',
  },
  {
    icon: Boxes,
    label: 'Enterprise Systems',
    spec: 'ERP · CRM · POS · Inventory',
  },
];

const DELIVERABLES = [
  'E-Commerce Architecture',
  'Custom ERP / CRM',
  'Customer Portals',
  'Native iOS / Android',
  'Inventory & POS Modules',
  'Internal Employee Utilities',
];

export function CoreEngineeringBlock() {
  const { ref, rotateX, rotateY, scale, handlers } = useTilt({
    max: 5,
    scale: 1.015,
  });

  return (
    <BentoCard className="lg:col-span-4 lg:row-span-2" index={0}>
      <div
        ref={ref}
        {...handlers}
        className="relative h-full"
        style={{ perspective: '1200px' }}
      >
        <motion.div
          style={{ rotateX, rotateY, scale, transformStyle: 'preserve-3d' }}
          className="relative flex h-full flex-col gap-8 gpu"
        >
          <BentoHeader
            eyebrow="01 / Core Engineering Hub"
            title="Production-grade systems engineered for scale."
          />

          <p className="max-w-md text-fluid-sm leading-relaxed text-slate-250/75">
            Web platforms, mobile apps, and enterprise software unified under
            one disciplined architecture — secure, observable, and built to
            ship at velocity.
          </p>

          <div className="flex flex-col gap-2.5">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.2 + i * 0.08,
                }}
                className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 transition-colors duration-300 group-hover:border-gold-500/15"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-gold-500/20 bg-gold-500/5 text-gold-300">
                    <p.icon className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <div className="text-fluid-sm font-medium text-slate-150">
                      {p.label}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-450">
                      {p.spec}
                    </div>
                  </div>
                </div>
                <Code2 className="h-3.5 w-3.5 text-gold-500/40" strokeWidth={1.5} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="glass relative mt-auto rounded-2xl border-gold-500/10 p-5 transition-all duration-500 group-hover:border-gold-500/30"
            style={{ transform: 'translateZ(28px)' }}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-wider text-gold-100/80">
                Deliverables Manifest
              </span>
              <span className="font-mono text-[9px] text-slate-450">
                — 06 modules
              </span>
            </div>
            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {DELIVERABLES.map((d, i) => (
                <motion.li
                  key={d}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.6 + i * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-center gap-2 text-xs text-slate-250/80"
                >
                  <span className="h-1 w-1 rounded-full bg-gold-500" />
                  {d}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </BentoCard>
  );
}
