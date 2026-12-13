// Filename: app/lib/i18n/en/index.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';
import { enPartA } from './part-a';
import { enPartB } from './part-b';
import { enPartC } from './part-c';
import { enPartD } from './part-d';
import { enBrandDetail } from './brand-detail';
import { enPages } from './pages';

export const en: NestedTranslations = {
  ...enPartA,
  ...enPartB,
  ...enPartC,
  ...enPartD,
  ...enBrandDetail,
  ...enPages,
};
