'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { MagneticWrap } from './MagneticWrap';
import { cn } from '@/lib/cn';

type GoldButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'solid' | 'outline';
  icon?: boolean;
};

const sizes = {
  sm: 'px-5 py-2.5 text-xs',
  md: 'px-7 py-3.5 text-sm',
  lg: 'px-10 py-5 text-base',
};

export function GoldButton({
  children,
  href,
  onClick,
  className,
  size = 'md',
  variant = 'solid',
  icon = true,
}: GoldButtonProps) {
  const inner = (
    <motion.span
      className={cn(
        'relative inline-flex items-center gap-3 overflow-hidden rounded-full font-medium uppercase tracking-wider transition-colors',
        sizes[size],
        variant === 'solid'
          ? 'text-ink-950'
          : 'text-gold-100 hover:text-ink-950',
        className,
      )}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
    >
      <span
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 rounded-full',
          variant === 'solid'
            ? 'bg-gold-shine bg-[length:220%_220%] animate-shine-pan'
            : 'bg-transparent',
        )}
      />
      <span
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 rounded-full border',
          variant === 'solid'
            ? 'border-gold-200/40'
            : 'border-gold-500/40 group-hover:border-gold-500/80',
        )}
      />
      {variant === 'outline' && (
        <span className="pointer-events-none absolute inset-0 -z-20 rounded-full bg-gold-shine bg-[length:220%_220%] opacity-0 transition-opacity duration-500 hover:opacity-100 group-hover:opacity-100" />
      )}
      <span className="relative z-10 whitespace-nowrap">{children}</span>
      {icon && (
        <ArrowUpRight
          className="relative z-10 h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
        />
      )}
    </motion.span>
  );

  const wrapped = (
    <MagneticWrap className="group" strength={0.25} radius={120}>
      {inner}
    </MagneticWrap>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {wrapped}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className="inline-block">
      {wrapped}
    </button>
  );
}
