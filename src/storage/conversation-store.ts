export type ConversationRecord = {
  url: string;
  originalTitle: string;
  candidateTitle: string;
  status: "candidate";
  updatedAt: string;
};

export async function saveConversationRecord(
  record: ConversationRecord,
): Promise<void> {
  await chrome.storage.local.set({
    [`conversation:${record.url}`]: record,
  });
}
