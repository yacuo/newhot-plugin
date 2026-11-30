# NewHot for DeepSeek Harness

[![NewHot](https://img.shields.io/badge/NewHot-newhot.org-3b5bff?style=flat-square)](https://newhot.org/)
[![API](https://img.shields.io/badge/API-api.newhot.org-0ea5e9?style=flat-square)](https://api.newhot.org/v1/meta)
[![CI](https://github.com/yacuo/newhot-plugin/actions/workflows/ci.yml/badge.svg)](https://github.com/yacuo/newhot-plugin/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-22c55e?style=flat-square)](LICENSE)

**在 DeepSeek Harness 侧边栏里浏览 NewHot 的 AI 资讯索引，详情留在 [newhot.org](https://newhot.org/)。**

[NewHot](https://newhot.org/) 按发布时间整理大模型、AI 编程、AI 办公、AI 创作与故障排查领域的官方动态。这个插件把最近 7 天的文章索引放进 DSH 侧边栏：左侧选频道，右侧看二级分类与文章列表，点任意一条跳到 [newhot.org](https://newhot.org/) 的完整文章。频道页、文章正文与维护信息都留在站点上，插件只保留索引。

> 插件只读取文章标题、描述、分类和链接，不抓取正文，也不在插件内做文章详情。

![NewHot 面板在 DeepSeek Harness 中展示频道、二级分类与文章列表](./docs/screenshot-newhot.png)

## 功能

- **侧边栏入口** — NewHot 与内置 Plugins、Schedules 同一组，不在设置弹窗里。
- **精选 + 5 个频道** — 精选聚合全站最近 7 天更新，另外 5 个频道与 [newhot.org](https://newhot.org/) 一致。
- **二级分类** — 频道页头部提供“全部 + 该频道的二级分类”，带文章数。
- **滚动加载** — 每批 20 条，滚动到底自动加载，也可以手动点“加载更多”。
- **所有外链指向 NewHot** — 品牌、频道页和文章页都在 [newhot.org](https://newhot.org/)，例如 [newhot.org/llm/](https://newhot.org/llm/) 与 [newhot.org/ai-coding/](https://newhot.org/ai-coding/)。
- **只读** — 没有账号、没有本地写入、没有模型调用、没有正文抓取。
- **主题适配** — 使用宿主 `--dsw-*` 变量，亮色/暗色主题自动跟随。

## 安装

```bash
dsh plugin --profile web add dsh-plugin-newhot
```

重启 `dsh web`，刷新页面，在左侧边栏打开 **NewHot**。更多使用说明与频道内容见 [newhot.org](https://newhot.org/)。

### 从源码安装

需要 Node.js ≥ 22.6，以及安装了 `web` profile 的 DSH。

```bash
git clone https://github.com/yacuo/newhot-plugin.git
cd newhot-plugin
npm install
npm run build
dsh plugin --profile web add file:$PWD
```

## 使用

1. 在 DSH 侧边栏打开 **NewHot**。
2. 左侧选 **精选** 或某个频道，右侧切换“全部 / 二级分类”。
3. 滚动浏览文章，点击任意一条打开 [newhot.org](https://newhot.org/) 上的完整文章。
4. 顶部的 **打开网站**、品牌块和空分类出口都指向 [newhot.org](https://newhot.org/)。
5. 更新频率低的频道在 7 天内可能没有文章，面板会显示空态并给出站点入口；网站仍然保留完整历史。

## 数据与接口

插件请求两个只读接口：

- `GET /v1/channels`：频道、二级分类与展示信息
- `GET /v1/articles/all`：最近 7 天的文章元数据

接口由 [api.newhot.org](https://api.newhot.org/v1/meta) 提供，返回标题、描述、分类与原文链接，不返回正文。频道和文章的完整内容维护在 [newhot.org](https://newhot.org/)。

每次请求都带：

```text
X-NewHot-Client: dsh-plugin-newhot/<version>
```

`newhot-api` 会识别这个官方客户端标识并跳过限流计数；普通请求仍按原有规则限流。该标识是限流豁免，不是安全凭证。

## 架构

客户端遵循 **Feature-Sliced Design**，依赖只向下流动：

```text
src/
├─ app/         入口、样式注入、sidebar.panellist + main 注册
├─ pages/       newhot-index：页面组合、数据加载、频道/分类状态
├─ widgets/     channel-nav · article-feed
├─ features/    subcategory-tabs · infinite-scroll
├─ entities/    article · channel：类型与 normalize
└─ shared/      config · lib · ui
```

规则：

1. 依赖方向固定：`app → pages → widgets → features → entities → shared`。
2. 每个 slice 只通过自己的 `index.ts` 暴露能力。
3. 站点与 API 地址统一放在 [`src/shared/config`](./src/shared/config/index.ts)。
4. 不新增运行时依赖；React 由 DSH 宿主提供。
5. 插件保持只读，不做代理、不读正文、不写本地数据。
6. 外部贡献按 [CONTRIBUTING.md](./CONTRIBUTING.md) 的 FSD 约定与检查清单执行。

宿主一半 [index.js](./index.js) 是空的 `apply()`；浏览器端在 [src/app/index.tsx](./src/app/index.tsx) 注册 `sidebar.panellist` 和 `main`。构建由 tsdown 产出单个 CommonJS 浏览器 bundle。

## 开发

```bash
npm install
npm run typecheck
npm test
npm run build
```

`npm test` 通过 `tsx` 调用 Node 内置的 `node --test`，覆盖 normalize、频道聚合、滚动列表与格式化逻辑。

### 本地宿主

`ops/start-dev.sh` 会构建客户端、同步到 `~/.dsh/profiles/web/node_modules/dsh-plugin-newhot` 并重启 `dsh web`；`ops/stop-dev.sh` 停止它。

```bash
./ops/start-dev.sh                 # 直连 https://api.newhot.org
./ops/start-dev.sh --local-api     # 启动本地 newhot-api（wrangler dev，8788）
./ops/start-dev.sh --skip-build    # 复用当前构建产物
./ops/stop-dev.sh
```

安装后的 profile 副本不是软链接，改完源码要重新跑 `start-dev.sh` 同步。

## 贡献

欢迎提交 Issue 与 Pull Request。参与本项目即表示同意遵守 [Code of Conduct](./CODE_OF_CONDUCT.md)。提问前可以先看 [newhot.org](https://newhot.org/) 上的内容是否已经更新；频道或文章本身的问题请在站点内容里修正，而不是在插件里硬编码。

- 开发环境、FSD 约定与提交前检查见 [CONTRIBUTING.md](./CONTRIBUTING.md)。
- Bug、兼容性与功能建议请走 [GitHub Issues](https://github.com/yacuo/newhot-plugin/issues)。
- 版本变更见 [CHANGELOG.md](./CHANGELOG.md)。
- 提交 PR 前至少跑 `npm run check`。

## 安全

这个插件不处理账号、凭证或文章正文，只向 [api.newhot.org](https://api.newhot.org/v1/meta) 发起只读 HTTP 请求。安全问题的报告方式见 [SECURITY.md](./SECURITY.md)，不要在公开 issue 中粘贴真实凭证或个人信息。

## License

[MIT](./LICENSE) © NewHot

---

Maintained by the NewHot team · [newhot.org](https://newhot.org/)
