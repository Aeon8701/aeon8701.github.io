import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import registry from "../src/data/registry.json" with { type: "json" };
import { books, profiles } from "../src/data/site.mjs";

const root = join(import.meta.dirname, "..");
const dist = join(root, "dist");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else files.push(path);
  }
  return files;
}

function decode(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

const stated = new Map();
for (const item of registry.publications) {
  if (item.url) stated.set(item.url, item.title);
}
for (const item of registry.articulations) {
  for (const source of item.sourceLinks ?? []) {
    if (source.url && !stated.has(source.url)) stated.set(source.url, source.title);
  }
}
for (const profile of profiles) stated.set(profile.href, profile.label);
for (const book of books) stated.set(book.amazon, book.title);

const htmlFiles = (await walk(dist)).filter((file) => file.endsWith(".html"));
const linked = new Set();
for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  for (const match of html.matchAll(/href="(https?:\/\/[^"]+)"/g)) linked.add(match[1]);
}
for (const url of stated.keys()) linked.add(url);

function comparable(value) {
  return decode(value)
    .replace(/\s+/g, " ")
    .replace(/[|]/g, "|")
    .trim()
    .toLowerCase();
}

function titlesAgree(expected, found) {
  if (!expected || !found) return false;
  const a = comparable(expected);
  const b = comparable(found);
  if (a === b) return true;
  const stripped = b
    .replace(/\s+[-|–—]\s+philarchive$/i, "")
    .replace(/\s+[-|–—]\s+substack$/i, "")
    .replace(/\s+by\s+aeon.*$/i, "")
    .trim();
  return stripped === a || stripped.startsWith(a) || a.startsWith(stripped);
}

async function check(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "user-agent":
          "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        accept: "text/html",
      },
    });
    const html = await response.text();
    const og = html.match(/property="og:title" content="([^"]*)"/i);
    const title = html.match(/<title>([\s\S]*?)<\/title>/i);
    const found = decode((og?.[1] || title?.[1] || "").replace(/\s+/g, " "));
    const expected = stated.get(url) || "";
    return {
      url,
      stated: expected,
      status: response.status,
      finalUrl: response.url,
      found,
      result:
        response.status === 403
          ? "automated verification blocked"
          : !expected
            ? "no stated title"
            : titlesAgree(expected, found)
              ? "match"
              : "mismatch",
    };
  } catch (error) {
    return {
      url,
      stated: stated.get(url) || "",
      status: error.name === "AbortError" ? "timeout" : "error",
      finalUrl: "",
      found: "",
      result: "mismatch",
      error: error.message,
    };
  } finally {
    clearTimeout(timer);
  }
}

const ownOrigin = "https://aeon8701.github.io";
const urls = [...linked].filter((url) => !url.startsWith(ownOrigin)).sort();
const results = [];
for (let i = 0; i < urls.length; i += 6) {
  const batch = urls.slice(i, i + 6);
  results.push(...(await Promise.all(batch.map(check))));
  console.log(`checked ${Math.min(i + 6, urls.length)}/${urls.length}`);
}

const unverified = [];
for (const item of registry.articulations) {
  if (!item.attribution) unverified.push(`${item.name}: attribution`);
  if (!item.currentDefinition) unverified.push(`${item.name}: current definition`);
  if (!item.historicalFormulations?.length) unverified.push(`${item.name}: documented historical formulation`);
  if (!item.earliestPublication?.date) unverified.push(`${item.name}: earliest publication date`);
  const ph = (item.sourceLinks ?? []).find((source) => source.venue === "PhilArchive" && !source.date);
  if (ph) unverified.push(`${item.name}: PhilArchive date for ${ph.url}`);
}
for (const item of registry.publications) {
  if (!item.originalPublicationDate) unverified.push(`Publication “${item.title}”: original publication date`);
  if (!item.revisionDate) unverified.push(`Publication “${item.title}”: revision date`);
}

const lines = [
  "# Link audit",
  "",
  `Fetched ${results.length} external URLs on 2026-11-30.`,
  "Pages is deployed at https://aeon8701.github.io/. This audit checks external URLs only.",
  "HTTP 403 from PhilArchive or PhilPeople is automated verification blocked, not a broken link.",
  "A match means the page’s `og:title` or `<title>` is the stated title, or the stated title is the page title with a site suffix removed.",
  "",
  "| Stated title | URL | Status | Result | Page title |",
  "| --- | --- | --- | --- | --- |",
];
for (const row of results) {
  const cell = (value) => String(value ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
  lines.push(`| ${cell(row.stated)} | ${cell(row.url)} | ${cell(row.status)} | ${cell(row.result)} | ${cell(row.found)} |`);
}
lines.push("", "## Unverified fields", "");
for (const item of unverified) lines.push(`- ${item}`);
lines.push("");

const report = lines.join("\n");
await writeFile(join(root, "docs", "link-audit.md"), report);
await writeFile("/cursor/stores/self/link-audit.md", report);
const mismatches = results.filter((row) => row.result !== "match" || Number(row.status) >= 400 || row.status === "error" || row.status === "timeout");
console.log(`matches ${results.length - mismatches.length}/${results.length}`);
console.log("problems", mismatches.length);
for (const row of mismatches.slice(0, 30)) {
  console.log(row.status, row.result, row.url);
  if (row.found) console.log("  found:", row.found.slice(0, 140));
  if (row.stated) console.log("  stated:", row.stated.slice(0, 140));
}
