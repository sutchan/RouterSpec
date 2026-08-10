// Filename: app/layout.tsx
// Version: v0.13.22

import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { ComparisonProvider } from '@/context/comparison-context';
import { TranslationProvider } from '@/context/translation-context';
import { ThemeProvider } from '@/context/theme-context';
import { SettingsProvider } from '@/context/settings-context';
import { ToastProvider } from '@/context/toast-context';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ComparisonBar } from '@/components/comparison-bar';
import { MobileNav } from '@/components/mobile-nav';
import { ToastContainer } from '@/components/toast';
import { WebsiteJsonLd, OrganizationJsonLd } from '@/components/json-ld';
import { ErrorBoundary } from '@/components/error-boundary';
import { routers, brands } from '@/lib/data';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#09090b',
};

const ROUTER_COUNT = routers.length;
const BRAND_COUNT = brands.length;
const SEO_DESC = `专业的路由器硬件参数数据库，支持 ${ROUTER_COUNT} 款路由器、${BRAND_COUNT} 个品牌的参数对比。查询 CPU、内存、无线芯片方案，全方位对比，助你选出最强路由。`;

export const metadata: Metadata = {
  metadataBase: new URL('https://routerspec.example.com'),
  title: {
    default: 'RouterSpec - 路由器硬件参数查询与对比',
    template: '%s | RouterSpec',
  },
  description: SEO_DESC,
  keywords: ['路由器', 'Router', 'WiFi 7', 'WiFi 6', '硬件参数', '路由器对比', 'ASUS', 'TP-Link', 'Netgear', 'Xiaomi', 'Huawei'],
  authors: [{ name: 'Sut', url: 'https://github.com/sutchan' }],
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
    description: SEO_DESC,
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'RouterSpec Banner',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RouterSpec - 路由器硬件参数查询与对比',
    description: SEO_DESC,
    site: '@RouterSpec',
    creator: '@sutchan',
    images: ['/images/og-image.png'],
  },
  alternates: {
    canonical: 'https://routerspec.example.com',
    languages: {
      'zh-CN': 'https://routerspec.example.com',
      'en-US': 'https://routerspec.example.com?lang=en',
    },
  },
  category: 'Technology',
  other: {
    'geo.region': 'CN-31',
    'geo.placename': 'Shanghai',
    'geo.position': '31.2304;121.4737',
    'ICBM': '31.2304, 121.4737',
    'application-name': 'RouterSpec',
    'msapplication-TileColor': '#09090b',
    'theme-color': '#09090b',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/images/apple-touch-icon.png',
    other: [
      { url: '/manifest.json', rel: 'manifest' },
    ],
  },
  manifest: '/manifest.json',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        {/* 在 HTML 解析阶段同步应用主题，避免首屏闪烁与浅色不生效 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('routerspec_theme');var t=s?JSON.parse(s):'dark';var d=t==='dark';var e=document.documentElement;e.classList.remove('dark','light');e.classList.add(d?'dark':'light');e.style.colorScheme=d?'dark':'light';}catch(_){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-zinc-50 text-zinc-900 antialiased selection:bg-brand-500/30 selection:text-brand-700 dark:bg-zinc-950 dark:text-zinc-100 dark:selection:text-brand-200 flex flex-col pb-16 md:pb-0">
        {/* Skip to content link - WCAG A11y */}
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-brand-600 focus:text-white focus:rounded-lg focus:font-semibold">
          跳到内容
        </a>
        <WebsiteJsonLd />
        <OrganizationJsonLd />
        <ThemeProvider>
          <TranslationProvider>
            <SettingsProvider>
            <ToastProvider>
              <ComparisonProvider>
                <Header />
                <main id="main-content" className="container mx-auto px-4 py-8 flex-1" role="main">
                  <ErrorBoundary>
                    <div id="page-transition" className="page-slide-up-fade">{children}</div>
                  </ErrorBoundary>
                </main>
                <ComparisonBar />
                <MobileNav />
                <Footer />
                <ToastContainer />
              </ComparisonProvider>
            </ToastProvider>
            </SettingsProvider>
          </TranslationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
