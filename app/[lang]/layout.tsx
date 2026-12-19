import type { Metadata } from "next";
import { Cairo, Inter, Playfair_Display } from "next/font/google";
import { setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import { organisation } from "@/lib/seo";
import { imageCssVars } from "@/lib/images";
import { LANGS, SITE, type Lang } from "@/lib/site";
import "../globals.css";

const cairo = Cairo({ subsets: ["arabic", "latin"], weight: ["400", "500", "600", "700", "800"], variable: "--f-cairo", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-inter", display: "swap", preload: false });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], variable: "--f-playfair", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/assets/logo.svg", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

// Only /en/… and /ar/… exist, and every page is built ahead of time
export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  setRequestLocale(lang);
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`${cairo.variable} ${inter.variable} ${playfair.variable}`}>
      <body>
        {/* The pictures chosen in the dashboard, for backgrounds set in class names and globals.css */}
        <style dangerouslySetInnerHTML={{ __html: imageCssVars() }} />
        {children}
        <JsonLd data={organisation(lang)} />
      </body>
    </html>
  );
}
