import type { Metadata } from 'next';
import './globals.css';
import { ComparisonProvider } from '@/context/comparison-context';
import { Header } from '@/components/header';
import { ComparisonBar } from '@/components/comparison-bar';

export const metadata: Metadata = {
  title: 'RouterSpec DB',
  description: 'Router hardware parameter query and comparison tool',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
        <ComparisonProvider>
          <Header />
          <main className="container mx-auto px-4 py-8">{children}</main>
          <ComparisonBar />
        </ComparisonProvider>
      </body>
    </html>
  );
}
