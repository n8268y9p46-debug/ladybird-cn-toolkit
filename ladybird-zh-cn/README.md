# Ladybird 浏览器外置中文汉化包 (`ladybird-zh-cn`)

为 Ladybird Windows Alpha 内置页面（`about:settings`、`about:extensions`、`about:history`、`about:bookmarks`、`about:downloads`、`about:support`、`about:newtab`、`about:version`、`about:crashes`、`about:welcome`、`about:about`、`about:certificate`）提供的无侵入外置简体中文汉化包，无右上角工具栏图标，更新后可一键重挂。

## 工作原理
- 不破坏原版 HTML 结构：仅在 `about-pages/*.html` 末尾追加一行 `<script src="resource://ladybird/i18n-zh.js"></script>`。
- 运行时通过内嵌词典 `zh-CN.json` + `MutationObserver` 实时汉化静态与动态渲染的英文文案、标题与 `placeholder`/`title`/`aria-label`。
- Ladybird 自动更新覆盖安装目录后，双击 `apply-zh.bat`（约 1 秒）即可重新生效。

## 目录结构
- `strings_en.json`：从 Ladybird `about-pages` 提取的 330 条原始英文词条
- `zh-CN.json`：由 `vibe-worker`（LongCat-2.6-Flash-Preview）翻译并经断言验收的简体中文词典（330/330 完整覆盖）
- `i18n-zh.template.js`：无侵入运行时汉化脚本模板
- `apply-zh.ps1` / `apply-zh.bat`：一键打包词典并应用/重挂汉化补丁
- `revert-zh.ps1` / `revert-zh.bat`：一键无损卸载汉化补丁、恢复原版英文

## 变更记录
- **2027-01-01**：完成 330 条内置页英文词条提取、`/vibe-worker` 批量翻译与词典验收、无侵入运行时注入脚本及一键应用/还原脚本开发；已在 Ladybird `2026.53.1` 上应用补丁并实测验收 `about:settings` 全中文界面正常渲染。
- **2027-01-01（补充完善）**：补充提取并汉化了后端动态下发的 17 项高级设置（`about:settings#advanced`）、全部 25 项内置内容拦截过滤列表说明（`about:settings#blocking`，含各语种列表），在 `i18n-zh.template.js` 中补全 `data-title` 属性与 20+ 条动态数字/日期模板正则，总词条扩充至 410 条并全部在 Ladybird 内实测验收通过。
