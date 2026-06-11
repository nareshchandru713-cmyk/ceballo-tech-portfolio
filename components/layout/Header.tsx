'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Logo } from '@/components/ui/Logo';
import { MagneticWrap } from '@/components/ui/MagneticWrap';
import { GoldButton } from '@/components/ui/GoldButton';
import { cn } from '@/lib/cn';

const NAV = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Process', href: '#process' },
  { label: 'Studio', href: '#studio' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const lineWidth = useTransform(scrollY, [0, 800], ['0%', '100%']);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'pt-3' : 'pt-6',
      )}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div
          className={cn(
            'flex items-center justify-between gap-6 rounded-full px-4 py-3 transition-all duration-500 sm:px-6',
            scrolled ? 'glass-strong shadow-glass' : 'glass',
          )}
        >
          <a href="#top" className="flex items-center gap-2">
            <Logo />
          </a>

          <nav className="hidden items-center gap-2 md:flex">
            {NAV.map((item) => (
              <MagneticWrap key={item.href} strength={0.2} radius={90}>
                <a
                  href={item.href}
                  className="group relative rounded-full px-4 py-2 text-fluid-xs uppercase tracking-wider text-slate-250/85 transition-colors hover:text-gold-100"
                >
                  <span className="relative z-10">{item.label}</span>
                  <span className="pointer-events-none absolute inset-0 -z-0 rounded-full bg-gold-500/0 transition-colors duration-500 group-hover:bg-gold-500/5" />
                </a>
              </MagneticWrap>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden h-8 items-center gap-2 border-l border-white/10 pl-4 font-mono text-[10px] uppercase tracking-wider text-slate-450 lg:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              Accepting Q4 Engagements
            </div>
            <GoldButton href="#contact" size="sm">
              Initialize
            </GoldButton>
          </div>
        </div>

        <div className="relative mx-6 mt-1 h-px overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-transparent via-gold-500/60 to-transparent"
            style={{ width: lineWidth }}
          />
        </div>
      </div>
    </motion.header>
  );
}
