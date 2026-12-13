// Filename: app/lib/i18n/en/brand-detail.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';

// Brand detail page copy; shared list-page wording stays in brandDirectory
export const enBrandDetail: NestedTranslations = {
  brandDetail: {
    eyebrow: 'Router brand · {brand}',
    headingModels: '{brand} routers',
    headingProfile: '{brand} brand profile',
    introModels:
      'RouterSpec covers {count} {brand} routers, including {wifi7} WiFi 7 and {wifi6} WiFi 6 models. Browse by release date and check CPU, memory, ports and reference prices.',
    introEmpty:
      'No {brand} models are in the database yet. This profile keeps the brand positioning, founding year and official channel for future updates.',
    statsLabel: 'Brand overview',
    statModels: 'Models',
    statWifi7: 'WiFi 7',
    statLatest: 'Latest release',
    statFounded: 'Founded',
    unknown: 'Unknown',
    profileTitle: 'Brand positioning',
    factHq: 'Headquarters',
    factFounded: 'Founded',
    factOfficial: 'Official site',
    visitOfficial: 'Visit official site',
    factScale: 'Models in database',
    modelsCount: '{count} models',
    modelsTitle: '{brand} router models',
    modelsDesc:
      'Sorted from newest to oldest, {count} models in total. Open a card for full specifications.',
    viewFiltered: 'View in filters',
    faqTitle: '{brand} router FAQ',
    faqModelsQ: 'Which {brand} routers are listed?',
    faqModelsA:
      'RouterSpec currently lists {count} {brand} routers: {wifi7} WiFi 7 and {wifi6} WiFi 6 models. The latest is {latest} ({date}).',
    faqEmptyA:
      'RouterSpec has not added {brand} models yet; this profile only covers brand positioning and official channels.',
    faqPositionQ: 'What is {brand} positioned as?',
    faqSpecsQ: 'How are {brand} router specs verified?',
    faqSpecsA:
      'Specs come from {brand} official pages and spec sheets; prices are launch-time references. Confirm details on the official site before buying.',
    relatedTitle: 'Keep exploring',
    allBrands: 'All brands',
    allRouters: 'All routers',
    compare: 'Compare specs',
    logoAlt: '{brand} logo',
  },
};
