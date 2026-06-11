'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type BentoCardProps = {
  className?: string;
  children: ReactNode;
  index?: number;
};

export function BentoCard({ className, children, index = 0 }: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.08,
      }}
      className={cn(
        'group relative overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-br from-ink-700/60 via-ink-800/80 to-ink-900/90 p-7 shadow-glass transition-all duration-500 hover:border-gold-500/40 hover:shadow-gold sm:p-9',
        className,
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(circle at 30% 0%, rgba(189,160,84,0.18) 0%, transparent 55%)',
        }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-px -z-10 rounded-3xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60"
        style={{
          background:
            'linear-gradient(120deg, rgba(189,160,84,0.4), rgba(212,175,55,0.2), rgba(189,160,84,0.4))',
        }}
      />
      {children}
    </motion.div>
  );
}

export function BentoHeader({
  eyebrow,
  title,
  className,
}: {
  eyebrow: string;
  title: string;
  className?: string;
}) {
  return (
    <header className={cn('flex flex-col gap-3', className)}>
      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold-500/20 bg-gold-500/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-gold-100/85">
        {eyebrow}
      </span>
      <h3 className="font-display text-fluid-2xl font-medium leading-tight tracking-tight text-slate-150">
        {title}
      </h3>
    </header>
  );
}
