import { describe, expect, it } from "vitest";

import { classifyDomain } from "../title-engine/classify-domain";

describe("classifyDomain", () => {
  it("keeps Codex as a dedicated domain", () => {
    expect(classifyDomain("Codex 自动化任务日志机制设计")).toBe("Codex");
  });

  it("defaults to ChatGPT for the phase-one demo", () => {
    expect(classifyDomain("标题命名规则")).toBe("ChatGPT");
  });
});
