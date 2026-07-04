# 需求说明

## 产品定位

GPTAutoRename 是一个稳定、可控、可维护的 ChatGPT 对话标题标准化插件。第一版优先提供半自动辅助能力，不追求无确认的全自动重命名。

## 命名规则

```text
【领域】对话内容标题 YYYY-MM-DD
```

- 领域是较大的分类，例如 ChatGPT、Codex、大学物理、文档处理、生活、电脑、音乐、体育、英语、STM32、电路基础、数学建模等。
- 标题使用中文，专有名词如 ChatGPT、Codex、PDF、LaTeX、Git、GitHub、STM32 可保留英文。
- 日期必须是对话第一次开启日期。
- 无法可靠获得开启日期时，进入待确认状态。

## 第一阶段范围

- 建立 Chrome Manifest V3 项目骨架。
- 使用 TypeScript、React、Vite、Tailwind CSS。
- 配置 popup、content script、service worker。
- popup 显示当前 URL 和 ChatGPT 页面识别结果。
- content script 读取当前 URL、页面标题、可见文本和首条用户消息候选。
- 生成一个测试候选标题。
- 实现并测试 `validateTitle`。
- 支持复制候选标题。

## 非第一阶段范围

- 不实现真实一键重命名。
- 不实现批量处理。
- 不接入 AI 标题生成 API。
- 不读取完整历史对话正文。
- 不引入后端服务。
