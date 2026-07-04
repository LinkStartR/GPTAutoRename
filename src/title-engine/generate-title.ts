import { DEMO_CANDIDATE_TITLE } from "../shared/constants";
import type { CandidateTitle, PageSnapshot } from "../shared/types";
import { classifyDomain } from "./classify-domain";
import { validateTitle } from "./validate-title";

export function generateDemoTitle(snapshot: PageSnapshot | null): CandidateTitle {
  if (!snapshot) {
    return toCandidate(DEMO_CANDIDATE_TITLE);
  }

  const domain = classifyDomain(
    `${snapshot.title} ${snapshot.firstUserMessage ?? ""} ${snapshot.visibleText}`,
  );
  const topic = snapshot.firstUserMessage
    ? compactTopic(snapshot.firstUserMessage)
    : "对话标题标准化演示";

  return toCandidate(`【${domain}】${topic} 2026-07-03`);
}

function toCandidate(value: string): CandidateTitle {
  return {
    value,
    validation: validateTitle(value),
    needsDateConfirmation: true,
  };
}

function compactTopic(text: string): string {
  const compacted = text.replace(/\s+/g, " ").trim();
  const withoutPunctuation = compacted.replace(/[。！？!?]+$/u, "");

  return withoutPunctuation.slice(0, 28) || "对话标题标准化演示";
}
