// Filename: next.config.ts
// Version: v0.13.56

import type { NextConfig } from 'next';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// 版本号以 package.json 为唯一权威源，构建期注入供页脚展示
const { version } = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8')) as {
  version: string;
};

// build 编号固定为 10 位 yymmddhhmm（两位年 + 月日时分），可由 CI 显式覆盖
const pad = (value: number) => String(value).padStart(2, '0');
const now = new Date();
const localBuildId = `${String(now.getFullYear()).slice(-2)}${pad(now.getMonth() + 1)}${pad(
  now.getDate(),
)}${pad(now.getHours())}${pad(now.getMinutes())}`;

// 站点域名单一来源；部署环境用 NEXT_PUBLIC_SITE_URL 覆盖
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://router.appti.cn';

// 机型图 Blob 主机单一来源：CSP 的 img-src 与 images.remotePatterns 必须保持一致，
// 换 Blob 仓库时只改这一处，避免只放行一处导致图片被 CSP 拦截或 next/image 拒绝渲染
const BLOB_IMAGE_HOST =
  process.env.NEXT_PUBLIC_BLOB_HOST ?? '5go8qhoqypowgmzx.public.blob.vercel-storage.com';

// 生产环境强制执行 CSP；开发环境用 Report-Only，避免 Next dev 的 eval 与热更新被阻断
const cspHeader = `default-src 'self'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; object-src 'none'; img-src 'self' data: blob: https://*.google-analytics.com https://${BLOB_IMAGE_HOST}; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com`;
const cspHeaderKey =
  process.env.NODE_ENV === 'production'
    ? 'Content-Security-Policy'
    : 'Content-Security-Policy-Report-Only';

const nextConfig: NextConfig = {
  // 默认仍输出 .next；本机验证可通过 NEXT_DIST_DIR 指向全新目录，规避 IDE 文件锁
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
  reactStrictMode: true,
  // Next.js 16 已移除 config 中的 eslint 项，Lint 由 CI 的 npm run lint 独立执行
  typescript: {
    // 生产构建不跳过类型检查
    ignoreBuildErrors: false,
  },
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: BLOB_IMAGE_HOST,
        pathname: '/routers/**',
      },
    ],
  },
  // 生产强制 CSP，开发仅报告；其余安全头始终生效
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains',
          },
          {
            key: cspHeaderKey,
            value: cspHeader,
          },
        ],
      },
    ];
  },
  env: {
    NEXT_PUBLIC_APP_VERSION: version,
    NEXT_PUBLIC_BUILD_ID: process.env.NEXT_PUBLIC_BUILD_ID ?? localBuildId,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
};

export default nextConfig;
