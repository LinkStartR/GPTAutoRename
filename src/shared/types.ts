export type PageSnapshot = {
  url: string;
  title: string;
  isChatGptPage: boolean;
  visibleText: string;
  firstUserMessage: string | null;
};

export type TitleValidationResult = {
  isValid: boolean;
  errors: string[];
};

export type CandidateTitle = {
  value: string;
  validation: TitleValidationResult;
  needsDateConfirmation: boolean;
};

export type ReadPageMessage = {
  type: "CHATGPT_RENAMER_READ_PAGE";
};

export type ReadPageResponse = {
  type: "CHATGPT_RENAMER_PAGE_SNAPSHOT";
  payload: PageSnapshot;
};

export type ExtensionMessage = ReadPageMessage;
export type ExtensionResponse = ReadPageResponse;
