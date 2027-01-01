# Ladybird CN Toolkit

面向 **Ladybird 浏览器（Windows Alpha）** 的中文实用增强合集，包含原创扩展、无侵入中文汉化包以及基于 MIT 协议适配的划词翻译扩展。

## 包含内容

| 目录 | 说明 | 工具栏图标 | 协议 |
|---|---|---|---|
| `ladybird-quick-history` | **右上角历史记录扩展（Quick History）**：点击工具栏蓝色时钟图标一键查看、实时搜索、删除浏览历史，自适应浅色/深色主题 | 有（时钟） | MIT（原创） |
| `ladybird-zh-cn` | **内置页面无侵入简体中文汉化包**：覆盖 `about:settings`、`about:extensions`、`about:history`、`about:bookmarks`、`about:downloads`、`about:support` 等 12 个内置页面（410 条词典 + 动态模板），更新后双击 `apply-zh.bat` 1 秒重挂 | 无 | MIT（原创） |
| `ladybird-bili-clean` | **B站反拦截横幅与灰底广告占位清理扩展**：隐藏 B站顶部反广告拦截黄条及信息流中被拦截后残留的灰底广告占位卡片，不影响无限滚动与正常视频 | 无 | MIT（原创） |
| `translater-ladybird` | **划词翻译扩展（Ladybird 适配版）**：基于开源项目 [chergav/translater](https://github.com/chergav/translater) v2.8.1 适配 Ladybird MV3 扩展规范（`background.scripts` + `browser_specific_settings.gecko.id`） | 有（翻译） | MIT（保留原版权） |

## 安装说明

### 1. 安装 `.xpi` 扩展（Quick History / B站净化 / 划词翻译）
1. 在 Ladybird 打开 `about:settings#advanced`，开启 **允许未签名的扩展（Allow unsigned extensions）**。
2. 打开 `about:extensions`，点击右上角 **从文件安装或更新…（Install or update from file…）**。
3. 从本仓库 [Releases](../../releases) 或对应子目录选择 `.xpi` 文件并确认安装即可。

### 2. 应用内置页面中文汉化（`ladybird-zh-cn`）
1. 下载本仓库，进入 `ladybird-zh-cn` 目录。
2. 双击运行 `apply-zh.bat`（约 1 秒完成），刷新 `about:settings` 等内置页面即可生效。
3. Ladybird 自动更新后，再次双击 `apply-zh.bat` 即可重新应用；如需恢复原版英文，双击 `revert-zh.bat`。

## 致谢与协议
- 原创部分（`ladybird-quick-history`、`ladybird-zh-cn`、`ladybird-bili-clean`）采用 [MIT License](./LICENSE)。
- `translater-ladybird` 基于 [chergav/translater](https://github.com/chergav/translater)（MIT License，Copyright (c) 2023-2026 chergav）适配打包，完整保留原项目许可文件 [translater-ladybird/LICENSE](./translater-ladybird/LICENSE)。

## 变更记录
- **2027-01-01**：初始发布 `v1.0.0`，整合 `ladybird-quick-history` v1.0.0、`ladybird-zh-cn`（410 词条）、`ladybird-bili-clean` v1.0.4 与 `translater-ladybird` v2.8.1。
