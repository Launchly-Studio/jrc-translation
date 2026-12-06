// An FAQ answer written in the dashboard: plain text, where [words](/en/contact/) becomes a link
// and phone numbers keep their left-to-right order inside Arabic text.
import Link from "next/link";
import React from "react";

const LINK = "text-blue font-semibold underline [text-underline-offset:3px]";

function phones(text: string, key: string) {
  return text.split(/(\+?\d[\d -]{6,}\d)/).map((part, i) =>
    i % 2 ? <span key={`${key}-${i}`} dir="ltr">{part}</span> : part,
  );
}

export default function FaqAnswer({ text }: { text: string }) {
  const parts = text.split(/\[([^\]]+)\]\(([^)\s]+)\)/);
  const out: React.ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    out.push(...phones(parts[i], `t${i}`));
    if (i + 2 < parts.length) {
      const [label, href] = [parts[i + 1], parts[i + 2]];
      out.push(
        href.startsWith("/") ? (
          <Link key={`l${i}`} className={LINK} href={href}>{label}</Link>
        ) : (
          <a key={`l${i}`} className={LINK} href={href} target="_blank" rel="noopener">{label}</a>
        ),
      );
    }
  }
  return <>{out}</>;
}
