// Blog posts, written in the dashboard and kept in content/blog/<web address>/.
import { createReader } from "@keystatic/core/reader";
import config from "@/keystatic.config";
import type { Lang } from "./site";

const reader = createReader(process.cwd(), config);

// Only published posts are on the website; drafts stay in the dashboard
const isPublished = (status: string | null | undefined) => status !== "draft";

export async function allPosts() {
  const posts = (await reader.collections.posts.all()).filter((p) => isPublished(p.entry.status));
  return posts.sort((a, b) => (b.entry.published ?? "").localeCompare(a.entry.published ?? ""));
}

export async function getPost(slug: string) {
  const post = await reader.collections.posts.read(slug, { resolveLinkedFiles: true });
  return post && isPublished(post.status) ? post : null;
}

export type Post = NonNullable<Awaited<ReturnType<typeof getPost>>>;
/** A post's fields without its article text (as in the blog list) */
export type PostFields = Omit<Post, "bodyEn" | "bodyAr">;

const MONTHS: Record<Lang, string[]> = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  ar: ["كانون الثاني", "شباط", "آذار", "نيسان", "أيار", "حزيران", "تموز", "آب", "أيلول", "تشرين الأول", "تشرين الثاني", "كانون الأول"],
};

/** "2026-11-05T20:00:00" → "5 November 2026" / "5 تشرين الثاني 2026" */
export function formatDate(published: string | null, lang: Lang) {
  const [y, m, d] = (published ?? "").slice(0, 10).split("-").map(Number);
  return y ? `${d} ${MONTHS[lang][m - 1]} ${y}` : "";
}
export const isoDate = (published: string | null) => (published ?? "").slice(0, 10);

/** Reading time as shown under the title; worked out from the length when the post doesn't set it. */
export function readingTime(minutes: number | null, words: number, lang: Lang) {
  const n = minutes && minutes > 0 ? minutes : Math.max(1, Math.round(words / 200));
  if (lang === "en") return `${n} min read`;
  if (n === 1) return "مدة القراءة دقيقة واحدة";
  if (n === 2) return "مدة القراءة دقيقتان";
  return n <= 10 ? `مدة القراءة ${n} دقائق` : `مدة القراءة ${n} دقيقة`;
}

/** The post's text in one language, with its fallbacks for empty fields. */
export function postText(post: PostFields, lang: Lang) {
  const en = lang === "en";
  const title = en ? post.title : post.titleAr || post.title;
  const excerpt = (en ? post.excerptEn : post.excerptAr) || post.excerptEn;
  return {
    title,
    otherTitle: en ? post.titleAr : post.title,
    excerpt,
    alt: (en ? post.coverAltEn : post.coverAltAr) || title,
    metaTitle: (en ? post.metaTitleEn : post.metaTitleAr) || title,
    metaDescription: (en ? post.metaDescriptionEn : post.metaDescriptionAr) || excerpt,
    minutes: en ? post.readMinutesEn : post.readMinutesAr,
    sidebar: {
      title: en ? post.sidebar.titleEn : post.sidebar.titleAr,
      text: en ? post.sidebar.textEn : post.sidebar.textAr,
      button: en ? post.sidebar.buttonEn : post.sidebar.buttonAr,
      showPhone: post.sidebar.showPhone,
    },
  };
}
