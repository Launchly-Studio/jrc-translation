import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const PAGES = "about|services|certified-translation-amman|interpretation-services-jordan|visa-immigration-translation|military-interpretation-jordan|languages|faq|blog|contact";
const POSTS = "certified-translation-amman|military-interpreting-jordan|certified-translation-jordan";
const arQuery = [{ type: "query" as const, key: "lang", value: "ar" }];
const enQuery = [{ type: "query" as const, key: "lang", value: "en" }];
// The browser's first language is English ("en", "en-US,en;q=0.9" …)
const enBrowser = [{ type: "header" as const, key: "accept-language", value: "[eE][nN](?:[-,;].*)?" }];

const config: NextConfig = {
  trailingSlash: true,
  // Basic security headers on every address (Vercel adds Strict-Transport-Security itself)
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // The site root opens in English for English browsers and in Arabic for everyone else
  // (temporary redirects, as the answer depends on the visitor), and the addresses the site had before
  // each language got its own (/about.html, /about.html?lang=ar …) still arrive.
  async redirects() {
    return [
      // The dashboard lives at /keystatic; /admin is the easy-to-remember address
      { source: "/admin", destination: "/keystatic", permanent: false },
      { source: "/admin/:path*", destination: "/keystatic/:path*", permanent: false },
      { source: "/", has: enQuery, destination: "/en/", permanent: false },
      { source: "/", has: arQuery, destination: "/ar/", permanent: false },
      { source: "/", has: enBrowser, destination: "/en/", permanent: false },
      { source: "/", destination: "/ar/", permanent: false },
      { source: "/index.html", has: enQuery, destination: "/en/", permanent: false },
      { source: "/index.html", destination: "/ar/", permanent: false },
      { source: `/:page(${PAGES}).html`, has: arQuery, destination: "/ar/:page/", permanent: true },
      { source: `/:page(${PAGES}).html`, destination: "/en/:page/", permanent: true },
      { source: `/blog-:post(${POSTS}).html`, has: arQuery, destination: "/ar/blog/:post/", permanent: true },
      { source: `/blog-:post(${POSTS}).html`, destination: "/en/blog/:post/", permanent: true },
    ];
  },
};

export default withNextIntl(config);
