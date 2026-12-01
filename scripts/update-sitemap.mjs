#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const BASE_URL = "https://royalpresses.in";

const ROUTES = [
  { file: "index.html", urlPath: "/", changefreq: "weekly", priority: "1.0" },
  { file: "machine-range.html", urlPath: "/machine-range.html", changefreq: "monthly", priority: "0.9" },
  { file: "specifications.html", urlPath: "/specifications.html", changefreq: "monthly", priority: "0.9" },
  { file: "drive-system.html", urlPath: "/drive-system.html", changefreq: "monthly", priority: "0.8" },
  { file: "contact.html", urlPath: "/contact.html", changefreq: "monthly", priority: "0.8" }
];

function getLastMod(filePath) {
  const fullPath = path.join(rootDir, filePath);
  const stat = fs.statSync(fullPath);
  try {
    const dirty = execSync(`git status --porcelain -- "${filePath}"`, {
      cwd: rootDir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
    if (dirty) {
      return stat.mtime.toISOString().slice(0, 10);
    }
    const gitDate = execSync(`git log -1 --format=%cs -- "${filePath}"`, {
      cwd: rootDir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(gitDate)) {
      return gitDate;
    }
  } catch {
    // Fall back to filesystem mtime when git history is unavailable
  }
  return stat.mtime.toISOString().slice(0, 10);
}

const urlEntries = ROUTES.filter((route) => fs.existsSync(path.join(rootDir, route.file))).map((route) => {
  const lastmod = getLastMod(route.file);
  return [
    "  <url>",
    `    <loc>${BASE_URL}${route.urlPath}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${route.changefreq}</changefreq>`,
    `    <priority>${route.priority}</priority>`,
    "  </url>"
  ].join("\n");
});

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urlEntries,
  "</urlset>",
  ""
].join("\n");

fs.writeFileSync(path.join(rootDir, "sitemap.xml"), xml, "utf8");
console.log(`Updated sitemap.xml with ${urlEntries.length} canonical URLs.`);
