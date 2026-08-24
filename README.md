# dsh-skin-lab

**Skin Lab（皮肤实验室）** — 面向 DSH 皮肤作者的浏览器内开发工具，作为官方形态的动态插件（`dsh.bundle`）安装，不改 DSH 源码。

> 与已有的 `dsh-skin-studio`（皮肤管理与分享）不同，Skin Lab 是**开发工具**：token 目录 + 实时试穿 + 主题固化，面向正在创作皮肤的开发者。

## 功能

- **Token 浏览器**：内置官方 `--dsw-*` 主题变量全目录（169 项：语义 Alias / 组件 Specific / 色板 Static / 排版与其他），带实时生效值、明暗双值色块、分组与搜索；
- **实时试穿**：点击 token 行展开 light/dark 编辑器，修改即时通过官方 `theme.overrideTokens` 生效；关闭面板自动还原，不影响持久设置；
- **导出**：试穿结果一键复制/下载为 override JSON（`{ name, overrides: { token: { light, dark } } }`），可直接交给皮肤加载器或作为皮肤起点；
- **固化为主题**：把试穿结果注册成可选主题（官方 `theme.register`），在「设置 → 通用 → 外观」里切换预览。

## 安装

```sh
dsh plugin --profile web add dsh-skin-lab
```

开发调试（本地 checkout）：

```sh
dsh plugin --profile web add ./path/to/dsh-skin-lab
```

## 给皮肤作者的工作流

1. 打开 **设置 → 皮肤实验室**；
2. 在 Alias 组里挑语义 token（背景、文字、边框、状态色…），展开并修改 light/dark 值，界面即时变化；
3. 满意后「固化为主题」预览明暗切换效果，或「复制 JSON」拿 override 清单；
4. 把 JSON 交给你自己的皮肤加载器（`styles.insert` / 皮肤中心），或基于它写皮肤 CSS。

## 开发

```sh
pnpm install    # 安装依赖
pnpm build      # 构建 lib/index.js + lib/client.js
pnpm test       # vitest（含白屏回归测试）
pnpm typecheck  # tsc 类型检查
```

## Token 目录维护

`src/client/token-catalog.generated.ts` 由脚本从 DSH checkout 的
`packages/client/ui-theme/src/styles/` 生成。DSH 升级后重跑：

```sh
node scripts/extract-tokens.mjs <path-to-dsh-checkout>
```

## License

MIT
