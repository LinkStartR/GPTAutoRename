export type QueueItem = {
  url: string;
  candidateTitle: string;
  createdAt: string;
};

export function createQueueItem(url: string, candidateTitle: string): QueueItem {
  return {
    url,
    candidateTitle,
    createdAt: new Date().toISOString(),
  };
}
