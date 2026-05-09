# RouterSpec - OpenSpec 项目约定

## 项目概述
**项目名称**: RouterSpec
**版本**: v0.7.0
**描述**: 一个路由器硬件参数查询与对比网站，支持 83 款路由器（15 个品牌）进行横向对比。

## 核心功能
- 路由器列表浏览和搜索
- 详细参数展示
- 多机型对比（最多 4 款）
- 用户评价系统
- 快速预览功能
- 筛选和排序
- 多语言支持（中文/英文）

## 技术栈
- **框架**: Next.js 15.4.9 (App Router)
- **样式**: Tailwind CSS 4.1.11
- **图标**: Lucide React 0.553.0
- **动画**: Motion 12.23.24

## OpenSpec 约定

### 目录结构
```
openspec/
├── project.md              # 项目约定（本文件）
├── AGENTS.md               # AI 助手说明
├── specs/                  # 当前事实 - 已构建的功能
│   └── [capability]/       # 单个功能
│       └── spec.md         # 需求和场景
└── changes/                # 提案 - 待实现的变更
    ├── [change-name]/      # 变更目录（kebab-case，动词开头）
    │   ├── proposal.md     # 提案说明
    │   ├── tasks.md        # 任务清单
    │   ├── design.md       # 技术设计（可选）
    │   └── specs/          # 增量规范
    │       └── [capability]/
    │           └── spec.md
    └── archive/            # 已完成的变更归档
```

### 命名规范
- **功能 ID**: 动词-名词格式，如 `router-list`、`router-detail`
- **变更 ID**: 动词开头的 kebab-case，如 `add-favorite-feature`、`update-router-card`
- **文件命名**: 使用小写字母和连字符

### 规范格式
- 每个功能规范文件包含 `## Requirements` 章节
- 每个需求使用 `### Requirement:` 标题
- 每个需求至少包含一个 `#### Scenario:`
- 场景使用 `- **WHEN**`、`- **THEN**`、`- **AND**` 格式

### 工作流程
1. **创建变更提案**: 在 `changes/` 下创建新目录
2. **编写规范增量**: 在 `changes/[id]/specs/` 下添加规范
3. **验证**: 运行 `openspec validate [id] --strict`
4. **实现**: 按照 `tasks.md` 完成任务
5. **归档**: 部署后移动到 `archive/YYYY-MM-DD-[id]/`

## 现有功能清单

| 功能 ID | 描述 | 状态 |
|---------|------|------|
| router-list | 路由器列表展示、筛选、排序 | 已实现 |
| router-detail | 路由器详情展示、用户评价 | 已实现 |
| comparison | 路由器对比功能 | 已实现 |
| home-page | 首页展示、热门推荐 | 已实现 |
| reviews | 用户评价系统 | 已实现 |
| i18n | 多语言支持 | 已实现 |
| navigation | 导航栏、对比栏 | 已实现 |
| footer | 页脚展示、统计数据 | 已实现 |
| search | 下拉框搜索功能 | 已实现 |

## 待处理变更
- `add-favorite-feature`: 添加路由器收藏功能

## 版本历史
- **v0.7.0**: 初始 OpenSpec 规范完善
