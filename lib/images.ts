// Pictures the office can replace in the dashboard. Pages keep naming the original file
// (e.g. img("/assets/banner-visa.webp")); this returns the picture currently chosen for it.
import chosen from "@/content/settings/images.json";
import { IMAGE_SLOTS } from "./image-slots";

const current = chosen as Record<string, string | null | undefined>;
const replacement = new Map<string, string>();
for (const s of IMAGE_SLOTS) {
  const en = current[s.key + "En"];
  if (en && en !== s.en) [s.en, s.enSm].forEach((p) => p && replacement.set(p, en));
  const ar = s.ar ? current[s.key + "Ar"] : undefined;
  if (s.ar && ar && ar !== s.ar) [s.ar, s.arSm].forEach((p) => p && replacement.set(p, ar));
}

/** The picture to show in place of an original file. */
export const img = (original: string) => replacement.get(original) ?? original;
/** The same, as a CSS url() value. */
export const cssUrl = (original: string) => `url('${img(original)}')`;

/** CSS custom property name used in class names for an original file: /assets/hero-3.webp → --a-hero-3 */
export const cssVar = (original: string) => "--a-" + original.replace(/^\/assets\//, "").replace(/\.\w+$/, "").replace(/[^\w-]/g, "-");

// Pictures used as backgrounds in class names and globals.css, through the variables written by imageCssVars()
export const CSS_BACKGROUNDS = [
  ...new Set(IMAGE_SLOTS.flatMap((s) => [s.en, s.enSm, s.ar, s.arSm]).filter((p): p is string => !!p)),
];
export function imageCssVars() {
  return ":root{" + CSS_BACKGROUNDS.map((p) => `${cssVar(p)}:${cssUrl(p)};`).join("") + "}";
}
