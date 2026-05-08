// Filename: app/disclaimer/page.tsx
// Version: v0.7.1

'use client';

import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { ArrowLeft, AlertTriangle, Info, ShieldCheck, ExternalLink } from 'lucide-react';

export const metadata = {
  title: '免责声明 - 路由器硬件参数查询与对比',
  description: 'RouterSpec 网站免责声明，包括信息准确性、第三方产品、网站使用条款和外部链接说明。',
};

export default function DisclaimerPage() {
  const { t } = useTranslation();

  return (
    <div className="max-w-3xl mx-auto">
      <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft className="h-4 w-4" />
        {t('nav.disclaimer')}
      </Link>

      <h1 className="text-3xl font-bold mb-2">{t('disclaimer.title')}</h1>
      <p className="text-zinc-400 mb-8">{t('disclaimer.subtitle')}</p>

      <div className="space-y-8">
        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-3">{t('disclaimer.accuracy.title')}</h2>
              <div className="text-zinc-400 space-y-3">
                <p>{t('disclaimer.accuracy.1')}</p>
                <p>{t('disclaimer.accuracy.2')}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Info className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-3">{t('disclaimer.thirdParty.title')}</h2>
              <div className="text-zinc-400 space-y-3">
                <p>{t('disclaimer.thirdParty.1')}</p>
                <p>{t('disclaimer.thirdParty.2')}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <ShieldCheck className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-3">{t('disclaimer.usage.title')}</h2>
              <div className="text-zinc-400 space-y-3">
                <p>{t('disclaimer.usage.1')}</p>
                <p>{t('disclaimer.usage.2')}</p>
                <p>{t('disclaimer.usage.3')}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-zinc-900/50 rounded-xl p-6 border border-white/10">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
              <ExternalLink className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-3">{t('disclaimer.links.title')}</h2>
              <div className="text-zinc-400 space-y-3">
                <p>{t('disclaimer.links.1')}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="text-center py-4">
          <p className="text-zinc-500 text-sm">{t('disclaimer.lastUpdated')}</p>
        </div>
      </div>
    </div>
  );
}
