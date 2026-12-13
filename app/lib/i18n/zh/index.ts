// Filename: app/lib/i18n/zh/index.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';
import { zhPartA } from './part-a';
import { zhPartB } from './part-b';
import { zhPartC } from './part-c';
import { zhPartD } from './part-d';
import { zhBrandDetail } from './brand-detail';
import { zhPages } from './pages';

export const zh: NestedTranslations = {
  ...zhPartA,
  ...zhPartB,
  ...zhPartC,
  ...zhPartD,
  ...zhBrandDetail,
  ...zhPages,
};
