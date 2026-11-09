// 提交前仅处理暂存文件，避免全仓格式化造成无关改动
const config = {
  '*.{ts,tsx,js,mjs}': ['eslint --fix', 'prettier --write'],
  '*.css': ['stylelint --fix', 'prettier --write'],
  '*.{json,md,yml,yaml}': ['prettier --write'],
};

export default config;
