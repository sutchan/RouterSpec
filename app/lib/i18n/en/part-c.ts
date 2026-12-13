// Filename: app/lib/i18n/en/part-c.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';

// 语言包第 3 部分：免责声明、设置、页脚与分享
export const enPartC: NestedTranslations = {
  disclaimer: {
    title: 'Disclaimer',
    subtitle: 'Please read the following terms carefully',
    accuracy: {
      title: 'Information Accuracy',
      '1': 'RouterSpec strives to ensure the accuracy and completeness of router hardware parameter information, but does not guarantee absolute accuracy.',
      '2': 'Product specifications may change over time. We recommend verifying the latest information through official channels before purchasing.',
    },
    thirdParty: {
      title: 'Third-Party Products',
      '1': 'All product names, brands, and trademarks mentioned on this website belong to their respective owners. RouterSpec has no affiliation or partnership with these companies.',
      '2': 'Product images and descriptions are for display purposes only and do not represent our endorsement or recommendation of any product.',
    },
    settings: {
      title: 'App Settings',
      showModelImage: 'Product Model Image',
      showModelImageDesc:
        'When on, the model photo is shown first; models without a real photo fall back to the brand logo at about 30% size. When off, a neutral placeholder is always shown.',
      close: 'Close',
    },
    usage: {
      title: 'Website Usage',
      '1': 'RouterSpec reserves the right to modify or discontinue website services at any time without prior notice.',
      '2': 'We are not responsible for any losses caused by website unavailability.',
      '3': 'Users agreeing to use this website agree to the above terms.',
    },
    links: {
      title: 'External Links',
      '1': 'This website may contain links to third-party websites. These links are provided solely for user convenience, and RouterSpec assumes no responsibility for the content, privacy policies, or practices of these external websites.',
    },
    lastUpdated: 'Last updated: February 2026',
  },
  settings: {
    title: 'App Settings',
    showModelImage: 'Product Model Image',
    showModelImageDesc:
      'When on, the model photo is shown first; models without a real photo fall back to the brand logo at about 30% size. When off, a neutral placeholder is always shown.',
    defaultSort: 'Default Sort',
    defaultSortDesc: 'Sort order applied when entering the router list.',
    pageSize: 'Page Size',
    pageSizeDesc: 'Number of routers shown per page in the list.',
    compactDensity: 'Compact Density',
    compactDensityDesc: 'Smaller cards and tighter spacing to show more models per screen.',
    reduceMotion: 'Reduce Motion',
    reduceMotionDesc: 'Disable transitions and animations to reduce visual distraction.',
    appearance: 'Appearance',
    appearanceDesc: 'Choose the light or dark theme for the app.',
    language: 'Language',
    languageDesc: 'Set the interface display language.',
    close: 'Close',
  },
  toast: {
    compareAdded: 'Added to comparison',
    compareRemoved: 'Removed from comparison',
    compareMax: 'You can compare at most 4 routers',
    dismiss: 'Dismiss',
  },
  footer: {
    description:
      'Router hardware parameter query and comparison tool to help you easily find the right router.',
    github: 'GitHub',
    allRouters: 'All Routers',
    compareTool: 'Compare Tool',
    copyright: 'All rights reserved.',
    groups: {
      explore: 'Explore',
      resources: 'Resources',
      about: 'About',
    },
    links: {
      about: 'About us',
      privacy: 'Privacy',
      terms: 'Terms of use',
      sources: 'Data sources',
      releases: 'Releases',
      repository: 'Source code',
      issues: 'Issues',
    },
    stats: {
      routers: '{count} routers',
      brands: '{count} brands',
      updating: 'Continuously updated',
    },
  },
  share: {
    label: 'Share',
    copied: 'Copied!',
    text1: 'Found a professional router hardware spec database for your next purchase.',
    text2: 'Compare CPU, RAM and wireless chipsets of routers side by side.',
    text3: 'A must-have router spec comparison tool for hardware enthusiasts.',
    failed: 'Copy failed. Please check clipboard permissions.',
  },
  comparison: {
    added: 'Added',
    clear: 'Clear',
    startCompare: 'Start Compare',
  },
};
