export type Settings = {
  preferredDomains: string[];
};

export async function getSettings(): Promise<Settings> {
  const result = await chrome.storage.local.get({ preferredDomains: [] });
  return {
    preferredDomains: result.preferredDomains,
  };
}
