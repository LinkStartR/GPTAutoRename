export const TITLE_PROMPT_TEMPLATE = [
  "根据 ChatGPT 对话的首条用户消息和可见上下文生成中文标题。",
  "格式必须是：【领域】对话内容标题 YYYY-MM-DD。",
  "如果无法确认开启日期，必须标记为待确认。",
].join("\n");
