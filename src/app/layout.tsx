import type { Metadata } from 'next';
import { Playfair_Display, DM_Mono } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://castleridge-site.pages.dev'),
  title: 'Castleridge Labs — AI research and software studio.',
  description:
    'Castleridge Labs researches recurring work by building focused software products around it.',
  openGraph: {
    title: 'Castleridge Labs',
    description: 'AI research and software studio.',
    siteName: 'Castleridge Labs',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Castleridge Labs — AI research and software studio.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Castleridge Labs',
    description: 'AI research and software studio.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
