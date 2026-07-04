const CHATGPT_HOSTS = new Set(["chatgpt.com", "chat.openai.com"]);

export function isChatGptUrl(urlText: string): boolean {
  try {
    const url = new URL(urlText);
    return CHATGPT_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}
