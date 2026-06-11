'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitHeading } from '@/components/ui/SplitHeading';
import { cn } from '@/lib/cn';

const PROJECT_TYPES = [
  { id: 'web', label: 'Web Platform', meta: 'SSR · Edge · CMS' },
  { id: 'mobile', label: 'Mobile App', meta: 'iOS · Android · RN' },
  { id: 'enterprise', label: 'Enterprise System', meta: 'ERP · CRM · POS' },
  { id: 'ai', label: 'AI / Automation', meta: 'Agents · Pipelines' },
  { id: 'cloud', label: 'Cloud Infrastructure', meta: 'AWS · GCP · Edge' },
  { id: 'discovery', label: 'Discovery & Audit', meta: 'Architecture review' },
];

const BUDGETS = [
  { id: 'b1', label: '< $25K', meta: 'Pilot / MVP' },
  { id: 'b2', label: '$25K — $75K', meta: 'Vertical slice' },
  { id: 'b3', label: '$75K — $200K', meta: 'Full product' },
  { id: 'b4', label: '$200K +', meta: 'Multi-team build' },
];

const TIMELINES = [
  { id: 't1', label: 'Immediate', meta: 'Within 30 days' },
  { id: 't2', label: 'Next quarter', meta: '30 — 90 days' },
  { id: 't3', label: 'Strategic', meta: '90 + days' },
];

type Step = 0 | 1 | 2 | 3;

export function ArchitecturalCTA() {
  const [step, setStep] = useState<Step>(0);
  const [projectType, setProjectType] = useState<string | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  const [timeline, setTimeline] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const canAdvance = [
    !!projectType,
    !!budget,
    !!timeline && /\S+@\S+\.\S+/.test(email),
  ][step];

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
      setStep(3);
    }, 1200);
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-gradient-to-b from-ink-950 via-ink-800 to-ink-950 py-28 sm:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-bg opacity-20 mask-fade-b"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[80vh] w-[80vh] -translate-x-1/2 rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(189,160,84,0.22) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1300px] px-4 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel
            index="CT / 004"
            title="Architectural Accelerator"
            className="justify-center"
          />
          <SplitHeading
            as="h2"
            text="Next Architectural Milestone."
            splitBy="word"
            className="mt-6 justify-center font-display text-fluid-3xl font-medium leading-[1.05] tracking-tight text-slate-150 text-balance"
          />
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-fluid-base font-light leading-relaxed text-slate-250/80"
          >
            Initialize project scope parameters. Three calibrated steps,
            seventy seconds to a qualified scoping conversation with our
            principal engineering team.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-16 max-w-4xl overflow-hidden rounded-[32px] border border-gold-500/25 shadow-gold"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-px rounded-[32px] opacity-90"
            style={{
              background:
                'linear-gradient(135deg, rgba(189,160,84,0.45) 0%, rgba(7,12,24,0) 40%, rgba(7,12,24,0) 60%, rgba(189,160,84,0.35) 100%)',
              padding: 1,
              WebkitMask:
                'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />

          <div className="glass-strong relative rounded-[32px] p-6 sm:p-10">
            <StepHeader step={step} done={done} />

            <div className="relative mt-10 min-h-[320px]">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <StepShell key="s0" title="What are we engineering?">
                    <TogglePillGrid
                      options={PROJECT_TYPES}
                      value={projectType}
                      onChange={setProjectType}
                      columns="sm:grid-cols-2 lg:grid-cols-3"
                    />
                  </StepShell>
                )}
                {step === 1 && (
                  <StepShell key="s1" title="What is the engagement scope?">
                    <TogglePillGrid
                      options={BUDGETS}
                      value={budget}
                      onChange={setBudget}
                      columns="sm:grid-cols-2 lg:grid-cols-4"
                    />
                  </StepShell>
                )}
                {step === 2 && (
                  <StepShell key="s2" title="When should we begin?">
                    <TogglePillGrid
                      options={TIMELINES}
                      value={timeline}
                      onChange={setTimeline}
                      columns="sm:grid-cols-3"
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.15 }}
                      className="mt-8 flex flex-col gap-3"
                    >
                      <label className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-ultra text-gold-100/85">
                        <span className="h-px w-6 bg-gold-500/60" />
                        Where do we send the brief?
                      </label>
                      <input
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full rounded-2xl border border-white/10 bg-ink-950/60 px-5 py-4 font-display text-lg text-slate-150 outline-none transition-colors placeholder:text-slate-450 focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/20"
                      />
                    </motion.div>
                  </StepShell>
                )}
                {step === 3 && done && (
                  <SuccessState
                    email={email}
                    onReset={() => {
                      setStep(0);
                      setProjectType(null);
                      setBudget(null);
                      setTimeline(null);
                      setEmail('');
                      setDone(false);
                    }}
                  />
                )}
              </AnimatePresence>
            </div>

            {step < 3 && (
              <div className="mt-10 flex flex-col-reverse items-stretch justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1) as Step)}
                  disabled={step === 0}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider transition-colors',
                    step === 0
                      ? 'cursor-not-allowed text-slate-450/40'
                      : 'text-slate-250/80 hover:text-gold-100',
                  )}
                >
                  <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Back
                </button>

                {step < 2 ? (
                  <NextButton
                    disabled={!canAdvance}
                    onClick={() => setStep((s) => (s + 1) as Step)}
                  />
                ) : (
                  <SubmitButton
                    disabled={!canAdvance || submitting}
                    submitting={submitting}
                    onClick={handleSubmit}
                  />
                )}
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-12 flex max-w-3xl flex-col items-center gap-4 text-center text-fluid-xs text-slate-450 sm:flex-row sm:justify-between"
        >
          <span className="font-mono uppercase tracking-wider">
            ⟢ NDA available on request · response within 24h
          </span>
          <span className="font-mono uppercase tracking-wider">
            hello @ ceballotech · +91 · UTC+5:30
          </span>
        </motion.div>
      </div>
    </section>
  );
}

