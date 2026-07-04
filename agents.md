# Agents 开发规则

## 基本原则

- 先确认当前阶段目标，再写代码。
- 每次改动保持最小范围，不实现未被要求的功能。
- 匹配现有项目结构和命名风格。
- 不依赖 ChatGPT 未公开内部 API。
- 不硬编码 API Key 或敏感配置。
- 不提交 `node_modules/`、`dist/`、密钥和本地环境文件。

## 对话语言

- 所有代理线程面向用户的对话反馈默认使用中文。
- 这条规则适用于状态更新、问题澄清、方案说明、测试反馈、最终总结和提交说明。
- 代码、文件名、命令、API 名称、类型名、变量名和专有名词不强制中文，应按项目和技术栈习惯保持清晰。
- 如果用户明确要求使用其他语言，以用户当前请求为准。

## 代码边界

- 核心类型放在 `src/shared/types.ts`。
- 命名规则相关逻辑放在 `src/title-engine/`。
- ChatGPT DOM selector 集中放在 `src/content/dom-selectors.ts`。
- 本地存储逻辑放在 `src/storage/`。
- 后台任务逻辑放在 `src/background/`。
- UI 入口放在 `src/ui/`。

## 验证要求

重要改动结束前至少运行：

```bash
npm test
npm run build
```

如果测试或构建失败，先修复，再结束当前阶段。

## 文档要求

- 需求变化更新 `docs/requirements.md`。
- 架构变化更新 `docs/architecture.md`。
- 命名规则变化更新 `docs/naming-rules.md`。
- 开发进展更新 `docs/development-log.md`。
- 新任务或状态变化更新 `docs/task-board.md`。
- 暂时无法稳定实现的需求记录到 `docs/risks.md`。
