// Filename: lib/router-name.ts
// Version: v0.13.55

import type { Locale } from '@/lib/i18n/config';
import type { RouterSpec } from '@/lib/types/router';

// 只依赖展示所需字段，详情页 RouterSpec 与列表页 RouterSummary 都可复用
type RouterNameInput = Pick<
  RouterSpec,
  'brand' | 'brand_zh' | 'model' | 'wifi_standard' | 'features'
>;

const TERMS = {
  zh: {
    quad: '四频',
    tri: '三频',
    dual: '双频',
    mesh: 'Mesh 路由器',
    gaming: '游戏路由器',
    ap: '无线 AP',
    firewall: '安全网关',
    enterprise: '企业路由器',
    wired: '有线路由器',
    router: '路由器',
  },
  'zh-Hant': {
    quad: '四頻',
    tri: '三頻',
    dual: '雙頻',
    mesh: 'Mesh 路由器',
    gaming: '遊戲路由器',
    ap: '無線 AP',
    firewall: '安全閘道',
    enterprise: '企業路由器',
    wired: '有線路由器',
    router: '路由器',
  },
  en: {
    quad: 'Quad-Band',
    tri: 'Tri-Band',
    dual: 'Dual-Band',
    mesh: 'Mesh Router',
    gaming: 'Gaming Router',
    ap: 'Wireless AP',
    firewall: 'Security Gateway',
    enterprise: 'Enterprise Router',
    wired: 'Wired Router',
    router: 'Router',
  },
} as const;

function getTerms(locale: Locale) {
  return TERMS[locale] ?? TERMS.zh;
}

// 中文环境使用中文品牌名，英文环境保留品牌原文；型号是产品专有名词，不强行翻译
export function getRouterDisplayName(router: RouterNameInput, locale: Locale): string {
  const brand = locale === 'en' ? router.brand : router.brand_zh || router.brand;
  return `${brand} ${router.model}`.trim();
}

function hasFeature(features: string[], pattern: RegExp): boolean {
  return features.some((feature) => pattern.test(feature));
}

function getBandLabel(router: RouterNameInput, locale: Locale): string | null {
  const terms = getTerms(locale);
  const features = router.features ?? [];
  if (hasFeature(features, /quad[- ]?band/i)) return terms.quad;
  if (hasFeature(features, /tri[- ]?band/i)) return terms.tri;
  if (hasFeature(features, /dual[- ]?band/i)) return terms.dual;
  return null;
}

function isMeshProduct(router: RouterNameInput, features: string[]): boolean {
  // 只把专门的 Mesh 系列算作 Mesh 产品；EasyMesh/OneMesh/AiMesh 兼容能力
  // 出现在大量普通路由器上，不能据此改写产品定位。
  const identity = `${router.brand} ${router.model}`.toLowerCase();
  if (
    /deco|orbi|velop|zenwifi|halo|nova|atlas|covr|amplifi|nest wifi|eero|mesh system|子母|分布式/.test(
      identity,
    )
  ) {
    return true;
  }

  return features.some((feature) =>
    /deco mesh|orbi mesh|velop mesh|zenwifi|halo|nova|mesh system|amplifi|nest wifi|eero/i.test(
      feature,
    ),
  );
}

function getDeviceTypeLabel(router: RouterNameInput, locale: Locale): string {
  const terms = getTerms(locale);
  const features = router.features ?? [];

  if (router.wifi_standard === '无') {
    if (
      hasFeature(
        features,
        /firewall|behavior management|ids\/ips|idp\/ips|\bips\b|sd-wan|ad block/i,
      )
    ) {
      return terms.firewall;
    }
    if (
      hasFeature(
        features,
        /enterprise|multi-wan|policy routing|routeros|unifi os|capsman|vlan|cloud management/i,
      )
    ) {
      return terms.enterprise;
    }
    if (hasFeature(features, /ap mode|poe/i)) return terms.ap;
    return terms.wired;
  }

  if (isMeshProduct(router, features)) {
    return terms.mesh;
  }

  const gamingSignals = new Set([
    'gaming',
    'gaming band',
    'gaming center',
    'game acceleration',
    'game accelerator',
    'dumaos',
  ]);
  if (
    features.some((feature) => gamingSignals.has(feature.toLowerCase())) ||
    /rog|predator|tuf gaming/i.test(router.model)
  ) {
    return terms.gaming;
  }

  if (hasFeature(features, /unifi/i) && hasFeature(features, /poe/i)) return terms.ap;
  if (hasFeature(features, /ap mode/i) && hasFeature(features, /poe/i)) return terms.ap;

  return terms.router;
}

// 生成中文产品定位，例如「三频 WiFi 7 Mesh 路由器」，弥补型号本身只有英文的问题
export function getRouterDescriptor(router: RouterNameInput, locale: Locale): string {
  const terms = getTerms(locale);
  const type = getDeviceTypeLabel(router, locale);
  if (router.wifi_standard === '无') return type;

  const band = getBandLabel(router, locale);
  return [band, router.wifi_standard, type].filter(Boolean).join(' ');
}
