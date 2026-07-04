export const CHATGPT_SELECTORS = {
  userMessageCandidates: [
    '[data-message-author-role="user"]',
    '[data-testid^="conversation-turn-"] [data-message-author-role="user"]',
  ],
  mainContent: ["main", '[role="main"]'],
} as const;
