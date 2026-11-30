# Contributing

感谢参与 **NewHot for DeepSeek Harness**。这份文档说明本地开发、FSD 约定和提交前检查。

## 范围

- 这个插件是 [newhot.org](https://newhot.org/) 的只读索引：频道、二级分类、最近 7 天文章元数据。
- 文章正文、账号、收藏、订阅等能力属于网站，不放进插件。
- 数据来自 `https://api.newhot.org`。频道或文章有问题，请先在 newhot.org 修正内容，而不是在插件里硬编码。

参与本项目即表示同意遵守 [Code of Conduct](./CODE_OF_CONDUCT.md)。安全问题请按 [SECURITY.md](./SECURITY.md) 的方式报告。

## 本地开发

前置条件：

- Node.js ≥ 22.6
- 可用的 `dsh` CLI 与 `web` profile

```bash
git clone https://github.com/yacuo/newhot-plugin.git
cd newhot-plugin
npm install
npm run build
dsh plugin --profile web add file:$PWD
```

然后重启宿主，刷新页面，在侧边栏打开 **NewHot**。

`ops/start-dev.sh` 会重新构建、同步到 profile 并重启 `dsh web`；`ops/stop-dev.sh` 停止它。安装后的 profile 副本不是软链接，改完源码必须重新同步。

```bash
./ops/start-dev.sh
./ops/start-dev.sh --local-api
./ops/stop-dev.sh
```

## 项目结构

```text
src/
├─ app/         入口、slots、样式注入
├─ pages/       newhot-index
├─ widgets/     channel-nav, article-feed
├─ features/    subcategory-tabs, infinite-scroll
├─ entities/    article, channel
└─ shared/      config, lib, ui
```

写代码时遵守：

1. **依赖只向下**：`app → pages → widgets → features → entities → shared`，slice 不能反向引用上层。
2. **通过 `index.ts` 引用 slice**，不要直接 import 内部的 `ui/` 或 `model/`。
3. **界面文案用中文**，与 NewHot 站点一致。
4. **URL 集中在 [`src/shared/config`](./src/shared/config/index.ts)**，不要在组件里散落 newhot.org / api.newhot.org 地址。
5. **不新增运行时依赖**；React 与宿主模块由 DSH 提供。
6. **保持只读**：不抓正文、不加账号、不做插件侧代理。

## 检查

提交 PR 前运行：

```bash
npm run typecheck
npm test
npm run build
```

也可以一次跑完：

```bash
npm run check
```

`npm test` 通过 `tsx` 调用 Node 内置的 `node --test`。改动 normalize、聚合或格式化逻辑时，请在 [`tests/`](./tests) 补充或更新测试。

## Pull Request

- 一个 PR 只做一件事，不要把重构和行为变更混在一起。
- 说明改了什么、为什么改；UI 改动附上亮色/暗色截图和视口宽度。
- 用户可见行为或命令变化时同步更新 [README.md](./README.md) 和 [CHANGELOG.md](./CHANGELOG.md)。
- 提交信息保持简短、祈使句，例如 `fix: reset the list when switching channels`。
- 新 Issue / PR 可以直接使用仓库里的模板。
