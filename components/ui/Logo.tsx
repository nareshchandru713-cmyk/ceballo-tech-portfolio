import { cn } from '@/lib/cn';

type LogoProps = {
  variant?: 'lockup' | 'mark' | 'stacked';
  className?: string;
};

/**
 * Ceballo Tech brand mark — two interlocking circuit-frame squares with
 * an arrow tip, rendered in champagne gold with a metallic gradient sweep.
 */
export function Logo({ variant = 'lockup', className }: LogoProps) {
  if (variant === 'mark') {
    return <LogoMark className={className} />;
  }
  if (variant === 'stacked') {
    return (
      <div className={cn('flex flex-col items-center gap-3', className)}>
        <LogoMark className="h-20 w-20" />
        <div className="flex flex-col items-center leading-none">
          <span className="gold-text font-display text-3xl font-black tracking-[0.18em]">
            CEBALLO
          </span>
          <span className="mt-1 text-xs font-semibold tracking-[0.55em] text-gold-500">
            TECH
          </span>
        </div>
      </div>
    );
  }
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <LogoMark className="h-10 w-10 shrink-0" />
      <div className="flex flex-col leading-none">
        <span className="gold-text font-display text-lg font-black tracking-[0.16em]">
          CEBALLO
        </span>
        <span className="mt-[3px] text-[9px] font-semibold tracking-[0.45em] text-gold-500/90">
          TECH
        </span>
      </div>
    </div>
  );
}

function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('text-gold-500', className)}
      aria-label="Ceballo Tech"
      role="img"
    >
      <defs>
        <linearGradient id="ct-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F1E2A6" />
          <stop offset="35%" stopColor="#D4AF37" />
          <stop offset="65%" stopColor="#bda054" />
          <stop offset="100%" stopColor="#7A6230" />
        </linearGradient>
        <linearGradient id="ct-gold-soft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E7CF7C" />
          <stop offset="100%" stopColor="#9B7F3B" />
        </linearGradient>
        <filter id="ct-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>

      <g filter="url(#ct-glow)" opacity="0.55">
        <rect
          x="20"
          y="20"
          width="48"
          height="48"
          rx="2"
          fill="none"
          stroke="url(#ct-gold-soft)"
          strokeWidth="3.5"
        />
        <rect
          x="32"
          y="32"
          width="48"
          height="48"
          rx="2"
          fill="none"
          stroke="url(#ct-gold-soft)"
          strokeWidth="3.5"
        />
      </g>

      <g fill="none" stroke="url(#ct-gold)" strokeWidth="2.6" strokeLinejoin="miter">
        <rect x="20" y="20" width="48" height="48" rx="1.5" />
        <rect x="32" y="32" width="48" height="48" rx="1.5" />
      </g>

      <g fill="url(#ct-gold)">
        <circle cx="20" cy="20" r="2.4" />
        <circle cx="68" cy="20" r="2.4" />
        <circle cx="20" cy="68" r="2.4" />
        <circle cx="32" cy="80" r="2.4" />
        <circle cx="80" cy="32" r="2.4" />
        <circle cx="80" cy="80" r="2.4" />
        <circle cx="44" cy="44" r="1.8" opacity="0.85" />
        <circle cx="56" cy="56" r="1.8" opacity="0.85" />
      </g>

      <g stroke="url(#ct-gold)" strokeWidth="1.6" strokeLinecap="round">
        <line x1="44" y1="20" x2="44" y2="32" />
        <line x1="56" y1="20" x2="56" y2="32" />
        <line x1="20" y1="44" x2="32" y2="44" />
        <line x1="20" y1="56" x2="32" y2="56" />
        <line x1="68" y1="44" x2="80" y2="44" />
        <line x1="68" y1="56" x2="80" y2="56" />
        <line x1="44" y1="68" x2="44" y2="80" />
        <line x1="56" y1="68" x2="56" y2="80" />
      </g>

      <g transform="translate(68 20)">
        <line
          x1="0"
          y1="0"
          x2="18"
          y2="-18"
          stroke="url(#ct-gold)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M 18 -18 L 12 -18 M 18 -18 L 18 -12"
          stroke="url(#ct-gold)"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}
