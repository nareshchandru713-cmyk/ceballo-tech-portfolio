'use client';

import { useRef } from 'react';
import { useMotionValue, useSpring, useTransform } from 'framer-motion';

type TiltOptions = {
  max?: number; // max tilt in deg
  scale?: number;
  stiffness?: number;
  damping?: number;
};

/**
 * Pointer-based 3D tilt — pass the returned style onto a motion.div, and
 * call the bound handlers on the element you want to be sensitive to mouse.
 */
export function useTilt({
  max = 8,
  scale = 1.02,
  stiffness = 200,
  damping = 20,
}: TiltOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness, damping });
  const sy = useSpring(my, { stiffness, damping });

  const rotateX = useTransform(sy, [-0.5, 0.5], [max, -max]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-max, max]);
  const scaleSpring = useSpring(1, { stiffness, damping });

  const handlers = {
    onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      mx.set(nx);
      my.set(ny);
    },
    onMouseEnter: () => scaleSpring.set(scale),
    onMouseLeave: () => {
      mx.set(0);
      my.set(0);
      scaleSpring.set(1);
    },
  };

  return { ref, rotateX, rotateY, scale: scaleSpring, handlers };
}
