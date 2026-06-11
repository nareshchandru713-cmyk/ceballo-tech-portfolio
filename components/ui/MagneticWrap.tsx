'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useMagnetic } from '@/hooks/useMagnetic';
import { cn } from '@/lib/cn';

type MagneticWrapProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
  radius?: number;
};

export function MagneticWrap({
  children,
  className,
  strength = 0.35,
  radius = 140,
}: MagneticWrapProps) {
  const { ref, x, y } = useMagnetic({ strength, radius });
  return (
    <motion.div
      ref={ref}
      className={cn('inline-block gpu', className)}
      style={{ x, y }}
    >
      {children}
    </motion.div>
  );
}
