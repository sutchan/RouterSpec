// Filename: app/lib/info-page-config.ts
// Version: v0.13.45

export type InfoPageKey = 'about' | 'sources' | 'privacy' | 'terms';

// 页脚与信息页共用同一路径，避免链接与路由漂移
export const INFO_PAGE_PATHS: Record<InfoPageKey, string> = {
  about: '/about',
  sources: '/sources',
  privacy: '/privacy',
  terms: '/terms',
};

// 每个信息页的章节键；顺序同时决定页面章节与目录顺序
export const INFO_PAGE_SECTIONS: Record<InfoPageKey, readonly string[]> = {
  about: ['what', 'openSource', 'independence', 'contact'],
  sources: ['official', 'images', 'process', 'pricing', 'corrections'],
  privacy: ['collection', 'storage', 'cookies', 'thirdparty', 'rights'],
  terms: ['license', 'attribution', 'acceptable', 'availability', 'changes'],
};
