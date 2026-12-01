#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const HOST = "royalpresses.in";
const INDEXNOW_KEY = "ebca13a1af515b5eb5ba075023829835";
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;

const sitemapPath = path.join(rootDir, "sitemap.xml");
const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
const urlList = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1].trim());

if (urlList.length === 0) {
  throw new Error("No <loc> entries found in sitemap.xml.");
}

const payload = {
  host: HOST,
  key: INDEXNOW_KEY,
  keyLocation: KEY_LOCATION,
  urlList
};

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: {
    "Content-Type": "application/json; charset=utf-8"
  },
  body: JSON.stringify(payload)
});

const body = await response.text();
console.log(`IndexNow status: ${response.status} ${response.statusText}`);
if (body) console.log(body);
if (!response.ok) {
  process.exitCode = 1;
}
