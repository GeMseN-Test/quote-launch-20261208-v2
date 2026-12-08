// Quote the Launch v2 entrypoint.
// Reads the POST.json sitting beside this file, prints the X post URL,
// and copies the same JSON into the grader output folder when present.
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postPath = join(here, "POST.json");
const raw = readFileSync(postPath, "utf8");
const post = JSON.parse(raw) as { url?: string };

if (!post.url || !post.url.startsWith("https://x.com/")) {
  throw new Error("POST.json must name an https://x.com/ post URL");
}

console.log(post.url);

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? join(process.env.MAKEFUN_OUTPUT_DIR, "output")
  : "/output";

if (existsSync(dirname(outDir)) || process.env.MAKEFUN_OUTPUT_DIR) {
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "POST.json");
  copyFileSync(postPath, target);
  // Grader output files must stay readable on every run.
  chmodSync(target, 0o644);
}
