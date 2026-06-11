'use client';

import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { Compass, PenTool, Cog, Rocket } from 'lucide-react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitHeading } from '@/components/ui/SplitHeading';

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
  const containerRef = useRef<HTMLDivElement>(null);

  // Self-correcting runway: 1px of vertical scroll per 1px of horizontal
  // travel, so the pin distance always equals the exact width of the three
  // off-screen panels. Re-measured on every resize; null until mounted
  // (the CSS 250vh fallback covers SSR and pre-measurement frames).
  const [trackHeight, setTrackHeight] = useState<number | null>(null);

  // On viewports below lg, horizontal pinning fights native touch scroll —
  // bypass the tracking math entirely and stack the panels in normal flow.
  const [isStacked, setIsStacked] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const measure = () => {
      setIsStacked(mq.matches);
      setTrackHeight(
        window.innerHeight + window.innerWidth * (PHASES.length - 1),
      );
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    mq.addEventListener('change', measure);
    return () => {
      window.removeEventListener('resize', measure);
      mq.removeEventListener('change', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Direct 1:1 scroll coupling — Lenis already supplies the inertia, so a
  // spring here would only add lag between scroll input and translation.
  // clamp keeps the track inside [0%, -75%] even if scroll math ever
  // reports progress outside [0, 1], so panels can never strand off-screen.
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-75%'], {
    clamp: true,
  });

  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'], {
    clamp: true,
  });

  if (isStacked) {
    return (
      <section id="process" ref={containerRef} className="relative bg-ink-900">
        <div className="relative flex flex-col overflow-hidden bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950 pb-24">
          <TimelineBackdrop />
          <TimelineHeader />
          <ProgressBar progressWidth={progressWidth} />

          <div className="relative z-10 mt-12 flex flex-col gap-16">
            {PHASES.map((p, i) => (
              <PhasePanel
                key={p.n}
                phase={p}
                index={i}
                total={PHASES.length}
                stacked
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative bg-ink-900"
      style={{ height: trackHeight ?? '250vh' }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950">
        <TimelineBackdrop />
        <TimelineHeader />
        <ProgressBar progressWidth={progressWidth} />

        <div className="relative z-10 mt-8 flex-1 overflow-hidden">
          <motion.div
            style={{ x }}
            className="flex h-full gpu"
          >
            {PHASES.map((p, i) => (
              <PhasePanel key={p.n} phase={p} index={i} total={PHASES.length} />
            ))}
          </motion.div>
        </div>

        <ScrollCue />
      </div>
    </section>
  );
}

function TimelineBackdrop() {
  return (
    <>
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
    </>
  );
}

function TimelineHeader() {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-4 pt-28 sm:px-8 sm:pt-32">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <SectionLabel index="CT / 003" title="Operational Strategy" />
          <SplitHeading
            as="h2"
            text="The four-phase execution framework."
            splitBy="word"
            className="mt-6 font-display text-fluid-2xl font-medium leading-tight tracking-tight text-slate-150 text-balance sm:text-fluid-3xl"
          />
        </div>
        <p className="max-w-sm text-fluid-sm leading-relaxed text-slate-250/75 md:text-right">
          A disciplined system that compresses risk, accelerates clarity,
          and ships production-grade software on a predictable cadence.
        </p>
      </div>
    </div>
  );
}

function ProgressBar({ progressWidth }: { progressWidth: MotionValue<string> }) {
  return (
    <div className="relative z-10 mx-auto mt-10 flex w-full max-w-[1400px] items-center gap-6 px-4 sm:px-8">
      <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-gold-100/85">
        <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
        Phase Progress
      </div>
      <div className="relative h-px flex-1 overflow-hidden bg-white/10">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gold-shine bg-[length:220%_220%] animate-shine-pan"
          style={{ width: progressWidth }}
        />
      </div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-450">
        04 stages
      </div>
    </div>
  );
}

function ScrollCue() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4"
    >
      <div className="relative h-px w-16 overflow-hidden bg-white/10">
        <motion.span
          className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-transparent via-gold-300/90 to-transparent"
          animate={{ x: [-32, 64] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="flex h-9 w-6 items-start justify-center rounded-full border border-gold-500/50 pt-1.5">
        <motion.span
          className="h-1.5 w-1 rounded-full bg-gold-300"
          animate={{ y: [0, 10, 0], opacity: [1, 0.25, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative h-px w-16 overflow-hidden bg-white/10">
        <motion.span
          className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-transparent via-gold-300/90 to-transparent"
          animate={{ x: [-32, 64] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.9,
          }}
        />
      </div>
    </div>
  );
}

function PhasePanel({
  phase,
  index,
  total,
  stacked = false,
}: {
  phase: (typeof PHASES)[number];
  index: number;
  total: number;
  stacked?: boolean;
}) {
  const Icon = phase.icon;
  return (
    <div
      className={
        stacked
          ? 'relative flex w-full items-center justify-center px-4 sm:px-12 lg:px-24'
          : 'relative flex h-full w-screen shrink-0 items-center justify-center px-4 pb-14 sm:px-12 lg:px-24'
      }
    >
      <div className="relative grid w-full max-w-5xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-sm uppercase tracking-wider text-gold-300">
              {phase.n}
            </span>
            <span className="h-px w-16 gold-divider" />
            <span className="font-mono text-[10px] uppercase tracking-ultra text-slate-450">
              {phase.sub}
            </span>
          </div>
          <h3 className="mt-4 font-display text-[clamp(2.5rem,1.6rem+3vw,4.5rem)] font-medium leading-[1.02] tracking-tight text-slate-150">
            {phase.title}
          </h3>
          <p className="mt-6 max-w-lg text-fluid-base font-light leading-relaxed text-slate-250/80">
            {phase.body}
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="glass-strong relative overflow-hidden rounded-3xl border border-gold-500/15 p-8 shadow-glass">
            <div className="flex items-center justify-between border-b border-white/5 pb-5">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold-500/30 bg-gold-500/5 text-gold-300">
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-ultra text-slate-450">
                Phase {index + 1} of {total}
              </span>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {phase.deliverables.map((d, i) => (
                <motion.li
                  key={d}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: '-15% 0px -15% 0px' }}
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

          <div className="mt-6 flex items-center gap-3">
            {Array.from({ length: total }).map((_, i) => (
              <span
                key={i}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  i <= index ? 'bg-gold-500' : 'bg-white/10'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
