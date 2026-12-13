// Filename: app/lib/i18n/zh-Hant/index.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';
import { zhHantPartA } from './part-a';
import { zhHantPartB } from './part-b';
import { zhHantPartC } from './part-c';
import { zhHantPartD } from './part-d';
import { zhHantBrandDetail } from './brand-detail';
import { zhHantPages } from './pages';

export const zhHant: NestedTranslations = {
  ...zhHantPartA,
  ...zhHantPartB,
  ...zhHantPartC,
  ...zhHantPartD,
  ...zhHantBrandDetail,
  ...zhHantPages,
};
