# 架构说明

## 模块划分

- `src/ui/popup/`：popup 页面，展示当前页面状态和候选标题。
- `src/content/`：content script，负责识别 ChatGPT 页面并读取当前页面可见信息。
- `src/title-engine/`：标题生成、领域分类、格式校验逻辑。
- `src/background/`：Manifest V3 service worker 和后续调度入口。
- `src/storage/`：后续本地配置、记录、日志存储入口。
- `src/shared/`：共享类型、常量和消息定义。
- `src/tests/`：Vitest 测试。

## 第一阶段数据流

1. 用户在 Chrome 中打开当前标签页。
2. 用户点击插件图标打开 popup。
3. popup 通过 `chrome.tabs.query` 获取当前 tab。
4. 如果当前 URL 属于 `chatgpt.com` 或 `chat.openai.com`，popup 向 content script 发送读取消息。
5. content script 返回 URL、页面标题、可见文本和首条用户消息候选。
6. popup 生成测试候选标题并展示格式校验结果。
7. 用户可以复制候选标题。

## Manifest V3

- `manifest.json` 配置 `action.default_popup`。
- `background.service_worker` 指向构建后的 service worker。
- `content_scripts` 只匹配 ChatGPT 相关域名。
- 权限包含 `tabs`、`activeTab`、`storage`、`scripting`、`alarms`。

## 后续扩展点

- P1 在 `src/content/rename-ui-operator.ts` 中实现页面 UI 重命名操作。
- P1 在 `src/storage/` 中保存处理记录。
- P2 在 `src/background/scheduler.ts` 和 `src/background/queue.ts` 中实现每日检查和待处理队列。
