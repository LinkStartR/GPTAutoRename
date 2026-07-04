export function classifyDomain(text: string): string {
  const normalizedText = text.toLowerCase();

  if (normalizedText.includes("codex")) {
    return "Codex";
  }

  if (normalizedText.includes("chatgpt") || normalizedText.includes("gpt")) {
    return "ChatGPT";
  }

  return "ChatGPT";
}
