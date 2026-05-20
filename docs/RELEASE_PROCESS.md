# RouterSpec 发布流程

## 版本管理规范

### 版本号格式
项目使用语义化版本 (SemVer) 格式：`MAJOR.MINOR.PATCH`
- **MAJOR**: 重大架构变更或破坏性更新
- **MINOR**: 新功能添加（向后兼容）
- **PATCH**: Bug 修复和小型改进

当前版本：`0.7.1`

### 版本文件清单
所有源代码文件必须包含版本注释：
```typescript
// Version: v0.7.1
```

需要更新的文件清单：
- `package.json` - `"version": "0.7.1"`
- `lib/constants.ts` - `export const APP_VERSION = '0.7.1'`
- 所有 `.ts` 和 `.tsx` 文件的版本注释

## 发布前检查清单

### 1. 代码审查
- [ ] 运行 `npm run lint` 确保无 ESLint 错误
- [ ] 运行 `npm run build` 确保构建成功
- [ ] 手动测试所有核心功能
- [ ] 检查版本号是否统一

### 2. 文档更新
- [ ] 更新 `changelog.md` 记录新版本变更
- [ ] 更新 `openspec/project.md` 版本号
- [ ] 更新 `README.md` 版本徽章（如有必要）
- [ ] 更新 `metadata.json` 版本信息

### 3. Git 操作
```bash
# 创建新分支
git checkout -b release/v0.7.2

# 提交更改
git add .
git commit -m "chore: bump version to v0.7.2"

# 创建标签
git tag -a v0.7.2 -m "Release v0.7.2"

# 推送到远程
git push origin main
git push origin v0.7.2
```

## 发布流程

### 开发阶段
1. 在 `changelog.md` 中记录所有变更
2. 保持版本号为开发版本（如 `0.7.2-dev`）

### 预发布阶段
1. 更新所有文件版本号
2. 运行完整测试
3. 执行代码审查
4. 更新所有文档

### 正式发布
1. 确保所有检查项通过
2. 合并到 main 分支
3. 创建 Git 标签
4. 构建生产版本
5. 部署上线

## 自动版本更新脚本

创建 `scripts/bump-version.js`：
```javascript
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const newVersion = process.argv[2];
if (!newVersion) {
  console.error('请提供版本号：node bump-version.js 0.7.2');
  process.exit(1);
}

const version = `v${newVersion}`;

// 更新 package.json
const packageJson = JSON.parse(fs.readFileSync('package.json'));
packageJson.version = newVersion;
fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2));

// 更新 constants.ts
let constants = fs.readFileSync('lib/constants.ts', 'utf-8');
constants = constants.replace(/APP_VERSION = '[\d.]+'/, `APP_VERSION = '${newVersion}'`);
fs.writeFileSync('lib/constants.ts', constants);

// 更新所有文件的版本注释
const files = execSync('find . -name "*.ts" -o -name "*.tsx" | grep -v node_modules')
  .toString()
  .split('\n')
  .filter(Boolean);

files.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf-8');
    const updated = content.replace(/Version: v[\d.]+/, `Version: ${version}`);
    if (content !== updated) {
      fs.writeFileSync(file, updated);
      console.log(`已更新: ${file}`);
    }
  } catch (err) {
    console.error(`错误: ${file}`, err.message);
  }
});

console.log(`\n版本已更新至 ${version}`);
```

## 回滚流程

如需回滚到上一个版本：
```bash
# 查看标签
git tag -l

# 检出上一个标签
git checkout v0.7.1

# 或创建回滚分支
git checkout -b rollback-v0.7.2 v0.7.1
```

## 持续集成 (CI/CD)

建议配置 GitHub Actions 自动执行：
- 构建测试
- 运行测试套件
- 自动部署

## 联系人

如有问题，请联系项目维护者 Sut (https://github.com/sutchan)
