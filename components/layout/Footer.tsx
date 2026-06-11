'use client';

import { motion } from 'framer-motion';
import { Logo } from '@/components/ui/Logo';

const COLUMNS = [
  {
    label: 'Capabilities',
    links: [
      { l: 'Web Ecosystems', h: '#capabilities' },
      { l: 'Mobile Engineering', h: '#capabilities' },
      { l: 'Enterprise Systems', h: '#capabilities' },
      { l: 'AI & Automation', h: '#capabilities' },
      { l: 'Cloud & Reliability', h: '#capabilities' },
    ],
  },
  {
    label: 'Studio',
    links: [
      { l: 'Operating principles', h: '#studio' },
      { l: 'Process', h: '#process' },
      { l: 'Engagement model', h: '#contact' },
      { l: 'Brief library', h: '#contact' },
    ],
  },
  {
    label: 'Channels',
    links: [
      { l: 'hello@ceballotech.com', h: 'mailto:hello@ceballotech.com' },
      { l: 'LinkedIn', h: '#' },
      { l: 'GitHub', h: '#' },
      { l: 'X / Twitter', h: '#' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/5 bg-ink-950">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-bg opacity-[0.08]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(189,160,84,0.18) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 pt-20 sm:px-8">
        <div className="grid gap-12 border-b border-white/8 pb-16 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Logo variant="stacked" className="!items-start" />
            <p className="max-w-md text-fluid-sm leading-relaxed text-slate-250/75">
              Architecting elite digital infrastructure for ambitious teams.
              Senior-only engineering, design, and AI delivered as a single
              accountable studio.
            </p>
            <div className="mt-2 flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-slate-450">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              On call · UTC+5:30
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            {COLUMNS.map((c) => (
              <div key={c.label} className="flex flex-col gap-4">
                <span className="font-mono text-[10px] uppercase tracking-ultra text-gold-100/85">
                  {c.label}
                </span>
                <ul className="flex flex-col gap-2.5">
                  {c.links.map((link) => (
                    <li key={link.l}>
                      <a
                        href={link.h}
                        className="text-fluid-sm text-slate-250/75 transition-colors hover:text-gold-100"
                      >
                        {link.l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative overflow-hidden py-10"
        >
          <div className="gold-text font-display text-[clamp(3rem,3vw+3rem,9rem)] font-semibold leading-[0.85] tracking-tighter">
            CEBALLO TECH
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950 to-transparent"
          />
        </motion.div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/8 py-6 font-mono text-[10px] uppercase tracking-wider text-slate-450 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Ceballo Tech — All systems engineered.</span>
          <div className="flex items-center gap-4">
            <span>v 1.0 · build {process.env.NODE_ENV}</span>
            <span className="h-1 w-1 rounded-full bg-gold-500/60" />
            <a href="#top" className="transition-colors hover:text-gold-100">
              ↑ Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
