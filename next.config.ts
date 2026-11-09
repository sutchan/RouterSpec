// Filename: next.config.ts
// Version: v0.13.24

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
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://router.ewuse.com';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Next.js 16 已移除 config 中的 eslint 项，Lint 由 CI 的 npm run lint 独立执行
  typescript: {
    // 生产构建不跳过类型检查
    ignoreBuildErrors: false,
  },
  output: 'standalone',
  env: {
    NEXT_PUBLIC_APP_VERSION: version,
    NEXT_PUBLIC_BUILD_ID: process.env.NEXT_PUBLIC_BUILD_ID ?? localBuildId,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
};

export default nextConfig;
