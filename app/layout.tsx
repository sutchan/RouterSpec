// Filename: app/layout.tsx
// Version: v0.13.25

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
import { absoluteUrl, localizedAlternates } from '@/lib/site';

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
  metadataBase: new URL(absoluteUrl('/')),
  title: {
    default: 'RouterSpec - 路由器硬件参数查询与对比',
    template: '%s | RouterSpec',
  },
  description: SEO_DESC,
  keywords: ['路由器', 'Router', 'WiFi 7', 'WiFi 6', '硬件参数', '路由器对比'],
  authors: [{ name: 'Sut' }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: absoluteUrl('/'),
    siteName: 'RouterSpec',
    title: 'RouterSpec - 路由器硬件参数查询与对比',
    description: SEO_DESC,
  },
  twitter: {
    card: 'summary',
    title: 'RouterSpec - 路由器硬件参数查询与对比',
    description: SEO_DESC,
  },
  alternates: localizedAlternates('/'),
  category: 'Technology',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    other: [{ url: '/manifest.json', rel: 'manifest' }],
  },
  manifest: '/manifest.json',
};

// 首屏同步应用主题与语言，避免闪烁；内容均为静态字符串，不注入用户输入
const BOOTSTRAP_SCRIPT = `(function(){try{var e=document.documentElement;var s=localStorage.getItem('routerspec_theme');var t=s?JSON.parse(s):'dark';var d=t==='dark';e.classList.remove('dark','light');e.classList.add(d?'dark':'light');e.style.colorScheme=d?'dark':'light';var l=localStorage.getItem('routerspec_locale');try{l=JSON.parse(l)}catch(_){l=null}var q=new URLSearchParams(location.search).get('lang');if(q==='zh-Hant'||q==='en'||q==='zh'){l=q;try{localStorage.setItem('routerspec_locale',JSON.stringify(q))}catch(_){}}e.lang=l==='zh-Hant'?'zh-Hant':l==='en'?'en':'zh';}catch(_){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOTSTRAP_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-zinc-50 text-zinc-900 antialiased selection:bg-brand-500/30 selection:text-brand-700 dark:bg-zinc-950 dark:text-zinc-100 dark:selection:text-brand-200 flex flex-col pb-16 md:pb-0">
        {/* 跳转到主内容链接：WCAG A11y */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-brand-600 focus:text-white focus:rounded-lg focus:font-semibold"
        >
          跳到内容
        </a>
        <WebsiteJsonLd routerCount={ROUTER_COUNT} brandCount={BRAND_COUNT} />
        <OrganizationJsonLd />
        <ThemeProvider>
          <TranslationProvider>
            <SettingsProvider>
              <ToastProvider>
                <ComparisonProvider>
                  <ErrorBoundary>
                    <Header />
                    <main
                      id="main-content"
                      className="container mx-auto px-4 py-8 flex-1"
                      role="main"
                    >
                      <div id="page-transition" className="page-slide-up-fade">
                        {children}
                      </div>
                    </main>
                    <ComparisonBar />
                    <MobileNav />
                    <Footer />
                    <ToastContainer />
                  </ErrorBoundary>
                </ComparisonProvider>
              </ToastProvider>
            </SettingsProvider>
          </TranslationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
