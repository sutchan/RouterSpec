// Filename: app/layout.tsx
// Version: v0.6.0

import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { ComparisonProvider } from '@/context/comparison-context';
import { TranslationProvider } from '@/context/translation-context';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ComparisonBar } from '@/components/comparison-bar';

export const metadata: Metadata = {
  title: 'RouterSpec',
  description: 'Router hardware parameter query and comparison tool',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-200 flex flex-col">
        <TranslationProvider>
          <ComparisonProvider>
            <Header />
            <main className="container mx-auto px-4 py-8 flex-1">{children}</main>
            <ComparisonBar />
            <Footer />
          </ComparisonProvider>
        </TranslationProvider>
      </body>
    </html>
  );
}
