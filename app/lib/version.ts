// Filename: app/lib/version.ts
// Version: v0.13.25

import packageJson from '../../package.json';

// build 编号固定为 10 位 yymmddhhmm（两位年份 + 月日时分）
export function formatBuildId(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${String(date.getFullYear()).slice(-2)}${pad(date.getMonth() + 1)}${pad(
    date.getDate(),
  )}${pad(date.getHours())}${pad(date.getMinutes())}`;
}

// 构建期注入缺失时按同一规则即时生成，保证页脚展示格式恒定
export const BUILD_ID = process.env.NEXT_PUBLIC_BUILD_ID || formatBuildId(new Date());

export const VERSION_LABEL = `V${process.env.NEXT_PUBLIC_APP_VERSION ?? packageJson.version}· build ${BUILD_ID}`;
