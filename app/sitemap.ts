import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/pages";
import { LANGS, SITE, pathOf } from "@/lib/site";
import { allPosts } from "@/lib/blog";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const posts = (await allPosts()).map((p) => "blog-" + p.slug);
  return [...PAGES, ...posts].flatMap((name) =>
    LANGS.map((lang) => ({
      url: SITE + pathOf(lang, name),
      lastModified,
      alternates: { languages: { en: SITE + pathOf("en", name), ar: SITE + pathOf("ar", name), "x-default": SITE + pathOf("en", name) } },
    })),
  );
}
