// The dashboard's "Pictures" screen: one upload box per picture (and its Arabic version where the site has one).
import { fields, singleton } from "@keystatic/core";
import { IMAGE_SLOTS } from "../lib/image-slots";

const box = (label: string, description: string) =>
  fields.image({ label, description, directory: "public/assets", publicPath: "/assets/", validation: { isRequired: true } });

const schema: Record<string, ReturnType<typeof box>> = {};
for (const s of IMAGE_SLOTS) {
  const name = `${s.page} – ${s.label}`;
  schema[s.key + "En"] = box(s.ar ? `${name} (English pages)` : name, s.ar ? "Shown on the English pages" : "");
  if (s.ar) schema[s.key + "Ar"] = box(`${name} (Arabic pages)`, "Shown on the Arabic pages – often the same picture flipped");
}

export const IMAGE_SINGLETON = singleton({
  label: "Pictures",
  path: "content/settings/images",
  format: { data: "json" },
  schema,
});
