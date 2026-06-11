'use client';

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { useRef, useState } from 'react';
import { MagneticWrap } from '@/components/ui/MagneticWrap';

export function HeroBadge() {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLAnchorElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 18 });
  const sy = useSpring(py, { stiffness: 120, damping: 18 });
  const glare = useMotionTemplate`radial-gradient(circle at calc(50% + ${sx}px) calc(50% + ${sy}px), rgba(255,240,200,0.55) 0%, rgba(189,160,84,0.18) 28%, transparent 60%)`;

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    px.set(nx * rect.width);
    py.set(ny * rect.height);
  };
  const handleLeave = () => {
    px.set(0);
    py.set(0);
    setHovered(false);
  };

  return (
    <MagneticWrap strength={0.18} radius={220}>
      <motion.a
        ref={ref}
        href="#contact"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        onMouseMove={handleMove}
        initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 1.4 }}
        className="group relative grid h-[230px] w-[230px] place-items-center gpu sm:h-[260px] sm:w-[260px]"
      >
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-gold-500/10 blur-2xl"
          animate={{ scale: hovered ? 1.25 : 1, opacity: hovered ? 0.9 : 0.4 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />

        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full border border-gold-500/40"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, rgba(189,160,84,0.4) 60deg, transparent 120deg, transparent 240deg, rgba(189,160,84,0.25) 300deg, transparent 360deg)',
            maskImage:
              'radial-gradient(circle, transparent 60%, black 60.5%, black 100%)',
            WebkitMaskImage:
              'radial-gradient(circle, transparent 60%, black 60.5%, black 100%)',
          }}
        />

        <motion.span
          aria-hidden
          className="absolute inset-3 rounded-full border border-gold-500/15"
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        />

        <motion.div
          animate={{
            borderRadius: hovered ? '38% 62% 56% 44% / 48% 44% 56% 52%' : '50%',
            scale: hovered ? 1.05 : 1,
          }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass-strong relative grid h-[150px] w-[150px] place-items-center overflow-hidden border border-gold-500/30 shadow-gold sm:h-[170px] sm:w-[170px]"
        >
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background: glare,
              opacity: hovered ? 1 : 0.6,
              mixBlendMode: 'screen',
            }}
          />

          <span className="relative z-10 flex flex-col items-center text-center">
            <span className="font-mono text-[9px] uppercase tracking-ultra text-gold-100/80">
              Begin
            </span>
            <span className="mt-1 font-display text-lg font-semibold text-gold-100">
              Initialize
            </span>
            <span className="-mt-0.5 font-display text-lg font-semibold text-gold-100">
              Scope
            </span>
            <span className="mt-1.5 h-px w-8 bg-gold-500/60" />
            <span className="mt-1.5 font-mono text-[9px] uppercase tracking-wider text-gold-100/70">
              CT / 2026
            </span>
          </span>
        </motion.div>
      </motion.a>
    </MagneticWrap>
  );
}
