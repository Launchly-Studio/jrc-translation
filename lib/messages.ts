// Builds the texts next-intl reads ({ page: { key: text } }) from content/pages/*.json,
// where every text is kept in English and Arabic side by side and edited in the dashboard.
import { PAGE_TEXTS } from "./messages.gen";
import type { Lang } from "./site";

// The dashboard stores plain text; next-intl reads ICU messages, where ' and { } are special.
const icu = (s: string) => s.replace(/'/g, "''").replace(/[{}]/g, (c) => `'${c}'`);

export function messagesFor(lang: Lang) {
  return Object.fromEntries(
    Object.entries(PAGE_TEXTS).map(([page, texts]) => [
      page,
      Object.fromEntries(Object.entries(texts).map(([key, t]) => [key, icu(t[lang] ?? t.en ?? "")])),
    ]),
  );
}
