import type { PageSnapshot } from "../shared/types";
import { isChatGptUrl } from "./chatgpt-detector";
import { CHATGPT_SELECTORS } from "./dom-selectors";

const MAX_VISIBLE_TEXT_LENGTH = 3000;

export function readCurrentPage(): PageSnapshot {
  return {
    url: window.location.href,
    title: document.title,
    isChatGptPage: isChatGptUrl(window.location.href),
    visibleText: readVisibleText(),
    firstUserMessage: readFirstUserMessage(),
  };
}

function readVisibleText(): string {
  const root = findFirstElement(CHATGPT_SELECTORS.mainContent) ?? document.body;
  return normalizeText(root.innerText).slice(0, MAX_VISIBLE_TEXT_LENGTH);
}

function readFirstUserMessage(): string | null {
  const element = findFirstElement(CHATGPT_SELECTORS.userMessageCandidates);
  const text = element ? normalizeText(element.textContent ?? "") : "";
  return text.length > 0 ? text : null;
}

function findFirstElement(selectors: readonly string[]): HTMLElement | null {
  for (const selector of selectors) {
    const element = document.querySelector<HTMLElement>(selector);

    if (element) {
      return element;
    }
  }

  return null;
}

function normalizeText(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}
