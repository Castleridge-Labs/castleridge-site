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
  title: 'Castleridge — Software for the things people do again and again.',
  description:
    'Castleridge Labs builds focused software products that turn repeated work into reliable systems.',
  openGraph: {
    title: 'Castleridge',
    description: 'Software for the things people do again and again.',
    siteName: 'Castleridge',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Castleridge',
    description: 'Software for the things people do again and again.',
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
