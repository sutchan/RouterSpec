// Filename: app/layout.tsx
// Version: v0.13.38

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
import { SkipLink } from '@/components/skip-link';
import { routers, brands } from '@/lib/data';
import { absoluteUrl } from '@/lib/site';
import GoogleAnalytics from '@/components/google-analytics';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#09090b',
};

const ROUTER_COUNT = routers.length;
const BRAND_COUNT = brands.length;
const WIFI7_COUNT = routers.filter((router) => router.wifi_standard === 'WiFi 7').length;
const WIFI6_COUNT = routers.filter((router) => router.wifi_standard === 'WiFi 6').length;
const SEO_DESC = `RouterSpec 路由器规格大全：查询 ${ROUTER_COUNT} 款路由器、${BRAND_COUNT} 个品牌的 CPU、内存、无线速率、2.5G/10G 端口等硬件参数，支持筛选与最多 4 款同屏对比。`;

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl('/')),
  applicationName: 'RouterSpec',
  title: {
    default: 'RouterSpec - 路由器硬件参数查询与对比',
    template: '%s | RouterSpec',
  },
  description: SEO_DESC,
  keywords: [
    '路由器',
    '路由器参数',
    '路由器规格',
    '路由器对比',
    'WiFi 7 路由器',
    'WiFi 6 路由器',
    'RouterSpec',
  ],
  authors: [{ name: 'Sut', url: 'https://github.com/Sut' }],
  creator: 'Sut',
  publisher: 'RouterSpec',
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, address: false, email: false },
  appleWebApp: {
    capable: true,
    title: 'RouterSpec',
    statusBarStyle: 'black-translucent',
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: absoluteUrl('/'),
    siteName: 'RouterSpec',
    title: 'RouterSpec - 路由器硬件参数查询与对比',
    description: SEO_DESC,
    images: [
      {
        url: '/og-image.png',
        width: 1280,
        height: 640,
        alt: `RouterSpec 路由器规格大全：${ROUTER_COUNT} 款机型、${WIFI7_COUNT} 款 WiFi 7 参数查询与对比`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RouterSpec - 路由器硬件参数查询与对比',
    description: SEO_DESC,
    images: ['/og-image.png'],
  },
  category: 'Technology',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: ['/icon.svg'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [{ url: '/manifest.json', rel: 'manifest' }],
  },
  manifest: '/manifest.json',
  other: {
    'wifi7-count': String(WIFI7_COUNT),
    'wifi6-count': String(WIFI6_COUNT),
  },
};

// 首屏同步应用主题与语言，避免闪烁；内容均为静态字符串，不注入用户输入
const BOOTSTRAP_SCRIPT = `(function(){try{var e=document.documentElement;var s=localStorage.getItem('routerspec_theme');var t=s?JSON.parse(s):'dark';var d=t==='dark';e.classList.remove('dark','light');e.classList.add(d?'dark':'light');e.style.colorScheme=d?'dark':'light';var l=localStorage.getItem('routerspec_locale');try{l=JSON.parse(l)}catch(_){l=null}var q=new URLSearchParams(location.search).get('lang');if(q==='zh-Hant'||q==='en'||q==='zh'){l=q;try{localStorage.setItem('routerspec_locale',JSON.stringify(q))}catch(_){}}e.lang=l==='zh-Hant'?'zh-Hant':l==='en'?'en':'zh';}catch(_){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOTSTRAP_SCRIPT }} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="RouterSpec AI summary" />
      </head>
      <body className="min-h-screen bg-zinc-50 text-zinc-900 antialiased selection:bg-brand-500/30 selection:text-brand-700 dark:bg-zinc-950 dark:text-zinc-100 dark:selection:text-brand-200 flex flex-col pb-16 md:pb-0">
        <GoogleAnalytics />
        <WebsiteJsonLd
          routerCount={ROUTER_COUNT}
          brandCount={BRAND_COUNT}
          wifi7Count={WIFI7_COUNT}
          wifi6Count={WIFI6_COUNT}
        />
        <OrganizationJsonLd />
        <ThemeProvider>
          <TranslationProvider>
            <SettingsProvider>
              <ToastProvider>
                <ComparisonProvider>
                  <ErrorBoundary>
                    <SkipLink />
                    <Header />
                    <main id="main-content" className="flex-1 py-8" role="main">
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
