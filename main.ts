// Boost-X daily entry 2026-12-20: hands the four quote-post URLs to the grader.
// Reads POSTS.json beside this file and copies it, plus a plain entry.txt with
// one URL per line, into MAKEFUN_OUTPUT_DIR (default /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw);
const posts = data.posts;
if (!Array.isArray(posts) || posts.length === 0) {
  throw new Error("POSTS.json must hold a non-empty posts array");
}
if (new Set(posts).size !== posts.length) {
  throw new Error("POSTS.json holds a duplicate post URL");
}
for (const url of posts) {
  if (typeof url !== "string" || !url.startsWith("https://x.com/")) {
    throw new Error(`not an X post URL: ${url}`);
  }
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
writeFileSync(join(out, "entry.txt"), posts.join("\n") + "\n");
console.log(`boost-x: ${posts.length} posts -> ${out}`);
