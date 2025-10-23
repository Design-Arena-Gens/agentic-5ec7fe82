import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-poppins', display: 'swap' });

export const metadata: Metadata = {
  title: 'Aurora Sounds — Spotify Inspired Experience',
  description: 'Immerse yourself in a Spotify inspired music experience with fluid animations and curated playlists.',
  keywords: ['Spotify UI', 'Music Player', 'Animated Interface', 'React', 'Next.js'],
  openGraph: {
    title: 'Aurora Sounds — Spotify Inspired Experience',
    description: 'A fluid, animated Spotify-style music interface crafted with Next.js.',
    type: 'website',
    url: 'https://agentic-5ec7fe82.vercel.app/'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aurora Sounds — Spotify Inspired Experience',
    description: 'Dive into a Spotify inspired experience with flowing animations and curated playlists.'
  }
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
