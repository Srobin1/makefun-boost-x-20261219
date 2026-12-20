 // Boost X entry for the round closing 03:00 on 21 Dec 2026 (Asia/Bangkok).
// The four quote posts live in POSTS.json; this script just prints them so
// anyone can check the entry without extra dependencies. Node 22, stdlib only.

import { readFileSync } from "node:fs";

type PostsFile = { posts: string[] };

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as PostsFile;

if (!Array.isArray(data.posts) || data.posts.length === 0) {
  console.error("POSTS.json has no posts yet");
  process.exit(1);
}

console.log(`Boost X entry (round 19/12): ${data.posts.length} post(s)`);
for (const [index, url] of data.posts.entries()) {
  console.log(`${index + 1}. ${url}`);
}
