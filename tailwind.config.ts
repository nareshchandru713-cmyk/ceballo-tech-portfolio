import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#030712',
          900: '#070C18',
          800: '#0B132B',
          700: '#101a36',
          600: '#1a2a40',
        },
        gold: {
          50: '#FBF4DA',
          100: '#F1E2A6',
          200: '#E7CF7C',
          300: '#D4AF37',
          400: '#C99E48',
          500: '#bda054',
          600: '#9B7F3B',
          700: '#7A6230',
        },
        slate: {
          150: '#E2E8F0',
          250: '#CBD5E0',
          350: '#A0AEC0',
          450: '#718096',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'fluid-xs': 'clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)',
        'fluid-sm': 'clamp(0.875rem, 0.8rem + 0.3vw, 1rem)',
        'fluid-base': 'clamp(1rem, 0.9rem + 0.4vw, 1.125rem)',
        'fluid-lg': 'clamp(1.125rem, 1rem + 0.5vw, 1.375rem)',
        'fluid-xl': 'clamp(1.5rem, 1.2rem + 1.2vw, 2rem)',
        'fluid-2xl': 'clamp(2rem, 1.5rem + 2vw, 3rem)',
        'fluid-3xl': 'clamp(2.5rem, 1.8rem + 3vw, 4.5rem)',
        'fluid-4xl': 'clamp(3rem, 2rem + 5vw, 7rem)',
        'fluid-hero': 'clamp(3.5rem, 2.2rem + 7vw, 10.5rem)',
      },
      letterSpacing: {
        ultra: '0.32em',
        wider: '0.18em',
      },
      backgroundImage: {
        'gold-shine':
          'linear-gradient(120deg, #bda054 0%, #F1E2A6 30%, #D4AF37 55%, #7A6230 75%, #E7CF7C 100%)',
        'gold-soft':
          'linear-gradient(180deg, rgba(189,160,84,0.95) 0%, rgba(212,175,55,0.85) 100%)',
        'ink-radial':
          'radial-gradient(ellipse at top, #101a36 0%, #0B132B 35%, #030712 100%)',
        'noise':
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.74 0 0 0 0 0.62 0 0 0 0 0.33 0 0 0 0.18 0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")",
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(189,160,84,0.25), 0 20px 60px -20px rgba(189,160,84,0.35)',
        'gold-soft': '0 10px 40px -10px rgba(189,160,84,0.4)',
        glass: '0 30px 80px -30px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      animation: {
        'shine-pan': 'shine-pan 6s linear infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
        'float-slow': 'float-slow 12s ease-in-out infinite',
        'spin-slow': 'spin 30s linear infinite',
        'grid-pan': 'grid-pan 18s linear infinite',
      },
      keyframes: {
        'shine-pan': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.7' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-12px,0)' },
        },
        'grid-pan': {
          '0%': { transform: 'translate3d(0,0,0)' },
          '100%': { transform: 'translate3d(-60px,-60px,0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
