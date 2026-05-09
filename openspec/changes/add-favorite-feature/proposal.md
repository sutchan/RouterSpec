# 变更：添加收藏功能

## 为什么
当前用户无法收藏感兴趣的路由器，每次访问都需要重新搜索和筛选。添加收藏功能可以提升用户体验，让用户快速访问关注的路由器。

## 变更内容
- 添加路由器收藏功能
- 在路由器卡片和详情页添加收藏按钮
- 创建收藏页面展示用户收藏的路由器
- 收藏数据持久化到 LocalStorage

## 影响
- 受影响的规范：router-list、router-detail
- 受影响的代码：router-card.tsx、router-detail/page.tsx
- 新增页面：app/favorites/page.tsx
- 新增 Context：context/favorite-context.tsx
