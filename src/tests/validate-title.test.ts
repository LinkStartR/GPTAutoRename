import { describe, expect, it } from "vitest";

import { validateTitle } from "../title-engine/validate-title";

describe("validateTitle", () => {
  it("accepts a title that follows the required format", () => {
    const result = validateTitle(
      "【ChatGPT】自动重命名插件方案与技术栈 2026-07-03",
    );

    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it("rejects a title without the domain wrapper", () => {
    const result = validateTitle("ChatGPT 自动重命名插件方案 2026-07-03");

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain(
      "标题必须符合格式：【领域】对话内容标题 YYYY-MM-DD。",
    );
  });

  it("rejects an impossible date", () => {
    const result = validateTitle("【ChatGPT】自动重命名插件方案 2026-02-30");

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("日期必须是真实存在的日期，格式为 YYYY-MM-DD。");
  });
});
