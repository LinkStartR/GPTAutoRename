export function scheduleDailyCheck(): void {
  chrome.alarms.create("daily-chatgpt-title-check", {
    periodInMinutes: 24 * 60,
  });
}
