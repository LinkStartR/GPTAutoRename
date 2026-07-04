import { useEffect, useMemo, useState } from "react";

import { READ_PAGE_MESSAGE } from "../../shared/messages";
import type { PageSnapshot, ReadPageResponse } from "../../shared/types";
import { generateDemoTitle } from "../../title-engine/generate-title";

type PopupState =
  | { status: "loading" }
  | { status: "ready"; snapshot: PageSnapshot }
  | { status: "unsupported"; url: string }
  | { status: "error"; message: string };

export function Popup() {
  const [state, setState] = useState<PopupState>({ status: "loading" });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadCurrentPage().then(setState).catch((error: unknown) => {
      setState({
        status: "error",
        message: error instanceof Error ? error.message : "读取当前页面失败。",
      });
    });
  }, []);

  const snapshot = state.status === "ready" ? state.snapshot : null;
  const candidate = useMemo(() => generateDemoTitle(snapshot), [snapshot]);

  async function copyTitle() {
    await navigator.clipboard.writeText(candidate.value);
    setCopied(true);
  }

  return (
    <main className="w-[360px] space-y-4 p-4">
      <header>
        <h1 className="text-base font-semibold">GPTAutoRename</h1>
        <p className="mt-1 text-xs text-slate-600">第一阶段演示版</p>
      </header>

      <section className="space-y-2 rounded-md border border-slate-200 bg-white p-3">
        <Row
          label="当前 URL"
          value={state.status === "ready" ? state.snapshot.url : fallbackUrl(state)}
        />
        <Row label="ChatGPT 页面" value={formatDetected(state)} />
        {state.status === "ready" && (
          <Row label="页面标题" value={state.snapshot.title || "未读取到标题"} />
        )}
      </section>

      <section className="space-y-3 rounded-md border border-slate-200 bg-white p-3">
        <div>
          <div className="text-xs font-medium text-slate-500">测试候选标题</div>
          <div className="mt-1 break-words text-sm font-semibold">
            {candidate.value}
          </div>
        </div>
        <div className="text-xs text-slate-600">
          {candidate.validation.isValid
            ? "格式校验通过；日期仍需后续由用户确认。"
            : candidate.validation.errors.join(" ")}
        </div>
        <button
          className="w-full rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white"
          type="button"
          onClick={copyTitle}
        >
          {copied ? "已复制" : "复制候选标题"}
        </button>
      </section>

      {state.status === "error" && (
        <p className="text-xs text-red-600">{state.message}</p>
      )}
    </main>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className="mt-1 break-words text-xs text-slate-900">{value}</div>
    </div>
  );
}

async function loadCurrentPage(): Promise<PopupState> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const url = tab.url ?? "";

  if (!tab.id || !isChatGptUrl(url)) {
    return { status: "unsupported", url };
  }

  const response = await chrome.tabs.sendMessage<
    typeof READ_PAGE_MESSAGE,
    ReadPageResponse
  >(tab.id, READ_PAGE_MESSAGE);

  return {
    status: "ready",
    snapshot: response.payload,
  };
}

function fallbackUrl(state: PopupState): string {
  if (state.status === "unsupported") {
    return state.url || "当前标签页没有可读取 URL。";
  }

  if (state.status === "loading") {
    return "读取中...";
  }

  return "读取失败。";
}

function formatDetected(state: PopupState): string {
  if (state.status === "ready") {
    return state.snapshot.isChatGptPage ? "是" : "否";
  }

  if (state.status === "unsupported") {
    return "否";
  }

  return "读取中";
}

function isChatGptUrl(urlText: string): boolean {
  try {
    const url = new URL(urlText);
    return url.hostname === "chatgpt.com" || url.hostname === "chat.openai.com";
  } catch {
    return false;
  }
}
