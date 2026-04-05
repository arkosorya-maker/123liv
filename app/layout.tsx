import type { Metadata } from 'next';
import { Outfit, Inter } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Kurd 24 | Your Facebook Page. Running Itself.',
  description: 'AI-powered Facebook Page automation tool that automatically replies to comments, likes comments, and sends Messenger DMs.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} dark`}>
      <body className="antialiased relative bg-kurd-bg text-kurd-text selection:bg-kurd-red/30">
        <div className="fixed inset-0 z-[-1] bg-noise"></div>
        {children}
      </body>
    </html>
  );
}
