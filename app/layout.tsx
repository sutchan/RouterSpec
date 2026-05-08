// Filename: app/layout.tsx
// Version: v0.7.1

import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { ComparisonProvider } from '@/context/comparison-context';
import { TranslationProvider } from '@/context/translation-context';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ComparisonBar } from '@/components/comparison-bar';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#09090b',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://routerspec.example.com'),
  title: {
    default: 'RouterSpec - 路由器硬件参数查询与对比',
    template: '%s | RouterSpec',
  },
  description: '专业的路由器硬件参数数据库，支持 103 款路由器、15 个品牌的参数对比。查询 CPU、内存、无线芯片方案，全方位对比，助你选出最强路由。',
  keywords: ['路由器', 'Router', 'WiFi 7', 'WiFi 6', '硬件参数', '路由器对比', 'ASUS', 'TP-Link', 'Netgear', 'Xiaomi', 'Huawei'],
  authors: [{ name: 'Sut' }],
  creator: 'Sut',
  publisher: 'RouterSpec',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    alternateLocale: ['en_US'],
    url: 'https://routerspec.example.com',
    siteName: 'RouterSpec',
    title: 'RouterSpec - 路由器硬件参数查询与对比',
    description: '专业的路由器硬件参数数据库，支持 103 款路由器、15 个品牌的参数对比。',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'RouterSpec Banner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RouterSpec - 路由器硬件参数查询与对比',
    description: '专业的路由器硬件参数数据库，支持 103 款路由器、15 个品牌的参数对比。',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://routerspec.example.com',
    languages: {
      'zh-CN': 'https://routerspec.example.com',
      'en-US': 'https://routerspec.example.com?lang=en',
    },
  },
  category: 'Technology',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
    other: [
      { url: '/manifest.json', rel: 'manifest' },
    ],
  },
  manifest: '/manifest.json',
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
