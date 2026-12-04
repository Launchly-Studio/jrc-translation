// Runs after `npm install` (postinstall). The site ends every address with a slash (trailingSlash in
// next.config.ts); the dashboard (Keystatic) reads that slash as an extra, empty part of the address and
// shows "Not found" – for example when coming back from the Keystatic Cloud sign-in. This makes it skip
// empty parts. Safe to run more than once; it reports if Keystatic's code changed and the fix no longer applies.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const dir = "node_modules/@keystatic/core/dist";
const from = 'replaced.split("/").map(decodeURIComponent)';
const to = 'replaced.split("/").filter(Boolean).map(decodeURIComponent)';
let patched = 0, already = 0;
for (const f of readdirSync(dir).filter((f) => f.endsWith(".js"))) {
  const path = `${dir}/${f}`;
  const s = readFileSync(path, "utf8");
  if (s.includes(to)) already++;
  if (s.includes(from)) { writeFileSync(path, s.split(from).join(to)); patched++; }
}
console.log(patched || already ? `keystatic: trailing-slash fix in place (${patched} patched, ${already} already)` : "keystatic: WARNING – trailing-slash fix not applied, check scripts/patch-keystatic.mjs");
