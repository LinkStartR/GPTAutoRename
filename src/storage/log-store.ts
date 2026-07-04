export type LogRecord = {
  message: string;
  createdAt: string;
};

export async function appendLog(record: LogRecord): Promise<void> {
  const result = await chrome.storage.local.get({ logs: [] });
  const logs = Array.isArray(result.logs) ? result.logs : [];
  await chrome.storage.local.set({
    logs: [...logs, record],
  });
}
