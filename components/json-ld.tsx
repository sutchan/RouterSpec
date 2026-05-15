// Filename: components/json-ld.tsx
// Version: v0.7.1

import { routers } from '@/lib/data';

export function WebsiteJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "RouterSpec",
          "description": "专业的路由器硬件参数数据库，支持 103 款路由器、15 个品牌的参数对比。查询 CPU、内存、无线芯片方案，全方位对比，助你选出最强路由。",
          "url": "https://routerspec.example.com",
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://routerspec.example.com/routers?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        })
      }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "RouterSpec",
          "url": "https://routerspec.example.com",
          "logo": "https://routerspec.example.com/logo.svg"
        })
      }}
    />
  );
}

interface ProductJsonLdProps {
  routerId: string;
}

export function ProductJsonLd({ routerId }: ProductJsonLdProps) {
  const router = routers.find(r => r.id === routerId);
  
  if (!router) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          "name": `${router.brand} ${router.model}`,
          "brand": router.brand,
          "description": `${router.brand} ${router.model} - ${router.wifi_standard} Router with ${router.wireless_speed}`,
          "image": "https://routerspec.example.com/logo.svg",
          "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "CNY",
            "price": router.price_range.split('-')[0].replace('¥', ''),
            "availability": "https://schema.org/InStock"
          }
        })
      }}
    />
  );
}