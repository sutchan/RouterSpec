// Filename: components/home/features-section.tsx
// Version: v0.13.24

'use client';

import { Cpu, Zap, Shield } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { FeatureCard } from '@/components/home/feature-card';

export function FeaturesSection() {
  const { t } = useTranslation();
  return (
    <section id="features-section" className="bg-zinc-50 py-16 dark:bg-zinc-950/50 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center sm:mb-16">
          <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl lg:text-4xl">
            {t('whyChoose.title')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-500 sm:text-base">
            {t('whyChoose.subtitle')}
          </p>
        </div>

        <div id="features-grid" className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
          <FeatureCard
            icon={<Cpu className="h-7 w-7 sm:h-10 sm:w-10 text-brand-600 dark:text-brand-400" />}
            iconBg="bg-brand-100 dark:bg-brand-900/30"
            title={t('feature.hardware.title')}
            description={t('feature.hardware.desc')}
          />
          <FeatureCard
            icon={<Zap className="h-7 w-7 sm:h-10 sm:w-10 text-blue-600 dark:text-blue-400" />}
            iconBg="bg-blue-100 dark:bg-blue-900/30"
            title={t('feature.wireless.title')}
            description={t('feature.wireless.desc')}
          />
          <FeatureCard
            icon={
              <Shield className="h-7 w-7 sm:h-10 sm:w-10 text-purple-600 dark:text-purple-400" />
            }
            iconBg="bg-purple-100 dark:bg-purple-900/30"
            title={t('feature.compare.title')}
            description={t('feature.compare.desc')}
          />
        </div>
      </div>
    </section>
  );
}
