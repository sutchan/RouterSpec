// Filename: app/lib/brand-config.ts
// Version: v0.13.38

// 品牌视觉配置单一来源：配色、渐变与主图路径集中维护，新增品牌只需改这里
export interface BrandStyle {
  text: string;
  bg: string;
  darkBg: string;
  gradient: string;
  image: string;
}

const DEFAULT_BRAND_STYLE: BrandStyle = {
  text: 'text-zinc-600 dark:text-zinc-400',
  bg: 'bg-zinc-100',
  darkBg: 'dark:bg-zinc-900/30',
  gradient: 'from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700',
  image: '/images/placeholder-router.svg',
};

const sky = {
  text: 'text-sky-600 dark:text-sky-400',
  bg: 'bg-sky-100',
  darkBg: 'dark:bg-sky-900/30',
};
const red = {
  text: 'text-red-600 dark:text-red-400',
  bg: 'bg-red-100',
  darkBg: 'dark:bg-red-900/30',
};

const BRAND_STYLES: Record<string, BrandStyle> = {
  ASUS: {
    text: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-100',
    darkBg: 'dark:bg-blue-900/30',
    gradient: 'from-blue-50 to-indigo-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/asus.svg',
  },
  'TP-Link': {
    text: 'text-brand-600 dark:text-brand-400',
    bg: 'bg-brand-100',
    darkBg: 'dark:bg-brand-900/30',
    gradient: 'from-brand-50 to-emerald-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/tp-link.svg',
  },
  Xiaomi: {
    text: 'text-orange-600 dark:text-orange-400',
    bg: 'bg-orange-100',
    darkBg: 'dark:bg-orange-900/30',
    gradient: 'from-orange-50 to-amber-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/xiaomi.svg',
  },
  Redmi: {
    text: 'text-orange-600 dark:text-orange-400',
    bg: 'bg-orange-100',
    darkBg: 'dark:bg-orange-900/30',
    gradient: 'from-orange-50 to-amber-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/redmi.svg',
  },
  Huawei: {
    ...red,
    gradient: 'from-red-50 to-rose-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/huawei.svg',
  },
  Netgear: {
    text: 'text-slate-600 dark:text-slate-400',
    bg: 'bg-slate-100',
    darkBg: 'dark:bg-slate-900/30',
    gradient: 'from-slate-50 to-gray-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/netgear.svg',
  },
  Linksys: {
    text: 'text-cyan-600 dark:text-cyan-400',
    bg: 'bg-cyan-100',
    darkBg: 'dark:bg-cyan-900/30',
    gradient: 'from-cyan-50 to-teal-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/linksys.svg',
  },
  H3C: {
    ...red,
    gradient: 'from-red-50 to-rose-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/h3c.svg',
  },
  ZTE: {
    ...red,
    gradient: 'from-red-50 to-rose-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/zte.svg',
  },
  Honor: {
    ...sky,
    gradient: 'from-sky-50 to-blue-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/honor.svg',
  },
  Mercusys: {
    ...sky,
    gradient: 'from-sky-50 to-blue-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/mercusys.svg',
  },
  Tenda: {
    ...sky,
    gradient: 'from-sky-50 to-blue-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/tenda.svg',
  },
  Ruijie: {
    ...sky,
    gradient: 'from-sky-50 to-blue-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/ruijie.svg',
  },
  Ubiquiti: {
    text: 'text-zinc-600 dark:text-zinc-400',
    bg: 'bg-zinc-100',
    darkBg: 'dark:bg-zinc-900/30',
    gradient: 'from-zinc-100 to-slate-200 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/ubiquiti.svg',
  },
  MikroTik: {
    ...red,
    gradient: 'from-red-50 to-rose-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/routers/mikrotik.svg',
  },
  'D-Link': {
    text: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-100',
    darkBg: 'dark:bg-blue-900/30',
    gradient: 'from-blue-50 to-sky-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/placeholder-router.svg',
  },
  Zyxel: {
    text: 'text-teal-600 dark:text-teal-400',
    bg: 'bg-teal-100',
    darkBg: 'dark:bg-teal-900/30',
    gradient: 'from-teal-50 to-cyan-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/placeholder-router.svg',
  },
  'Google Nest': {
    text: 'text-green-600 dark:text-green-400',
    bg: 'bg-green-100',
    darkBg: 'dark:bg-green-900/30',
    gradient: 'from-green-50 to-emerald-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/placeholder-router.svg',
  },
  'Amazon eero': {
    text: 'text-zinc-700 dark:text-zinc-300',
    bg: 'bg-zinc-100',
    darkBg: 'dark:bg-zinc-900/30',
    gradient: 'from-zinc-100 to-slate-200 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/placeholder-router.svg',
  },
  Synology: {
    text: 'text-indigo-600 dark:text-indigo-400',
    bg: 'bg-indigo-100',
    darkBg: 'dark:bg-indigo-900/30',
    gradient: 'from-indigo-50 to-violet-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/placeholder-router.svg',
  },
  Cudy: {
    text: 'text-orange-600 dark:text-orange-400',
    bg: 'bg-orange-100',
    darkBg: 'dark:bg-orange-900/30',
    gradient: 'from-orange-50 to-amber-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/placeholder-router.svg',
  },
  Acer: {
    text: 'text-lime-600 dark:text-lime-400',
    bg: 'bg-lime-100',
    darkBg: 'dark:bg-lime-900/30',
    gradient: 'from-lime-50 to-green-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/placeholder-router.svg',
  },
  Keenetic: {
    text: 'text-indigo-600 dark:text-indigo-400',
    bg: 'bg-indigo-100',
    darkBg: 'dark:bg-indigo-900/30',
    gradient: 'from-indigo-50 to-blue-100 dark:from-zinc-800 dark:to-zinc-700',
    image: '/images/placeholder-router.svg',
  },
};

export function getBrandStyle(brand: string): BrandStyle {
  return BRAND_STYLES[brand] ?? DEFAULT_BRAND_STYLE;
}

export function getBrandImage(brand: string): string {
  return getBrandStyle(brand).image;
}
