import { readCurrentPage } from "./conversation-reader";
import type { ExtensionMessage, ReadPageResponse } from "../shared/types";

chrome.runtime.onMessage.addListener(
  (
    message: ExtensionMessage,
    _sender: chrome.runtime.MessageSender,
    sendResponse: (response: ReadPageResponse) => void,
  ) => {
    if (message.type !== "CHATGPT_RENAMER_READ_PAGE") {
      return false;
    }

    sendResponse({
      type: "CHATGPT_RENAMER_PAGE_SNAPSHOT",
      payload: readCurrentPage(),
    });

    return false;
  },
);
