// Filename: lib/translations.ts
// Version: v0.7.0

export type Locale = 'en' | 'zh-CN';

export const locales: Locale[] = ['en', 'zh-CN'];
export const defaultLocale: Locale = 'zh-CN';

export const translations = {
  'en': {
    // Navigation
    'nav.allRouters': 'All Routers',
    'nav.compare': 'Compare',
    'nav.usage': 'Usage',
    'nav.disclaimer': 'Disclaimer',

    // Hero
    'hero.title': 'Explore Extreme Network Performance',
    'hero.subtitle': 'Professional router hardware database. Query CPU, RAM, wireless chip solutions, compare all aspects, help you choose the best router.',
    'hero.browse': 'Browse Database',
    'hero.startCompare': 'Start Comparing',

    // Features
    'feature.hardware.title': 'Hardcore Specs',
    'feature.hardware.desc': 'Deep dive into processor architecture, core frequency, memory size and flash type.',
    'feature.wireless.title': 'Wireless Specs',
    'feature.wireless.desc': 'WiFi 6/6E/7 standard comparison, MIMO configuration and wireless rate details.',
    'feature.compare.title': 'Performance Comparison',
    'feature.compare.desc': 'Multi-device side-by-side comparison, pros and cons at a glance, no more choice paralysis.',

    // Featured
    'featured.title': 'Featured Routers',
    'featured.subtitle': 'Currently most popular high-performance routers',
    'featured.viewAll': 'View All',

    // Router List
    'list.title': 'All Routers',
    'list.search': 'Search brand or model...',
    'list.filter': 'Filter',
    'list.clearFilters': 'Clear Filters',
    'list.sort': 'Sort',
    'list.noResults': 'No routers found',
    'list.noResultsHint': 'Try adjusting search terms or filter conditions',
    'list.clearAll': 'Clear All Filters',
    'list.brand': 'Brand',
    'list.allBrands': 'All Brands',
    'list.wifiStandard': 'WiFi Standard',
    'list.page': 'Page',
    'list.of': 'of',
    'list.totalPages': 'pages',

    // Sort Options
    'sort.date': 'Release Date',
    'sort.price': 'Price',
    'sort.model': 'Model',
    'sort.asc': 'Ascending',
    'sort.desc': 'Descending',

    // Router Card
    'card.viewDetails': 'View Details',
    'card.addToCompare': 'Add to Compare',
    'card.removeFromCompare': 'Remove from Compare',
    'card.quickView': 'Quick View',

    // Quick View Modal
    'modal.viewFullDetails': 'View Full Details',
    'modal.close': 'Close',

    // Router Detail
    'detail.backToList': 'Back to List',
    'detail.buyNow': 'Buy Now',
    'detail.share': 'Share',
    'detail.specs': 'Detailed Specs',
    'detail.reviews': 'User Reviews',

    // Spec Table
    'spec.brand': 'Brand',
    'spec.model': 'Model',
    'spec.priceRange': 'Price Range',
    'spec.releaseYear': 'Release Year',
    'spec.wifiStandard': 'WiFi Standard',
    'spec.wirelessSpeed': 'Wireless Speed',
    'spec.cpu': 'CPU',
    'spec.chipset': 'Chipset',
    'spec.ram': 'RAM',
    'spec.flash': 'Flash',
    'spec.ports': 'Ports',
    'spec.antennas': 'Antennas',
    'spec.protocols': 'Protocols',
    'spec.dimensions': 'Dimensions',
    'spec.weight': 'Weight',
    'spec.features': 'Features',

    // Reviews
    'reviews.writeReview': 'Write Review',
    'reviews.nickname': 'Nickname',
    'reviews.yourNickname': 'Your nickname',
    'reviews.rating': 'Rating',
    'reviews.comment': 'Comment',
    'reviews.shareExperience': 'Share your experience...',
    'reviews.submit': 'Submit Review',
    'reviews.noReviews': 'No reviews yet, be the first!',
    'reviews.reviewCount': '{count} reviews',

    // Compare
    'compare.title': 'Parameter Comparison',
    'compare.noSelection': 'No Router Selected',
    'compare.noSelectionHint': 'Please select routers from the list to compare',
    'compare.browse': 'Browse Routers',
    'compare.clearAll': 'Clear All',
    'compare.selected': 'Selected',
    'compare.maxFour': 'Maximum 4 routers',

    // Usage Page
    'usage.title': 'Usage Guide',
    'usage.subtitle': 'Learn how to use RouterSpec for router queries and comparison',
    'usage.browse.title': 'Browse Router List',
    'usage.browse.1': 'Click "All Routers" in the top navigation to view the complete list',
    'usage.browse.2': 'Use filters to narrow down by brand, series, price and other conditions',
    'usage.browse.3': 'Click on a router card to view detailed parameters',
    'usage.compare.title': 'Add to Comparison List',
    'usage.compare.1': 'Click the "+Compare" button on router cards to add to comparison list',
    'usage.compare.2': 'You can compare up to 4 routers simultaneously',
    'usage.compare.3': 'Click the "-" button on the bottom comparison bar to remove routers',
    'usage.doCompare.title': 'Compare Routers',
    'usage.doCompare.1': 'Click the "Compare" button on the bottom comparison bar to enter comparison page',
    'usage.doCompare.2': 'View detailed parameter comparison in the comparison table',
    'usage.doCompare.3': 'Different parameter values are highlighted for quick identification',
    'usage.clear.title': 'Clear Comparison List',
    'usage.clear.1': 'Click the "Clear" button on the bottom comparison bar to clear all comparisons',
    'usage.clear.2': 'You can also remove individually by clicking the remove button on each router',

    // Disclaimer Page
    'disclaimer.title': 'Disclaimer',
    'disclaimer.subtitle': 'Please read the following terms carefully',
    'disclaimer.accuracy.title': 'Information Accuracy',
    'disclaimer.accuracy.1': 'RouterSpec strives to ensure the accuracy and completeness of router hardware parameter information, but does not guarantee absolute accuracy.',
    'disclaimer.accuracy.2': 'Product specifications may change over time. We recommend verifying the latest information through official channels before purchasing.',
    'disclaimer.accuracy.3': 'All parameters displayed on this website are for reference only and do not constitute any purchase advice or technical support.',
    'disclaimer.thirdParty.title': 'Third-Party Products',
    'disclaimer.thirdParty.1': 'All product names, brands, and trademarks mentioned on this website belong to their respective owners. RouterSpec has no affiliation or partnership with these companies.',
    'disclaimer.thirdParty.2': 'Product images and descriptions are for display purposes only and do not represent our endorsement or recommendation of any product.',
    'disclaimer.usage.title': 'Website Usage',
    'disclaimer.usage.1': 'RouterSpec reserves the right to modify or discontinue website services at any time without prior notice.',
    'disclaimer.usage.2': 'We are not responsible for any losses caused by website unavailability.',
    'disclaimer.usage.3': 'Users agreeing to use this website agree to the above terms.',
    'disclaimer.links.title': 'External Links',
    'disclaimer.links.1': 'This website may contain links to third-party websites. These links are provided solely for user convenience, and RouterSpec assumes no responsibility for the content, privacy policies, or practices of these external websites.',
    'disclaimer.lastUpdated': 'Last updated: February 2026',

    // Footer
    'footer.description': 'Router hardware parameter query and comparison tool to help you easily find the right router.',
    'footer.github': 'GitHub',
    'footer.quickLinks': 'Quick Links',
    'footer.about': 'About',
    'footer.allRouters': 'All Routers',
    'footer.compareTool': 'Compare Tool',
    'footer.copyright': 'All rights reserved.',

    // Share
    'share': 'Share',
    'share.copied': 'Copied!',

    // Comparison Bar
    'comparison.added': 'Added',
    'comparison.clear': 'Clear',
    'comparison.startCompare': 'Start Compare',

    // 404
    '404.title': '404 - Page Not Found',
    '404.message': 'Sorry, the page you are looking for does not exist or has been removed.',
    '404.backHome': 'Back to Home',
  },
  'zh-CN': {
    // Navigation
    'nav.allRouters': '所有路由器',
    'nav.compare': '对比',
    'nav.usage': '使用说明',
    'nav.disclaimer': '免责声明',

    // Hero
    'hero.title': '探索极致网络性能',
    'hero.subtitle': '专业的路由器硬件参数数据库。查询 CPU、内存、无线芯片方案，全方位对比，助你选出最强路由。',
    'hero.browse': '浏览数据库',
    'hero.startCompare': '开始对比',

    // Features
    'feature.hardware.title': '硬核参数',
    'feature.hardware.desc': '深入了解处理器架构、核心频率、内存大小及闪存类型。',
    'feature.wireless.title': '无线规格',
    'feature.wireless.desc': 'WiFi 6/6E/7 标准对比，MIMO 配置与无线速率详解。',
    'feature.compare.title': '性能对比',
    'feature.compare.desc': '多款机型同屏对比，优劣势一目了然，拒绝选择困难。',

    // Featured
    'featured.title': '热门机型',
    'featured.subtitle': '当前最受关注的高性能路由器',
    'featured.viewAll': '查看全部',

    // Router List
    'list.title': '所有路由器',
    'list.search': '搜索品牌或型号...',
    'list.filter': '筛选',
    'list.clearFilters': '清除筛选',
    'list.sort': '排序',
    'list.noResults': '未找到相关路由器',
    'list.noResultsHint': '尝试调整搜索词或筛选条件',
    'list.clearAll': '清除所有筛选',
    'list.brand': '品牌',
    'list.allBrands': '全部品牌',
    'list.wifiStandard': 'WiFi 标准',
    'list.page': '第',
    'list.of': '页，共',
    'list.totalPages': '页',

    // Sort Options
    'sort.date': '发布时间',
    'sort.price': '价格',
    'sort.model': '型号',
    'sort.asc': '升序',
    'sort.desc': '降序',

    // Router Card
    'card.viewDetails': '查看详情',
    'card.addToCompare': '添加对比',
    'card.removeFromCompare': '移除对比',
    'card.quickView': '快速预览',

    // Quick View Modal
    'modal.viewFullDetails': '查看完整详情',
    'modal.close': '关闭',

    // Router Detail
    'detail.backToList': '返回列表',
    'detail.buyNow': '购买链接',
    'detail.share': '分享',
    'detail.specs': '详细参数',
    'detail.reviews': '用户评价',

    // Spec Table
    'spec.brand': '品牌',
    'spec.model': '型号',
    'spec.priceRange': '价格区间',
    'spec.releaseYear': '发布年份',
    'spec.wifiStandard': 'WiFi 标准',
    'spec.wirelessSpeed': '无线速率',
    'spec.cpu': '处理器 (CPU)',
    'spec.chipset': '芯片组',
    'spec.ram': '内存 (RAM)',
    'spec.flash': '闪存 (Flash)',
    'spec.ports': '端口配置',
    'spec.antennas': '天线数量',
    'spec.protocols': '支持协议',
    'spec.dimensions': '尺寸',
    'spec.weight': '重量',
    'spec.features': '特性',

    // Reviews
    'reviews.writeReview': '撰写评价',
    'reviews.nickname': '昵称',
    'reviews.yourNickname': '您的昵称',
    'reviews.rating': '评分',
    'reviews.comment': '评论内容',
    'reviews.shareExperience': '分享您的使用体验...',
    'reviews.submit': '提交评价',
    'reviews.noReviews': '暂无评价，快来抢沙发吧！',
    'reviews.reviewCount': '{count} 条评价',

    // Compare
    'compare.title': '参数对比',
    'compare.noSelection': '未选择路由器',
    'compare.noSelectionHint': '请先从列表中选择路由器加入对比',
    'compare.browse': '去浏览路由器',
    'compare.clearAll': '清空对比',
    'compare.selected': '已选',
    'compare.maxFour': '最多 4 款',

    // Usage Page
    'usage.title': '使用说明',
    'usage.subtitle': '了解如何使用 RouterSpec 进行路由器查询和对比',
    'usage.browse.title': '浏览路由器列表',
    'usage.browse.1': '点击顶部导航栏的"所有路由器"查看完整列表',
    'usage.browse.2': '使用筛选器按品牌、系列、价格等条件过滤',
    'usage.browse.3': '点击路由器卡片查看详细参数',
    'usage.compare.title': '添加到对比列表',
    'usage.compare.1': '在路由器卡片上点击"+对比"按钮添加到对比列表',
    'usage.compare.2': '最多可同时对比 4 款路由器',
    'usage.compare.3': '点击底部对比栏的"-"按钮移除路由器',
    'usage.doCompare.title': '对比路由器',
    'usage.doCompare.1': '点击底部对比栏的"对比"按钮进入对比页面',
    'usage.doCompare.2': '在对比表格中查看各款路由器的详细参数对比',
    'usage.doCompare.3': '不同参数值会高亮显示，方便快速识别差异',
    'usage.clear.title': '清空对比列表',
    'usage.clear.1': '点击底部对比栏的"清空"按钮一键清空所有对比',
    'usage.clear.2': '也可以逐个点击路由器上的移除按钮',

    // Disclaimer Page
    'disclaimer.title': '免责声明',
    'disclaimer.subtitle': '请仔细阅读以下条款',
    'disclaimer.accuracy.title': '信息准确性',
    'disclaimer.accuracy.1': 'RouterSpec 尽力确保所提供的路由器硬件参数信息的准确性和完整性，但不保证信息的绝对准确性。产品规格可能会随时间变化，我们建议在购买前通过官方渠道核实最新信息。',
    'disclaimer.accuracy.2': '本网站展示的所有参数仅供参考，不构成任何购买建议或技术支持。因使用本网站信息而造成的任何损失，RouterSpec 不承担任何责任。',
    'disclaimer.thirdParty.title': '第三方产品',
    'disclaimer.thirdParty.1': '本网站提及的所有产品名称、品牌、商标均归其各自所有者所有。RouterSpec 与这些公司没有任何关联或合作关系。',
    'disclaimer.thirdParty.2': '产品的图片、描述等内容仅用于展示目的，不代表我们对任何产品的认可或推荐。',
    'disclaimer.usage.title': '网站使用',
    'disclaimer.usage.1': 'RouterSpec 保留随时修改或中断网站服务的权利，无需提前通知。',
    'disclaimer.usage.2': '我们不对因网站不可用而造成的任何损失负责。',
    'disclaimer.usage.3': '用户使用本网站即表示同意上述条款。如有任何疑问，请通过 GitHub 联系我们。',
    'disclaimer.links.title': '外部链接',
    'disclaimer.links.1': '本网站可能包含指向第三方网站的链接。这些链接仅为方便用户而提供，RouterSpec 不对这些外部网站的内容、隐私政策或做法承担任何责任。',
    'disclaimer.lastUpdated': '最后更新：2026年2月',

    // Footer
    'footer.description': '路由器硬件参数查询与对比工具，帮助你轻松找到适合的路由器。',
    'footer.github': 'GitHub',
    'footer.quickLinks': '快速链接',
    'footer.about': '关于',
    'footer.allRouters': '所有路由器',
    'footer.compareTool': '对比工具',
    'footer.copyright': 'All rights reserved.',

    // Share
    'share': '分享',
    'share.copied': '已复制',

    // Comparison Bar
    'comparison.added': '已选',
    'comparison.clear': '清空',
    'comparison.startCompare': '开始对比',

    // 404
    '404.title': '404 - 页面未找到',
    '404.message': '抱歉，您访问的页面不存在或已被移除。',
    '404.backHome': '返回首页',
  }
} as const;

export type TranslationKey = keyof typeof translations['zh-CN'];

export function t(key: TranslationKey, locale: Locale = defaultLocale): string {
  return translations[locale][key] || translations['zh-CN'][key] || key;
}

export function interpolate(str: string, values: Record<string, string | number>): string {
  return str.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? `{${key}}`));
}
