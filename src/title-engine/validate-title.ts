import type { TitleValidationResult } from "../shared/types";

const TITLE_PATTERN = /^【([^】]+)】(.+)\s(\d{4}-\d{2}-\d{2})$/;

export function validateTitle(title: string): TitleValidationResult {
  const errors: string[] = [];
  const trimmedTitle = title.trim();

  if (trimmedTitle.length === 0) {
    return {
      isValid: false,
      errors: ["标题不能为空。"],
    };
  }

  const match = trimmedTitle.match(TITLE_PATTERN);

  if (!match) {
    return {
      isValid: false,
      errors: ["标题必须符合格式：【领域】对话内容标题 YYYY-MM-DD。"],
    };
  }

  const [, domain, topic, dateText] = match;

  if (domain.trim().length === 0) {
    errors.push("领域不能为空。");
  }

  if (topic.trim().length === 0) {
    errors.push("对话内容标题不能为空。");
  }

  if (!isValidDateText(dateText)) {
    errors.push("日期必须是真实存在的日期，格式为 YYYY-MM-DD。");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

function isValidDateText(dateText: string): boolean {
  const [yearText, monthText, dayText] = dateText.split("-");
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}
