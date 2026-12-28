# Contributing to Nomi Characters / 贡献角色指南

Welcome! Adding a desktop character takes **one directory and zero dependencies** (Node ≥ 22, no `npm install` needed).

## Quick Start / 快速上手

1. Scaffold your character from one of the 3 starter templates:
   ```bash
   node scripts/init.mjs com.yourname.character.pip --template static
   # Or: --template sprite | --template rive
   ```
2. Replace artwork/voice files inside `plugins/com.yourname.character.pip/character/` and update `manifest.json`, `persona.json`, and `preview.webp`.
3. Validate locally:
   ```bash
   npm run validate
   ```
4. Pack and test directly in Nomi (**Settings → Plugin Marketplace → Import local plugin**, or in **Settings → General** under the desktop character section):
   ```bash
   npm run pack plugins/com.yourname.character.pip
   ```
5. Open a Pull Request modifying **only your `plugins/<id>/` folder** — do **not** commit `dist/` or `*.nomiplugin`. CI validates automatically and publishes `catalog.json` on merge to `main`.
