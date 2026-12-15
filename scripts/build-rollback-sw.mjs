// Builds the rollback service worker: the legacy (main) worker with a new cache
// version and a cleanup step limited to this portfolio's own caches.
// Usage: node scripts/build-rollback-sw.mjs [output-path] [git-ref]
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const output = process.argv[2] || "docs/rollback/sw.js";
const ref = process.argv[3] || "main";
const ROLLBACK_VERSION = "yb-portfolio-v46";

let worker = execFileSync("git", ["show", `${ref}:sw.js`], { encoding: "utf8" });
const unsafe = ".filter((name) => name !== CORE_CACHE && name !== ASSET_CACHE)";
if (!worker.includes(unsafe) || !/const CACHE_VERSION = 'yb-portfolio-v\d+';/.test(worker)) {
  throw new Error("The legacy service worker structure changed");
}
worker = worker
  .replace(/const CACHE_VERSION = 'yb-portfolio-v\d+';/, `const CACHE_VERSION = '${ROLLBACK_VERSION}';`)
  .replace(
    unsafe,
    ".filter((name) => /^yb-portfolio-(?:next-)?v\\d+-(?:core|assets)$/.test(name) && name !== CORE_CACHE && name !== ASSET_CACHE)",
  );
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, worker);
console.log(`Wrote ${output} (${ROLLBACK_VERSION}) from ${ref}:sw.js`);
