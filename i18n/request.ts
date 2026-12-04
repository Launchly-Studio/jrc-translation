import { getRequestConfig } from "next-intl/server";
import { LANGS, type Lang } from "@/lib/site";
import { messagesFor } from "@/lib/messages";

// The texts of the site live in content/pages/*.json (English and Arabic side by side, edited in the dashboard)
// and are read on the server only.
export default getRequestConfig(async ({ locale, requestLocale }) => {
  const asked = locale ?? (await requestLocale);
  const lang: Lang = LANGS.includes(asked as Lang) ? (asked as Lang) : "en";
  return { locale: lang, messages: messagesFor(lang) };
});
