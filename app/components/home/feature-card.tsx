// Filename: components/home/feature-card.tsx
// Version: v0.13.29

import type { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  iconBg: string;
  title: string;
  description: string;
}

export function FeatureCard({ icon, iconBg, title, description }: FeatureCardProps) {
  return (
    <div
      id="feature-card"
      className="rounded-2xl border border-zinc-200 bg-white p-6 text-center transition-all duration-300 hover:border-brand-500/30 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:border-brand-500/30 sm:p-8"
    >
      <div
        className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl sm:h-20 sm:w-20 ${iconBg}`}
      >
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-bold text-zinc-900 dark:text-white sm:text-xl">{title}</h3>
      <p className="text-sm leading-relaxed text-zinc-500 sm:text-base">{description}</p>
    </div>
  );
}
