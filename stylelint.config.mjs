// Tailwind CSS 4 的自定义 at-rule 需加入白名单，避免误报
const config = {
  rules: {
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: [
          'tailwindcss',
          'theme',
          'utility',
          'variant',
          'custom-variant',
          'source',
          'apply',
          'layer',
        ],
      },
    ],
    'block-no-empty': true,
    'color-no-invalid-hex': true,
    'declaration-block-no-duplicate-properties': true,
    'no-duplicate-selectors': true,
  },
};

export default config;
