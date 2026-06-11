'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';

type SplitHeadingProps = {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  stagger?: number;
  splitBy?: 'word' | 'char';
};

const easing = [0.16, 1, 0.3, 1] as const;

/**
 * Mask-split heading — each token rises from under an overflow-hidden bar.
 * Animates once when the element enters the viewport.
 */
export function SplitHeading({
  text,
  as = 'h2',
  className,
  delay = 0,
  stagger = 0.045,
  splitBy = 'word',
}: SplitHeadingProps) {
  const Tag = motion[as];
  const reduce = useReducedMotion();
  const tokens = splitBy === 'word' ? text.split(/(\s+)/) : Array.from(text);

  return (
    <Tag
      className={cn('flex flex-wrap', className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      transition={{ staggerChildren: reduce ? 0 : stagger, delayChildren: delay }}
      variants={{
        hidden: {},
        show: {},
      }}
    >
      {tokens.map((token, i) => {
        if (token.trim() === '') {
          return (
            <span key={i} aria-hidden className="inline-block">
              &nbsp;
            </span>
          );
        }
        return (
          <span
            key={i}
            className="inline-block overflow-hidden align-bottom pb-[0.12em]"
            style={{ lineHeight: 1.05 }}
          >
            <motion.span
              className="inline-block gpu"
              variants={{
                hidden: { y: '110%', opacity: 0 },
                show: {
                  y: '0%',
                  opacity: 1,
                  transition: { duration: reduce ? 0 : 0.85, ease: easing },
                },
              }}
            >
              {token}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
