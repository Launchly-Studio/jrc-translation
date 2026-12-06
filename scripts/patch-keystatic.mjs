// Runs after `npm install` (postinstall): two small changes to the dashboard (Keystatic).
//  1. The site ends every address with a slash (trailingSlash in next.config.ts); the dashboard reads that
//     slash as an extra, empty part of the address and shows "Not found" – for example when coming back
//     from the Keystatic Cloud sign-in. This makes it skip empty parts.
//  2. "Duplicate entry…" copies every field; for blog posts the copy should start as a draft, so it isn't
//     published by accident. This sets `status` to "draft" on a duplicate when the collection has that field.
// Safe to run more than once; it warns if Keystatic's code changed and a fix no longer applies.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const dir = "node_modules/@keystatic/core/dist";
const fixes = [
  {
    name: "trailing slash",
    from: 'replaced.split("/").map(decodeURIComponent)',
    to: 'replaced.split("/").filter(Boolean).map(decodeURIComponent)',
  },
  {
    name: "duplicate as draft",
    from: "const defaultSlugVal = duplicateInitalState[collectionConfig.slugField];",
    to: 'duplicateInitalState = collectionConfig.schema.status ? { ...duplicateInitalState, status: "draft" } : duplicateInitalState;\n      const defaultSlugVal = duplicateInitalState[collectionConfig.slugField];',
  },
];
const files = readdirSync(dir).filter((f) => f.endsWith(".js")).map((f) => `${dir}/${f}`);
for (const fix of fixes) {
  let done = 0;
  for (const path of files) {
    const s = readFileSync(path, "utf8");
    if (s.includes(fix.to)) { done++; continue; }
    if (s.includes(fix.from)) { writeFileSync(path, s.split(fix.from).join(fix.to)); done++; }
  }
  console.log(done ? `keystatic: ${fix.name} fix in place (${done} file${done > 1 ? "s" : ""})` : `keystatic: WARNING – ${fix.name} fix not applied, check scripts/patch-keystatic.mjs`);
}
