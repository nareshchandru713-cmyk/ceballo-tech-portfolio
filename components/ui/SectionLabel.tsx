'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

type SectionLabelProps = {
  index: string;
  title: string;
  className?: string;
};

export function SectionLabel({ index, title, className }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'flex items-center gap-4 text-fluid-xs uppercase tracking-ultra text-gold-500',
        className,
      )}
    >
      <span className="font-mono text-[10px] text-gold-500/70">{index}</span>
      <span className="h-px w-10 bg-gradient-to-r from-gold-500/70 to-transparent" />
      <span className="font-medium">{title}</span>
    </motion.div>
  );
}
