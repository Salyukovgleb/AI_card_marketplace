import type { PromptPreviewInput } from "@/lib/types";

const VARIABLE_REGEX = /{{\s*([\w.]+)\s*}}/g;

export function renderPrompt(template: string, input: PromptPreviewInput) {
  return template.replace(VARIABLE_REGEX, (_, key: keyof PromptPreviewInput) => {
    const value = input[key];
    if (typeof value === "string") {
      return value;
    }

    return "";
  });
}
