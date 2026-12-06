// The dashboard (jrc-translation.com/keystatic, also /admin): what the office can edit and where it is kept.
// Every save becomes a commit on GitHub, and Vercel publishes the site again about a minute later.
import { collection, config, fields, singleton } from "@keystatic/core";
import { wrapper } from "@keystatic/core/content-components";
import { PAGE_SINGLETONS, PAGE_SINGLETON_KEYS } from "./keystatic/pages.gen";
import { IMAGE_SINGLETON } from "./keystatic/images";

// Keystatic Cloud lets the office sign in with an email address, without a GitHub account.
// Set to "<team>/<project>" from the Keystatic Cloud project settings.
export const KEYSTATIC_CLOUD_PROJECT = "jrc-translation/jrc-translation";

const body = (label: string) =>
  fields.markdoc({
    label,
    options: { image: false, table: false, codeBlock: false, code: false, divider: false, blockquote: false },
    components: {
      note: wrapper({ label: "Note box", description: "A small shaded box for a remark or disclaimer", schema: {} }),
    },
  });

export default config({
  storage: process.env.NODE_ENV === "development" ? { kind: "local" } : { kind: "cloud" },
  cloud: { project: KEYSTATIC_CLOUD_PROJECT },
  ui: {
    brand: { name: "JRC website" },
    navigation: {
      Blog: ["posts"],
      "Contact & pictures": ["contact", "images"],
      FAQ: ["faq"],
      "Page texts": [...PAGE_SINGLETON_KEYS],
    },
  },
  collections: {
    posts: collection({
      label: "Blog posts",
      path: "content/blog/*/",
      slugField: "title",
      format: { data: "json" },
      entryLayout: "form",
      columns: ["title", "status", "published"],
      schema: {
        title: fields.slug({
          name: { label: "Title (English)", validation: { length: { min: 1 } } },
          slug: { label: "Web address", description: "Becomes jrc-translation.com/en/blog/<this>/ – only letters, numbers and dashes. Don't change it after publishing." },
        }),
        titleAr: fields.text({ label: "العنوان (Arabic title)", validation: { length: { min: 1 } } }),
        status: fields.select({
          label: "Status",
          description: "Drafts are saved here but not shown on the website. A duplicated post always starts as a draft.",
          options: [
            { label: "Draft – not on the website", value: "draft" },
            { label: "Published – on the website", value: "published" },
          ],
          defaultValue: "draft",
        }),
        published: fields.datetime({ label: "Date", description: "Shown on the post; newest posts are listed first", defaultValue: { kind: "now" }, validation: { isRequired: true } }),
        cover: fields.image({
          label: "Cover picture",
          description: "Wide picture (16:9), at least 1600 × 900 pixels",
          directory: "public/assets/blog",
          publicPath: "/assets/blog/",
          validation: { isRequired: true },
        }),
        coverAltEn: fields.text({ label: "Cover picture description (English)", description: "For search engines and screen readers" }),
        coverAltAr: fields.text({ label: "وصف الصورة (Arabic)" }),
        bannerFocus: fields.integer({
          label: "Banner focus (0–100)",
          description: "Which part of the cover shows in the wide banner at the top: 0 = top edge, 50 = middle, 100 = bottom edge",
          defaultValue: 50,
          validation: { min: 0, max: 100 },
        }),
        excerptEn: fields.text({ label: "Short summary (English)", description: "Shown on the blog list", multiline: true }),
        excerptAr: fields.text({ label: "ملخص قصير (Arabic)", multiline: true }),
        bodyEn: body("Article (English)"),
        bodyAr: body("المقال (Arabic)"),
        metaTitleEn: fields.text({ label: "Google title (English)", description: "Leave empty to use the title" }),
        metaTitleAr: fields.text({ label: "عنوان جوجل (Arabic)" }),
        metaDescriptionEn: fields.text({ label: "Google description (English)", multiline: true, description: "Leave empty to use the short summary" }),
        metaDescriptionAr: fields.text({ label: "وصف جوجل (Arabic)", multiline: true }),
        keywords: fields.text({ label: "Search keywords", description: "Separated by commas", multiline: true }),
        readMinutesEn: fields.integer({ label: "Reading time in minutes (English)", description: "Leave empty to work it out from the length" }),
        readMinutesAr: fields.integer({ label: "مدة القراءة بالدقائق (Arabic)" }),
        sidebar: fields.object(
          {
            titleEn: fields.text({ label: "Heading (English)", defaultValue: "Need a certified translation?" }),
            titleAr: fields.text({ label: "العنوان (Arabic)", defaultValue: "تحتاج إلى ترجمة معتمدة؟" }),
            textEn: fields.text({ label: "Extra line (English, optional)" }),
            textAr: fields.text({ label: "سطر إضافي (Arabic, optional)" }),
            showPhone: fields.checkbox({ label: "Show the phone number", defaultValue: true }),
            buttonEn: fields.text({ label: "Button (English)", defaultValue: "Request a quote" }),
            buttonAr: fields.text({ label: "الزر (Arabic)", defaultValue: "اطلب عرض سعر" }),
          },
          { label: "Blue box beside the article" },
        ),
      },
    }),
  },
  singletons: {
    contact: singleton({
      label: "Contact details",
      path: "content/settings/contact",
      format: { data: "json" },
      schema: {
        phone: fields.text({ label: "Phone number", description: "As it should appear, e.g. +962-776053228", validation: { length: { min: 6 } } }),
        whatsapp: fields.text({ label: "WhatsApp number", description: "With country code, e.g. +962-776053228", validation: { length: { min: 6 } } }),
        email: fields.text({ label: "Email address", validation: { length: { min: 3 } } }),
        mapsLink: fields.url({ label: "Google Maps link", description: "Opens when visitors click the address", validation: { isRequired: true } }),
        mapSearch: fields.text({ label: "Map location", description: "What the map on the home and contact pages searches for (name and area of the office)" }),
        facebook: fields.url({ label: "Facebook page", validation: { isRequired: true } }),
        instagram: fields.url({ label: "Instagram page", validation: { isRequired: true } }),
        linkedin: fields.url({ label: "LinkedIn page", validation: { isRequired: true } }),
      },
    }),
    images: IMAGE_SINGLETON,
    faq: singleton({
      label: "FAQ questions",
      path: "content/faq",
      format: { data: "json" },
      schema: {
        questions: fields.array(
          fields.object(
            {
              questionEn: fields.text({ label: "Question (English)", validation: { length: { min: 1 } } }),
              questionAr: fields.text({ label: "السؤال (Arabic)", validation: { length: { min: 1 } } }),
              answerEn: fields.text({ label: "Answer (English)", multiline: true, validation: { length: { min: 1 } } }),
              answerAr: fields.text({ label: "الجواب (Arabic)", multiline: true, validation: { length: { min: 1 } } }),
            },
            { layout: [6, 6, 6, 6] },
          ),
          {
            label: "Questions on the FAQ page",
            description:
              "Add, edit, delete or drag to reorder. The first question shows open. To add a link inside an answer, write [the words](/en/contact/).",
            itemLabel: (props) => props.fields.questionEn.value || "New question",
          },
        ),
      },
    }),
    ...PAGE_SINGLETONS,
  },
});

