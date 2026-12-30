# nomi-agents/nomi-characters

[![CI](https://github.com/nomi-agents/nomi-characters/actions/workflows/ci.yml/badge.svg)](https://github.com/nomi-agents/nomi-characters/actions/workflows/ci.yml)
[![Catalog Release](https://img.shields.io/github/v/release/nomi-agents/nomi-characters?label=catalog&style=flat)](https://github.com/nomi-agents/nomi-characters/releases/tag/catalog)
[![License: MIT](https://img.shields.io/github/license/nomi-agents/nomi-characters?style=flat)](LICENSE)
[![Website](https://img.shields.io/badge/website-withnomi.app-FB9466?style=flat)](https://withnomi.app)

Official standalone marketplace for **[Nomi · 诺米](https://withnomi.app)** desktop character plugins (`.nomiplugin`), Rive rig sources, and starter templates.  
Nomi 官方桌面角色插件市场（`.nomiplugin`）、Rive 源文件与三套创作者模板仓库。

> Default federated catalog URL: `https://github.com/nomi-agents/nomi-characters/releases/download/catalog/catalog.json`

## Included Characters & Templates · 收录内容

| ID | Type | Description |
| --- | --- | --- |
| `com.nomi.character.nomi` | Official Character | Nomi·诺米 self-contained desktop character (Static SVG, Rive animation, zh voice clips, preset background) |
| `template.character.static` | Starter Template | Minimal single-image / SVG static character pack |
| `template.character.sprite` | Starter Template | Frame-by-frame sprite sheet character pack |
| `template.character.rive` | Starter Template | Interactive Rive state-machine character pack |

## Zero-Conflict PR Quickstart · 零冲突贡献流程

No `dist/` archives or generated `catalog.json` are committed to Git; GitHub Actions validates every PR and automatically publishes the `catalog` Release after merge.

```bash
# 1. Scaffold a new character plugin (Node >= 22, zero dependencies)
npm run init -- my-character

# 2. Validate manifest, assets, and license
npm run validate

# 3. Open a pull request — see CONTRIBUTING.md for details
```

Test locally in **Nomi Desktop → Settings → Plugin Marketplace → Import local plugin** (or **Settings → General**, after running `npm run pack`).  
在 Nomi 客户端中进入 **设置 → 插件市场 → 导入本地插件**（或在 **设置 → 通用** 桌面角色区导入，先运行 `npm run pack`）。

See [CONTRIBUTING.md](./CONTRIBUTING.md) for full specs and guidelines.

## Nomi Ecosystem · 生态仓库

| Repository | Description |
| --- | --- |
| [`nomi-agents/nomi`](https://github.com/nomi-agents/nomi) | Main desktop & mobile app, unified local gateway, Agent Board & Swarm |
| [`nomi-agents/nomi-characters`](https://github.com/nomi-agents/nomi-characters) | Desktop character plugins & templates (this repo) |
| [`nomi-agents/nomi-themes`](https://github.com/nomi-agents/nomi-themes) | Workbench themes, visual suites & starter templates |
| [`nomi-agents/nomi-plugins`](https://github.com/nomi-agents/nomi-plugins) | Declarative model-provider plugins & starter template |
| [`nomi-agents/nomi-workbench`](https://github.com/nomi-agents/nomi-workbench) | Workbench extensions (Spatial Canvas, Artifact Library, …) |
