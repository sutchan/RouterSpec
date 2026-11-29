# 规范覆盖分析（当前态）

> 复核日期：2026-11-29　|　项目版本：v0.13.28
> 本报告分析 `docs/specs/` 功能规范对实际代码实现的覆盖情况。历史版本复核记录见 git 历史。

## 一、结论

**19 个功能模块全部有对应规范，覆盖率 100%，规范体系足以支撑开发与重构。**

## 二、规范清单（19 个）

| 规范                                             | 主要功能                                                 |
| ------------------------------------------------ | -------------------------------------------------------- |
| [router-list](specs/router-list/spec.md)         | 列表展示、品牌/标准筛选、排序、搜索、分页                |
| [router-detail](specs/router-detail/spec.md)     | 详情展示、用户评价、添加对比、分享                       |
| [comparison](specs/comparison/spec.md)           | 对比列表管理、对比表格、移除/清空、持久化                |
| [home-page](specs/home-page/spec.md)             | Hero、统计卡片、功能卡片、热门推荐、分享                 |
| [settings](specs/settings/spec.md)               | 应用设置面板（外观/语言/主图/排序/每页数/紧凑/减少动画） |
| [footer](specs/footer/spec.md)                   | 页脚展示、统计数据、快速链接、版本标识                   |
| [i18n](specs/i18n/spec.md)                       | 三语支持、翻译函数、插值、回退链、语言持久化             |
| [navigation](specs/navigation/spec.md)           | 顶部导航、导航链接、底部对比栏、移动端适配               |
| [reviews](specs/reviews/spec.md)                 | 评价数据结构、展示、提交、持久化、校验                   |
| [search](specs/search/spec.md)                   | 下拉搜索、防抖、高亮、空结果处理                         |
| [theme](specs/theme/spec.md)                     | 深/浅主题切换、持久化、引导脚本                          |
| [toast](specs/toast/spec.md)                     | 消息提示（4 类）、自动消失、手动移除                     |
| [error-boundary](specs/error-boundary/spec.md)   | 错误捕获、回退 UI、重试                                  |
| [usage-page](specs/usage-page/spec.md)           | 使用说明页                                               |
| [disclaimer-page](specs/disclaimer-page/spec.md) | 免责声明页                                               |
| [not-found](specs/not-found/spec.md)             | 404 页                                                   |
| [seo](specs/seo/spec.md)                         | Sitemap、Robots、JSON-LD、元数据                         |
| [storage](specs/storage/spec.md)                 | 存储抽象、类型校验、错误处理                             |
| [constants](specs/constants/spec.md)             | 常量统一管理                                             |

## 三、覆盖统计

| 类别                                                     | 数量   | 覆盖率   |
| -------------------------------------------------------- | ------ | -------- |
| 核心业务（list/detail/comparison/home/reviews/settings） | 6      | 100%     |
| 导航与展示（navigation/footer/search）                   | 3      | 100%     |
| 体验（i18n/theme/toast/error-boundary）                  | 4      | 100%     |
| 页面（usage/disclaimer/not-found）                       | 3      | 100%     |
| 基础设施（seo/storage/constants）                        | 3      | 100%     |
| **合计**                                                 | **19** | **100%** |

## 四、维护约定

- 新增功能：**先写 spec 再实现**（流程见 `docs/AGENTS.md` §3），并同步更新本清单。
- 发现规范与代码不符：及时回写 spec，保持「specs 是事实」。
- 原 OpenSpec CLI 提案工作流已停用，本报告随 specs 直接维护，不再走归档流程。
