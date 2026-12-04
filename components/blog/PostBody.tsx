// Shows an article written in the dashboard (Markdoc) with the site's own article styles.
import Markdoc, { type Node, type Config } from "@markdoc/markdoc";
import Link from "next/link";
import React from "react";

const markdocConfig: Config = {
  nodes: {
    paragraph: { render: "Paragraph" },
    heading: { render: "Heading", attributes: { level: { type: Number, required: true } } },
    list: { render: "List", attributes: { ordered: { type: Boolean } } },
    item: { render: "Item" },
    link: { render: "A", attributes: { href: { type: String, required: true } } },
  },
  tags: { note: { render: "Note" } },
};

const LINK = "text-blue font-semibold underline [text-underline-offset:3px]";
const components = {
  Paragraph: ({ children }: { children: React.ReactNode }) => <p className="mb-[18px]">{children}</p>,
  Heading: ({ level, children }: { level: number; children: React.ReactNode }) =>
    level <= 2 ? (
      <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{children}</h2>
    ) : (
      <h3 className="text-[19px] mt-[26px] mx-0 mb-[8px] font-body font-bold ar:leading-[1.45]">{children}</h3>
    ),
  List: ({ ordered, children }: { ordered?: boolean; children: React.ReactNode }) =>
    ordered ? <ol className="mt-0 mx-0 mb-[20px] ps-[22px] list-decimal">{children}</ol> : <ul className="mt-0 mx-0 mb-[20px]">{children}</ul>,
  Item: ({ children }: { children: React.ReactNode }) => (
    <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue [ol_&]:ps-0 [ol_&]:before:hidden">{children}</li>
  ),
  A: ({ href, children }: { href: string; children: React.ReactNode }) =>
    href.startsWith("/") ? (
      <Link className={LINK} href={href}>{children}</Link>
    ) : (
      <a className={LINK} href={href} target="_blank" rel="noopener">{children}</a>
    ),
  Note: ({ children }: { children: React.ReactNode }) => (
    <div className="post-note mb-[18px] mt-[30px] py-[16px] px-[20px] bg-bg-soft border-s-[4px] [border-inline-start-style:solid] border-s-gold rounded-[10px] text-[15px] text-muted [&>p]:mb-0">{children}</div>
  ),
};

export default function PostBody({ node }: { node: Node }) {
  const content = Markdoc.transform(node, markdocConfig);
  return <>{Markdoc.renderers.react(content, React, { components })}</>;
}

/** Number of words, for the reading time. */
export function countWords(node: Node) {
  let n = 0;
  for (const child of node.walk()) if (child.type === "text" && typeof child.attributes.content === "string") n += child.attributes.content.split(/\s+/).filter(Boolean).length;
  return n;
}
