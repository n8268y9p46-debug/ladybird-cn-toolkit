# Quick History (Ladybird Extension)

为 Ladybird 浏览器开发的轻量右上角历史记录扩展（Manifest V3，Firefox/Ladybird 兼容格式）。

## 功能
- 固定在浏览器右上角工具栏（蓝色时钟图标），点击即弹出最近浏览记录列表
- 顶部搜索框支持实时按标题/URL 检索（调用 `browser.history.search`）
- 显示网页标题、域名与访问时间（今天/昨天/月日），点击条目在新标签页打开
- 悬停条目可点击右侧 `×` 删除单条历史记录（调用 `browser.history.deleteUrl`）
- 自动适配系统浅色 / 深色主题

## 目录结构
- `manifest.json`：MV3 扩展清单（`browser_specific_settings.gecko.id = quick-history@ladybird.local`）
- `popup.html` / `popup.css` / `popup.js`：弹窗页面与交互逻辑
- `icons/`：16/32/48/128 PNG 时钟图标
- `ladybird-quick-history.xpi`：已打包的安装包

## 变更记录
- **2027-01-01**：初始实现并打包 `v1.0.0`，已在 Ladybird `2026.53.1` 中完成安装与实测验收（工具栏图标、历史记录读取与展示均正常）。
