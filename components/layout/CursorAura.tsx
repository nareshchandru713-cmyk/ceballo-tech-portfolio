'use client';

import { useEffect, useRef } from 'react';

/**
 * A soft champagne-gold light that follows the cursor.
 * Pure CSS transform updates, throttled via rAF — does not trigger React renders.
 */
export function CursorAura() {
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = auraRef.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const tick = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      el.style.transform = `translate3d(${cx - 320}px, ${cy - 320}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={auraRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 h-[640px] w-[640px] gpu"
      style={{
        background:
          'radial-gradient(circle at center, rgba(189,160,84,0.10) 0%, rgba(189,160,84,0.04) 30%, transparent 65%)',
        mixBlendMode: 'screen',
      }}
    />
  );
}
