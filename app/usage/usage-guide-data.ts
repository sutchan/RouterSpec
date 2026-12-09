// Filename: app/usage/usage-guide-data.ts
// Version: v0.13.36

import {
  BarChart2,
  FileText,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import type { GuideTone } from './usage-sections';

export interface SectionDef {
  id: string;
  sectionKey: string;
  icon: LucideIcon;
  tone: GuideTone;
  itemCount: number;
}

export const SECTIONS: SectionDef[] = [
  { id: 'usage-browse', sectionKey: 'browse', icon: Search, tone: 'brand', itemCount: 5 },
  { id: 'usage-detail', sectionKey: 'detail', icon: FileText, tone: 'sky', itemCount: 4 },
  { id: 'usage-compare', sectionKey: 'compare', icon: BarChart2, tone: 'violet', itemCount: 4 },
  {
    id: 'usage-settings',
    sectionKey: 'settings',
    icon: SlidersHorizontal,
    tone: 'amber',
    itemCount: 4,
  },
  { id: 'usage-privacy', sectionKey: 'privacy', icon: ShieldCheck, tone: 'emerald', itemCount: 3 },
  { id: 'usage-mobile', sectionKey: 'mobile', icon: Smartphone, tone: 'rose', itemCount: 3 },
];

export const TOC = [
  { id: 'usage-browse', key: 'tocBrowse' },
  { id: 'usage-detail', key: 'tocDetail' },
  { id: 'usage-compare', key: 'tocCompare' },
  { id: 'usage-settings', key: 'tocSettings' },
  { id: 'usage-privacy', key: 'tocPrivacy' },
  { id: 'usage-mobile', key: 'tocMobile' },
  { id: 'usage-faq', key: 'tocFaq' },
];

export const STEPS = ['1', '2', '3'];