function StepHeader({ step, done }: { step: Step; done: boolean }) {
  const labels = ['Domain', 'Scope', 'Cadence', 'Confirmed'];
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-ultra text-gold-100/85">
        <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
        Scoping pipeline
      </div>
      <div className="flex items-center gap-2">
        {labels.map((l, i) => {
          const active = i === step;
          const past = i < step || (done && i === 3);
          return (
            <div key={l} className="flex items-center gap-2">
              <div
                className={cn(
                  'flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors',
                  active
                    ? 'border-gold-500/60 bg-gold-500/10 text-gold-100'
                    : past
                      ? 'border-gold-500/30 text-gold-100/70'
                      : 'border-white/8 text-slate-450',
                )}
              >
                <span className="font-mono text-[9px]">
                  0{i + 1}
                </span>
                <span>{l}</span>
                {past && <Check className="h-3 w-3" strokeWidth={2} />}
              </div>
              {i < labels.length - 1 && (
                <span
                  className={cn(
                    'h-px w-4 transition-colors',
                    past || active ? 'bg-gold-500/50' : 'bg-white/10',
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StepShell({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-6"
    >
      <h3 className="font-display text-fluid-2xl font-medium leading-tight tracking-tight text-slate-150">
        {title}
      </h3>
      {children}
    </motion.div>
  );
}

function TogglePillGrid({
  options,
  value,
  onChange,
  columns,
}: {
  options: { id: string; label: string; meta: string }[];
  value: string | null;
  onChange: (id: string) => void;
  columns: string;
}) {
  return (
    <div className={cn('grid gap-3 grid-cols-1', columns)}>
      {options.map((opt, i) => {
        const active = value === opt.id;
        return (
          <motion.button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: i * 0.04,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.985 }}
            className={cn(
              'group relative flex flex-col items-start gap-1.5 rounded-2xl border px-5 py-4 text-left transition-all duration-300',
              active
                ? 'border-gold-500/60 bg-gold-500/10 shadow-gold-soft'
                : 'border-white/8 bg-white/[0.02] hover:border-gold-500/30 hover:bg-white/[0.04]',
            )}
          >
            <span
              className={cn(
                'absolute right-4 top-4 grid h-5 w-5 place-items-center rounded-full border transition-colors',
                active
                  ? 'border-gold-500 bg-gold-500 text-ink-950'
                  : 'border-white/15 text-transparent',
              )}
            >
              <Check className="h-3 w-3" strokeWidth={2.5} />
            </span>
            <span
              className={cn(
                'text-fluid-base font-medium transition-colors',
                active ? 'text-gold-100' : 'text-slate-150',
              )}
            >
              {opt.label}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-450">
              {opt.meta}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

function NextButton({
  disabled,
  onClick,
}: {
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'group relative inline-flex items-center gap-3 self-start overflow-hidden rounded-full px-7 py-3.5 font-mono text-[10px] uppercase tracking-wider transition-all sm:self-auto',
        disabled
          ? 'cursor-not-allowed border border-white/10 bg-white/5 text-slate-450'
          : 'bg-gold-shine bg-[length:220%_220%] text-ink-950 animate-shine-pan hover:scale-[1.02]',
      )}
    >
      Continue
      <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
    </button>
  );
}

function SubmitButton({
  disabled,
  submitting,
  onClick,
}: {
  disabled: boolean;
  submitting: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'group relative inline-flex items-center gap-3 self-start overflow-hidden rounded-full px-8 py-4 font-mono text-xs uppercase tracking-wider transition-all sm:self-auto',
        disabled
          ? 'cursor-not-allowed border border-white/10 bg-white/5 text-slate-450'
          : 'bg-gold-shine bg-[length:220%_220%] text-ink-950 animate-shine-pan hover:scale-[1.02]',
      )}
    >
      {submitting ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
          Initializing
        </>
      ) : (
        <>
          Initialize Scope
          <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
        </>
      )}
    </button>
  );
}

function SuccessState({
  email,
  onReset,
}: {
  email: string;
  onReset: () => void;
}) {
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center gap-6 py-6 text-center"
    >
      <motion.div
        initial={{ scale: 0.7, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: 'spring',
          stiffness: 180,
          damping: 16,
          delay: 0.1,
        }}
        className="grid h-20 w-20 place-items-center rounded-full border border-gold-500/40 bg-gold-500/10 text-gold-300 shadow-gold"
      >
        <Check className="h-8 w-8" strokeWidth={1.75} />
      </motion.div>
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-fluid-2xl font-medium tracking-tight text-slate-150">
          Scope initialized.
        </h3>
        <p className="max-w-md text-fluid-sm text-slate-250/80">
          We&apos;ve queued your brief for review. A principal will reach
          you at <span className="text-gold-100">{email}</span> within the next 24 hours
          with a structured discovery proposal.
        </p>
      </div>
      <button
        type="button"
        onClick={onReset}
        className="font-mono text-[10px] uppercase tracking-wider text-slate-450 transition-colors hover:text-gold-100"
      >
        ⟲ Start a new scope
      </button>
    </motion.div>
  );
}
