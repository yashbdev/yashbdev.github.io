import { execFileSync } from "node:child_process";
import { copyFile, lstat, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const publicDir = "public";
const exportDir = "out";
const files = [
  "favicon.ico",
  "interactions/assistant.mjs",
  "interactions/case-study.mjs",
  "interactions/faq.mjs",
  "interactions/home.mjs",
  "interactions/legacy-entry.mjs",
  "interactions/mount.mjs",
  "interactions/pwa.mjs",
  "interactions/resume.mjs",
  "interactions/robot.mjs",
  "interactions/scope.mjs",
  "googlea3a86b52f586632b.html",
  "manifest.webmanifest",
  "robots.txt",
  "sitemap.xml",
  "portfolio-knowledge.json",
  "styles.css",
  "assistant.css",
  "faq-navigator.css",
  "pwa.css",
  "resume-modal.css",
  "robot-stage.css",
  "assistant.js",
  "chat-fallback.js",
  "faq-navigator.js",
  "pwa.js",
  "resume-modal.js",
  "robot-stage.js",
  "script.js",
  "projects/case-study.css",
  "projects/case-study.js",
  "projects/case-study-data.js",
  "projects/case-study-render.mjs",
];

async function listFiles(directory) {
  const paths = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      paths.push(...await listFiles(path));
    } else if (entry.isFile()) {
      paths.push(path);
    } else {
      throw new Error(`Unexpected entry in static files: ${path}`);
    }
  }
  return paths;
}

async function exportWorker(directory, extraFiles = []) {
  let worker = await readFile("sw.js", "utf8");
  const version = "const CACHE_VERSION = 'yb-portfolio-v";
  const extras = [
    "./projects/case-study.js?v=8",
    ...extraFiles.map((path) => `./${path}`),
  ];
  if (!worker.includes(version) || !worker.includes("const CORE_PRECACHE = [")) {
    throw new Error("The legacy service worker structure changed");
  }
  worker = worker
    .replace(/const CACHE_VERSION = 'yb-portfolio-v\d+';/, "const CACHE_VERSION = 'yb-portfolio-next-v51';")
    .replace("const CORE_PRECACHE = [", `const CORE_PRECACHE = [\n  ${extras.map((path) => JSON.stringify(path)).join(",\n  ")},`)
    .replace(
      ".filter((name) => name !== CORE_CACHE && name !== ASSET_CACHE)",
      ".filter((name) => /^yb-portfolio-(?:next-)?v\\d+-(?:core|assets)$/.test(name) && name !== CORE_CACHE && name !== ASSET_CACHE)",
    );
  await writeFile(join(directory, "sw.js"), worker);
}

async function prepare() {
  const assets = execFileSync("git", ["ls-files", "-z", "--", "assets/"], { encoding: "utf8" })
    .split("\0")
    .filter(Boolean);
  if (!assets.length) throw new Error("No tracked portfolio assets found");
  const allowed = [...files, ...assets];
  await mkdir(publicDir, { recursive: true });

  const managed = new Set([...allowed, "sw.js"].map((path) => join(publicDir, path)));
  for (const path of await listFiles(publicDir)) {
    if (!managed.has(path)) throw new Error(`Unexpected file in generated public directory: ${path}`);
  }
  for (const source of allowed) {
    if (!(await lstat(source)).isFile()) throw new Error(`Static source must be a regular file: ${source}`);
    const destination = join(publicDir, source);
    await mkdir(dirname(destination), { recursive: true });
    await copyFile(source, destination);
  }

  await exportWorker(publicDir);
}

async function finalize() {
  const paths = (await listFiles(exportDir))
    .map((path) => path.slice(exportDir.length + 1))
    .filter((path) => (/^_next\/static\/.*\.(?:m?js|css)$/.test(path) || (path.includes("__next.") || path === "index.txt" || path.endsWith("/index.txt")) && path.endsWith(".txt")))
    .sort();

  if (!paths.some((path) => path.startsWith("_next/static/"))) {
    throw new Error("The static export is missing its Next.js client chunks");
  }
  await exportWorker(exportDir, paths);
  // GitHub Pages' Jekyll step drops underscore-prefixed folders (_next, _not-found) without this marker.
  await writeFile(join(exportDir, ".nojekyll"), "");
}

switch (process.argv[2]) {
  case "prepare":
    await prepare();
    break;
  case "finalize":
    await finalize();
    break;
  default:
    throw new Error("Expected prepare or finalize");
}
