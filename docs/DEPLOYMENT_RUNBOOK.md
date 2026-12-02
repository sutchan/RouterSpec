# RouterSpec 部署 Runbook

> 适用版本：`v0.13.29`　|　配套文档：[02 安装部署指南](./02-deployment.md)　|　最后更新：`2026-12-02`
> 本文只记录可复现的部署口径与已实测记录；生产域名实际注入值仍由运维负责人在部署环境核验（任务 `VERIFY-02`）。

## 1. 环境与变量

| 变量                      | 设置时机 | 当前口径                                                    | 说明                             |
| ------------------------- | -------- | ----------------------------------------------------------- | -------------------------------- |
| `NEXT_PUBLIC_SITE_URL`    | 构建期   | 生产域名 `https://router.appti.cn`（`next.config.ts` 默认） | 变更必须重新构建，运行时修改无效 |
| `NEXT_PUBLIC_BUILD_ID`    | 构建期   | 未显式注入时按 `yymmddhhmm` 生成                            | CI 可显式覆盖；页脚 build 编号   |
| `NEXT_PUBLIC_APP_VERSION` | 构建期   | 自动读取 `package.json` 的 `version`                        | 页脚版本号，禁止另设常量副本     |
| `PORT` / `HOSTNAME`       | 运行时   | `3000` / `0.0.0.0`                                          | standalone 与容器启动参数        |

生产构建命令：

```bash
NEXT_PUBLIC_SITE_URL=https://router.appti.cn \
NEXT_PUBLIC_BUILD_ID=2611291000 \
npm run build
```

## 2. Standalone 部署

```bash
npm ci
npm run build:data
NEXT_PUBLIC_SITE_URL=https://router.appti.cn npm run build

cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
PORT=3000 HOSTNAME=0.0.0.0 node .next/standalone/server.js
```

容器部署：

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://router.appti.cn -t routerspec:0.13.29 .
docker run --rm -p 3000:3000 -e NODE_ENV=production routerspec:0.13.29
```

## 3. 上线验证

```bash
curl -sS -o /dev/null -w 'home:%{http_code}\n' https://router.appti.cn/
curl -sS https://router.appti.cn/ | grep -o '<link rel="canonical"[^>]*>'
curl -sS https://router.appti.cn/sitemap.xml | head -5
curl -sS -o /dev/null -w '404:%{http_code}\n' https://router.appti.cn/routers/does-not-exist
curl -sS -o /dev/null -w 'index:%{http_code}\n' https://router.appti.cn/data/routers.index.json
curl -sS -o /dev/null -w 'full-data:%{http_code}\n' https://router.appti.cn/data/routers.json
```

预期：`home/index` 为 200，`404` 为 404，`full-data` 为 404（全量数据已移出 `public/`），canonical 与 sitemap 域名与 `NEXT_PUBLIC_SITE_URL` 一致。

## 4. 回滚

1. 切回上一版构建产物或镜像标签，不直接回滚源码后热替换运行目录。
2. 数据回滚时 `data/routers.json` 与 `public/data/routers.index.json` 成对回退，并重跑 `npm run build:data`。
3. 回滚后重复第 3 节验证；若域名注入值变更，必须用对应 `NEXT_PUBLIC_SITE_URL` 重新构建。

## 5. 演练记录

### 5.1 本地 standalone 演练（2026-11-29）

> 本机默认 `.next/standalone` 被 IDE 文件锁占用，使用 `NEXT_DIST_DIR=.tmp/next-build` 输出到全新目录完成等价演练；该目录为临时产物，验证后清理。

执行：

```bash
NODE_OPTIONS= NEXT_DIST_DIR=.tmp/next-build npm run build
cp -r public .tmp/next-build/standalone/public
mkdir -p .tmp/next-build/standalone/.next
cp -r .tmp/next-build/static .tmp/next-build/standalone/.next/static
PORT=3102 HOSTNAME=127.0.0.1 node .tmp/next-build/standalone/server.js
```

实测结果（本机 `http://127.0.0.1:3102`）：

| 检查项       | 结果                                                                                          |
| ------------ | --------------------------------------------------------------------------------------------- |
| 首页         | `200`                                                                                         |
| canonical    | `<link rel="canonical" href="https://router.appti.cn"/>`                                      |
| 三语链接     | `hrefLang="zh"` / `zh-Hant` / `en` / `x-default` 四个 `<link rel="alternate">`                |
| 精简索引     | `200`                                                                                         |
| 全量数据端点 | `404`（已移出 `public/`）                                                                     |
| 未知详情页   | `404`                                                                                         |
| 安全响应头   | CSP（生产强制 / 开发 Report-Only）、nosniff、Referrer-Policy、Permissions-Policy、HSTS 均存在 |
| 静态资源复制 | `public/` 与 `.next/static` 复制到 standalone 后可正常访问                                    |

该记录仅证明本地产物与配置口径一致；生产域名注入与 CI 首次全绿仍需按 `VERIFY-01` / `VERIFY-02` 在外部环境确认。
