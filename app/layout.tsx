import type { Metadata, Viewport } from 'next';
import { Inter, Fraunces, JetBrains_Mono } from 'next/font/google';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { CursorAura } from '@/components/layout/CursorAura';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz', 'SOFT'],
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ceballo Tech — Architecting Elite Digital Infrastructure',
  description:
    'Ceballo Tech is a premier software engineering and digital transformation studio engineering high-performance software, beautiful user interfaces, and automated workflows.',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml', sizes: 'any' }],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: 'Ceballo Tech — Architecting Elite Digital Infrastructure',
    description:
      'High-performance software, beautiful user interfaces, and automated workflows for elite brands.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#030712',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-ink-950 font-sans text-slate-150 antialiased">
        <SmoothScroll>
          <CursorAura />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
