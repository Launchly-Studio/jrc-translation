# Jordan River Center for Certified Translation (JRC) — website

Next.js (App Router) site in English and Arabic: `/en/…` and `/ar/…`.

- `app/[lang]/…/page.tsx` — the pages (server components, styled with Tailwind classes)
- `components/` — header, footer, icons, and `EnhanceClient.tsx`, the only code that runs in the browser
- `content/pages/*.json` — every text of the site, English and Arabic side by side (read on the server with next-intl through `lib/messages.ts`)
- `content/blog/<slug>/` — blog posts: `index.json` plus the article in `bodyEn.mdoc` / `bodyAr.mdoc`, shown by `app/[lang]/blog/[slug]/page.tsx`
- `content/faq.json` — the FAQ page questions and answers (a list in the dashboard; also builds the FAQPage data for search engines)
- `content/settings/contact.json` — phone, WhatsApp, email, map and social links (`lib/contact.ts`)
- `content/settings/images.json` — pictures replaced in the dashboard (`lib/image-slots.ts`, `lib/images.ts`)
- `app/globals.css` — theme colours and fonts, the conditions the classes use, and the few rules that stay rules
- `public/assets/` — pictures and the logo
- `next.config.ts` — the site root opens in English for English browsers, otherwise in Arabic; old `.html` addresses still arrive

```
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Dashboard

The office edits the site at `/admin` (same as `/keystatic`), built with [Keystatic](https://keystatic.com):
blog posts, every page text, pictures and contact details. Each save is a commit to this repository, and
Vercel publishes it about a minute later.

- `keystatic.config.ts` — what the dashboard shows. Sign-in is through Keystatic Cloud (project set in
  `KEYSTATIC_CLOUD_PROJECT`); with `npm run dev` it edits the files on your computer instead.
- After adding or removing a text key in a page, run `npm run dashboard:gen` so the dashboard and
  `lib/messages.gen.ts` know about it. New keys go in `content/pages/<page>.json` as `{ "en": "…", "ar": "…" }`.
- New replaceable pictures are added in `lib/image-slots.ts`; pages show them with `img()` / `cssUrl()` or the
  `--a-<file>` CSS variables written by the layout.
- The structured data (JSON-LD) of the fixed pages still repeats some page texts in code: when a heading or
  FAQ answer is changed in the dashboard, the search-engine copy keeps the old wording until updated here.
