# GPTAutoRename

一个 Chrome Manifest V3 插件项目，用于按固定规则生成、校验并辅助复制 ChatGPT 对话标题。

第一阶段只完成项目初始化和最小演示，不实现真实重命名。

## 项目目标

插件目标是帮助用户将 ChatGPT 对话标题标准化为：

```text
【领域】对话内容标题 YYYY-MM-DD
```

日期必须是对话第一次开启日期。无法可靠获得日期时，应进入待确认状态，不能直接使用当前日期替代。

## 技术栈

- Chrome Extension Manifest V3
- TypeScript
- React
- Vite
- Tailwind CSS
- chrome.tabs / chrome.storage.local / chrome.alarms
- content scripts
- service worker
- ESLint / Prettier
- Vitest

## 本地开发

```bash
npm install
npm run dev
npm test
npm run build
```

在当前 Windows PowerShell 环境中，如果 `npm` 被执行策略拦截，可以使用：

```bash
npm.cmd install
npm.cmd test
npm.cmd run build
```

## Chrome 加载插件

1. 运行 `npm run build` 生成 `dist/`。
2. 打开 Chrome，进入 `chrome://extensions/`。
3. 开启“开发者模式”。
4. 点击“加载已解压的扩展程序”。
5. 选择本项目的 `dist/` 目录。
6. 打开 `https://chatgpt.com/`，点击插件图标查看演示信息。

## 第一阶段能力

- popup 显示当前 URL。
- 判断当前页面是否为 ChatGPT 页面。
- content script 读取当前页面标题、可见文本和首条用户消息候选。
- 生成一个测试候选标题。
- 使用 `validateTitle` 校验标题格式。
- 支持复制候选标题。

## GitHub

当前项目先在本地 Git 仓库管理。如果需要连接 GitHub 远程仓库，请先创建远程仓库，然后执行：

```bash
git remote add origin <your-repository-url>
git push -u origin main
```
