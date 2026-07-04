# 多线程协作计划

## 主对话职责

当前主对话用于项目协调，不直接承载大块功能实现。

主对话负责：

- 维护线程拆分和合并顺序。
- 判断跨线程接口是否冲突。
- 审查各线程提交是否满足文件边界。
- 合并前运行统一验证。
- 记录产品决策和风险。

## 功能线程

| 线程 | 目标 | 主要文件边界 | 避免修改 |
| --- | --- | --- | --- |
| 菜单与信息架构 | popup/side panel 菜单入口、导航状态、日期覆盖选项 | `src/ui/popup/`, `src/ui/shared/`, `src/shared/navigation.ts` | API provider、标题引擎、content script、构建脚本 |
| API 与模型提供商 | provider 配置模型、API Key 本地存储、模型提供商 registry | `src/providers/`, `src/storage/settings-store.ts`, `src/shared/types.ts` | ChatGPT DOM 读取、标题引擎、视觉设计 |
| 外观与设计系统 | popup 视觉样式、布局密度、展示组件 | `src/ui/popup/index.css`, `src/ui/shared/`, popup 展示结构 | provider、标题生成、content script、构建脚本 |
| 维护脚本与开发体验 | npm scripts、构建产物检查、贡献流程 | `scripts/`, `package.json`, `README.md`, `agents.md`, `docs/` | 业务 UI、provider、标题算法、DOM 读取 |
| 对话读取与日期策略 | 当前页面读取、DOM selector、日期可信度/待确认状态 | `src/content/`, `src/shared/types.ts`, `docs/risks.md` | 菜单结构、视觉设计、provider、标题引擎 |
| 标题引擎与命名规则 | 候选标题生成、领域分类、格式校验、日期状态输入 | `src/title-engine/`, `src/shared/types.ts`, `docs/naming-rules.md` | popup 菜单、视觉设计、provider、DOM selector |

## 合并顺序

建议按以下顺序合并：

1. 维护脚本与开发体验。
2. 标题引擎与命名规则。
3. 对话读取与日期策略。
4. API 与模型提供商。
5. 菜单与信息架构。
6. 外观与设计系统。

理由：

- 维护脚本先合入，可以为后续线程提供统一检查。
- 标题引擎和读取策略属于核心数据模型，应先稳定接口。
- API 配置依赖设置模型，但不应影响页面读取。
- 菜单和外观最容易改同一批 UI 文件，应放在核心接口之后合并。

## 共享接口约定

跨线程共享类型应优先放在 `src/shared/types.ts`。如果多个线程都需要修改同一类型，合并时由主对话决定最终形状。

日期相关状态需要表达三类情况：

- 可信日期：可以证明是对话开启日期。
- 待确认日期：无法可靠获得开启日期。
- 用户当前日期覆盖：用户主动选择使用当前日期，不作为默认策略。

## 当前日期重命名选项

菜单中允许提供“根据当前日期去重命名”选项，但必须满足：

- 默认关闭。
- 用户主动勾选。
- 明确提示这可能不等于对话首次开启日期。
- 不应绕过重命名前确认流程。
- 应在日志或候选标题状态中保留“用户覆盖”标记。

## ChatGPT 官方接口边界

当前项目不应假设 OpenAI API 可以读取用户 ChatGPT 网页历史对话或对话开启时间。OpenAI API provider 可用于生成标题候选，但 ChatGPT 网页对话元数据仍应通过页面可见信息、用户确认或未来明确授权的数据导入方式处理。

## 合并前检查

每个线程合并前至少确认：

```bash
npm.cmd test
npm.cmd run build
npm.cmd run lint
```

如果维护线程新增统一检查脚本，后续合并应优先使用统一检查脚本。
