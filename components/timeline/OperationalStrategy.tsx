'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, PenTool, Cog, Rocket } from 'lucide-react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitHeading } from '@/components/ui/SplitHeading';
import { cn } from '@/lib/cn';

const PHASES = [
  {
    n: '01',
    title: 'Discover & Scope',
    sub: 'Blueprinting',
    icon: Compass,
    body: 'Strategic alignment, technical discovery, and architectural blueprinting. We map every business constraint into engineering deliverables before a single line of code is written.',
    deliverables: [
      'Stakeholder interviews',
      'Architecture sketches',
      'Risk & cost ledger',
      'Signed-off scope SOW',
    ],
  },
  {
    n: '02',
    title: 'UI/UX Blueprint',
    sub: 'Visual mapping',
    icon: PenTool,
    body: 'Information architecture, journey mapping, and interactive prototypes. Every screen is pressure-tested for conversion, accessibility, and motion fidelity before development opens.',
    deliverables: [
      'User journeys & flows',
      'Lo-fi → hi-fi prototypes',
      'Motion specification',
      'Design system handoff',
    ],
  },
  {
    n: '03',
    title: 'Agile Build',
    sub: 'High-velocity sprints',
    icon: Cog,
    body: 'Two-week sprints, CI on every commit, demos every Friday. Quality gates, code review, and observability are not afterthoughts — they ship with each release.',
    deliverables: [
      'Sprint demos',
      'Type-safe APIs',
      'CI/CD pipelines',
      'Automated test coverage',
    ],
  },
  {
    n: '04',
    title: 'Launch & Support',
    sub: 'Cloud optimization',
    icon: Rocket,
    body: 'Zero-downtime deploys, observability dashboards, and a 24/7 reliability rota. We instrument, monitor, and continuously refine in production — long after launch day.',
    deliverables: [
      'Cloud deployment',
      'Dashboards & alerts',
      'SLA-backed support',
      'Quarterly roadmap',
    ],
  },
];

