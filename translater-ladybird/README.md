# Translator (Ladybird 适配版)

基于开源项目 **[chergav/translater](https://github.com/chergav/translater)** v2.8.1（MIT License）适配 Ladybird 浏览器的 `.xpi` 安装包。

## 适配改动（仅修改 `manifest.json`）
1. 将 Chrome MV3 的 `"background": { "service_worker": "background.js", "type": "module" }` 调整为 Ladybird / Firefox MV3 支持的 `"background": { "scripts": ["background.js"], "type": "module" }`。
2. 补充 `"browser_specific_settings": { "gecko": { "id": "translater@chergav.local" } }`。
3. 移除商店专用字段（`update_url`、`key`、`minimum_chrome_version`、`_metadata`）并规范 `web_accessible_resources` 路径。

## 协议
遵循原项目 [MIT License](./LICENSE)（Copyright (c) 2023-2026 chergav）。