export function OperationalStrategy() {
  const [activePhase, setActivePhase] = useState(1);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Lighting system: a card becomes the active phase when it crosses the
  // center band of the viewport. rootMargin trims the viewport to a thin
  // horizontal strip around its middle, so exactly one card wins at a time.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const phase = Number((entry.target as HTMLElement).dataset.phase);
            if (!Number.isNaN(phase)) setActivePhase(phase);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 },
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // No overflow-hidden on this section: any overflowing ancestor between a
  // sticky element and the viewport silently disables position:sticky.
  return (
    <section
      id="process"
      className="relative isolate bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-bg opacity-[0.12]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-950 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 py-28 sm:px-8 sm:py-36">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex h-fit flex-col gap-8 lg:sticky lg:top-24">
              <div>
                <SectionLabel index="CT / 003" title="Operational Strategy" />
                <SplitHeading
                  as="h2"
                  text="The four-phase execution framework."
                  splitBy="word"
                  className="mt-6 font-display text-fluid-2xl font-medium leading-tight tracking-tight text-slate-150 text-balance sm:text-fluid-3xl"
                />
                <p className="mt-6 max-w-sm text-fluid-sm leading-relaxed text-slate-250/75">
                  A disciplined system that compresses risk, accelerates
                  clarity, and ships production-grade software on a
                  predictable cadence.
                </p>
              </div>

              <ControlBoard active={activePhase} />
            </div>
          </div>

          <div className="flex flex-col gap-16 pb-24 lg:col-span-7">
            {PHASES.map((phase, i) => (
              <div
                key={phase.n}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                data-phase={i + 1}
              >
                <PhaseCard
                  phase={phase}
                  index={i}
                  total={PHASES.length}
                  active={activePhase === i + 1}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ControlBoard({ active }: { active: number }) {
  return (
    <div className="glass-strong relative overflow-hidden rounded-3xl border border-gold-500/15 p-6 shadow-glass">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <span className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-gold-100/85">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
          Phase Control Board
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-450">
          04 stages
        </span>
      </div>

      <div className="mt-5 flex items-end justify-between">
        <div className="font-display text-5xl font-medium leading-none">
          <span className="gold-text">0{active}</span>
          <span className="text-slate-450/60"> / 04</span>
        </div>
        <div className="text-right">
          <div className="text-fluid-sm font-medium text-slate-150">
            {PHASES[active - 1].title}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-ultra text-slate-450">
            {PHASES[active - 1].sub}
          </div>
        </div>
      </div>

      <div className="relative mt-5 h-px overflow-hidden bg-white/10">
        <div
          className="absolute inset-y-0 left-0 bg-gold-shine bg-[length:220%_220%] animate-shine-pan transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ width: `${(active / PHASES.length) * 100}%` }}
        />
      </div>

      <ul className="mt-5 flex flex-col gap-1.5">
        {PHASES.map((p, i) => {
          const isActive = active === i + 1;
          const isPast = active > i + 1;
          const Icon = p.icon;
          return (
            <li
              key={p.n}
              className={cn(
                'flex items-center gap-3 rounded-xl border px-4 py-2.5 transition-all duration-500',
                isActive
                  ? 'border-gold-500/40 bg-gold-500/10'
                  : 'border-white/5 bg-white/[0.02]',
              )}
            >
              <span
                className={cn(
                  'grid h-7 w-7 shrink-0 place-items-center rounded-lg border transition-colors duration-500',
                  isActive || isPast
                    ? 'border-gold-500/40 bg-gold-500/10 text-gold-300'
                    : 'border-white/10 text-slate-450',
                )}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
              <span
                className={cn(
                  'flex-1 text-fluid-xs transition-colors duration-500',
                  isActive ? 'text-gold-100' : 'text-slate-250/70',
                )}
              >
                {p.title}
              </span>
              <span
                className={cn(
                  'font-mono text-[10px] transition-colors duration-500',
                  isActive || isPast ? 'text-gold-300' : 'text-slate-450/60',
                )}
              >
                {isPast ? '✓' : p.n}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function PhaseCard({
  phase,
  index,
  total,
  active,
}: {
  phase: (typeof PHASES)[number];
  index: number;
  total: number;
  active: boolean;
}) {
  const Icon = phase.icon;
  return (
    <div
      className={cn(
        'transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
        active ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-40',
      )}
    >
      <div
        className={cn(
          'glass-strong relative overflow-hidden rounded-3xl border p-8 transition-all duration-700',
          active
            ? 'border-gold-500/40 shadow-gold'
            : 'border-gold-500/10 shadow-glass',
        )}
      >
        <div
          className={cn(
            'transition-all duration-700',
            active ? 'blur-0' : 'blur-[1px]',
          )}
        >
          <div className="flex items-center justify-between border-b border-white/5 pb-5">
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm uppercase tracking-wider text-gold-300">
                {phase.n}
              </span>
              <span className="h-px w-16 gold-divider" />
              <span className="font-mono text-[10px] uppercase tracking-ultra text-slate-450">
                {phase.sub}
              </span>
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold-500/30 bg-gold-500/5 text-gold-300">
              <Icon className="h-5 w-5" strokeWidth={1.5} />
            </span>
          </div>

          <h3 className="mt-6 font-display text-[clamp(2rem,1.4rem+2vw,3.25rem)] font-medium leading-[1.05] tracking-tight text-slate-150">
            {phase.title}
          </h3>
          <p className="mt-4 max-w-xl text-fluid-base font-light leading-relaxed text-slate-250/80">
            {phase.body}
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {phase.deliverables.map((d, i) => (
              <motion.li
                key={d}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 + i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group/item flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 transition-colors hover:border-gold-500/30"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                <span className="text-fluid-sm text-slate-250/85">{d}</span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-7 flex items-center justify-between border-t border-white/5 pt-5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-gold-100/70">
              ⟢ Output handoff
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-450">
              next : {index < total - 1 ? PHASES[index + 1].title : 'production'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
