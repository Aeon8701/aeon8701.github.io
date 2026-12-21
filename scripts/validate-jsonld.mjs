import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import {
  ALTERNATE_NAMES,
  ATTRIBUTION_STATEMENTS,
  BIO_TEXT,
  ESSAY_TITLE,
  HOME_SENTENCE,
  IDS,
  JOB_TITLE,
  PEN_NAME_NOTE,
  PERSON_NAME,
  SITE_NAME,
  SITE_ORIGIN,
  absoluteUrl,
  bookId,
  sameAsLinks,
  books,
  pages,
  profiles,
  registry,
} from "../src/data/site.mjs";
import { corpusEntries, HOMEPAGE_CORPUS_TITLES } from "../src/data/corpus.mjs";
import { groupAttestations } from "../src/data/provenance-display.mjs";

const root = join(import.meta.dirname, "..");
const dist = join(root, "dist");
const errors = [];

function fail(message) {
  errors.push(message);
}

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

function isbnCheckDigitOk(isbn) {
  if (!/^\d{13}$/.test(isbn)) return false;
  const sum = [...isbn].reduce((total, digit, index) => total + Number(digit) * (index % 2 === 0 ? 1 : 3), 0);
  return sum % 10 === 0;
}

function visibleText(html) {
  return html
    .replace(/<script\b[^>]*type="application\/ld\+json"[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
}

function extractJsonLd(html) {
  const blocks = [];
  const pattern = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  for (const match of html.matchAll(pattern)) blocks.push(match[1]);
  return blocks;
}

function findAll(node, predicate, found = []) {
  if (node && typeof node === "object") {
    if (predicate(node)) found.push(node);
    for (const value of Object.values(node)) {
      if (Array.isArray(value)) {
        for (const item of value) findAll(item, predicate, found);
      } else if (value && typeof value === "object") {
        findAll(value, predicate, found);
      }
    }
  }
  return found;
}

function typesOf(node) {
  const value = node?.["@type"];
  return Array.isArray(value) ? value : [value];
}

const files = await walk(dist);
const htmlFiles = files.filter((file) => file.endsWith(".html"));
if (htmlFiles.length < 5) fail(`Expected at least 5 HTML files, found ${htmlFiles.length}`);

const isUnindexedHtml = (file) =>
  file.endsWith(`${join("404.html")}`) ||
  file.includes(`${join("404", "index.html")}`) ||
  file.endsWith(`${join("thank-you.html")}`) ||
  file.includes(`${join("thank-you", "index.html")}`);
const indexed = htmlFiles.filter((file) => !isUnindexedHtml(file));

for (const book of books) {
  if ((book.isbn || !book.format) && !isbnCheckDigitOk(book.isbn)) fail(`ISBN check digit failed for ${book.title}: ${book.isbn}`);
}

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const rel = file.slice(dist.length);
  const is404 = rel.includes("404");
  const isThankYou = rel.includes("thank-you");
  const visible = visibleText(html);
  if (/Beaverton|Oregon/i.test(visible) || /Beaverton|Oregon/i.test(html)) {
    fail(`${rel} still mentions a location`);
  }
  const forms = [...html.matchAll(/<form\b[^>]*>/gi)];
  if (forms.length) fail(`${rel} contains an unexpected form`);
  if (/goodreads/i.test(html)) fail(`${rel} mentions Goodreads`);
  if (/mailto:/i.test(html)) fail(`${rel} contains a mailto link`);

  if (html.includes('content="noindex')) {
    if (isThankYou) {
      if (!html.includes('content="noindex, follow"')) fail(`${rel} should be noindex`);
      if (extractJsonLd(html).length !== 0) fail(`${rel} should not include JSON-LD`);
      continue;
    }
    if (!is404 && !html.includes('rel="canonical"')) fail(`${rel} noindex page is missing a canonical`);
    continue;
  }
  if (isThankYou) fail(`${rel} should be noindex`);

  const blocks = extractJsonLd(html);
  if (is404) {
    if (!html.includes('content="noindex, follow"')) fail(`${rel} should be noindex`);
    if (blocks.length !== 0) fail(`${rel} should not include JSON-LD`);
    continue;
  }

  if (!html.includes('content="index, follow"')) fail(`${rel} missing index, follow`);
  if (!html.includes(`<link rel="canonical" href="${SITE_ORIGIN}`)) fail(`${rel} canonical does not use ${SITE_ORIGIN}`);
  if (!html.includes(`property="og:site_name" content="${SITE_NAME}"`)) fail(`${rel} og:site_name is not ${SITE_NAME}`);
  if (!html.includes('property="og:title"')) fail(`${rel} missing og:title`);
  if (!html.includes('property="og:description"')) fail(`${rel} missing og:description`);
  if (!html.includes('property="og:url"')) fail(`${rel} missing og:url`);
  if (!html.includes('property="og:type"')) fail(`${rel} missing og:type`);
  if (!html.includes("<title>")) fail(`${rel} missing title`);
  if (!html.includes('name="description"')) fail(`${rel} missing description`);
  if (blocks.length !== 1) fail(`${rel} should contain exactly one JSON-LD block, found ${blocks.length}`);
  if (blocks.length === 0) continue;

  let data;
  try {
    data = JSON.parse(blocks[0]);
  } catch (error) {
    fail(`${rel} JSON-LD did not parse: ${error.message}`);
    continue;
  }

  if (data["@context"] !== "https://schema.org") fail(`${rel} @context is not https://schema.org`);
  const people = findAll(data, (node) => typesOf(node).includes("Person") && node.name === PERSON_NAME);
  const isAuthorProfile = rel.endsWith(join("about", "aeon-timaeus-crux", "index.html"));
  if (isAuthorProfile && people.length !== 1) fail(`${rel} must define exactly one full Person`);
  if (!isAuthorProfile && findAll(data, (node) => typesOf(node).includes("Person")).length) {
    fail(`${rel} repeats the full Person node`);
  }
  if (!findAll(data, (node) => node["@id"] === IDS.person).length) fail(`${rel} missing stable Person reference`);
  const person = people.find((node) => node["@id"] === IDS.person);
  if (person) {
    const names = person.alternateName;
    if (!Array.isArray(names) || ALTERNATE_NAMES.some((name) => !names.includes(name))) {
      fail(`${rel} alternateName mismatch`);
    }
    if (person.jobTitle !== JOB_TITLE) fail(`${rel} jobTitle mismatch: ${person.jobTitle}`);
    if ("address" in person) fail(`${rel} Person still has an address`);
    if (person.description !== BIO_TEXT) fail(`${rel} person description does not match the visible biography`);
    const sameAs = person.sameAs ?? [];
    if (sameAs.length !== sameAsLinks.length || sameAsLinks.some((href) => !sameAs.includes(href))) {
      fail(`${rel} sameAs must be only ORCID, PhilPeople, and the Amazon author page`);
    }
    if (sameAs.some((href) => /youtube|substack/i.test(href))) fail(`${rel} sameAs includes a channel that is not an identity profile`);
    if ("worksFor" in person || "memberOf" in person) fail(`${rel} Person should not use worksFor or memberOf`);
  }
  const orgs = findAll(data, (node) => typesOf(node).includes("Organization") && node["@id"] === IDS.organization);
  const org = orgs.find((node) => node.founder) ?? orgs[0];
  if (!org) fail(`${rel} missing Organization ${SITE_NAME}`);
  if (org && org.name !== SITE_NAME) fail(`${rel} organization name mismatch`);
  if (org && org.url !== absoluteUrl("/")) fail(`${rel} organization url mismatch`);
  if (org && org.founder?.["@id"] !== IDS.person) fail(`${rel} organization founder is not the person`);

  const bookNodes = findAll(data, (node) => typesOf(node).includes("Book"));
  const onBook = rel.includes(`${join("books", "")}`) && !rel.endsWith(`${join("books", "index.html")}`);
  const expectsAll = rel.endsWith(`${join("index.html")}`) && !rel.includes(`${join("books", "")}`)
    ? rel === `${join("", "index.html")}` || rel.endsWith(`${join("about", "aeon-timaeus-crux", "index.html")}`)
    : rel.endsWith(`${join("books", "index.html")}`);
  if (rel.endsWith(`${join("books", "index.html")}`) || rel === "/index.html" || rel.endsWith(`${join("about", "aeon-timaeus-crux", "index.html")}`)) {
    if (bookNodes.length !== books.length) fail(`${rel} expected ${books.length} books, found ${bookNodes.length}`);
  } else if (onBook) {
    if (bookNodes.length !== 1) fail(`${rel} expected 1 book, found ${bookNodes.length}`);
  }
  for (const node of bookNodes) {
    if (node.author?.["@id"] !== IDS.person) fail(`${rel} book author is not a reference to #person`);
    const record = books.find((book) => bookId(book) === node["@id"]);
    if (!record) fail(`${rel} book does not match a catalog record`);
    if (record?.spotify || record?.audiobook) {
      if (node.bookFormat !== "https://schema.org/AudiobookFormat" || node.sameAs !== record.spotify ||
          node.name !== record.title || "isbn" in node || "datePublished" in node || "publisher" in node) {
        fail(`${rel} audiobook metadata must not inherit print edition metadata`);
      }
    } else {
      const confirmed = record?.publisherConfirmed === true;
      if (confirmed && node.publisher?.["@id"] !== IDS.organization) {
        fail(`${rel} confirmed book publisher is not a reference to #organization`);
      }
      if (!confirmed && node.publisher) fail(`${rel} book publisher is set without a confirmed edition`);
      if (node.isbn !== record?.isbn) fail(`${rel} isbn does not match the print record`);
      if (record?.format === "Paperback" && node.bookFormat !== "https://schema.org/Paperback") fail(`${rel} paperback format missing`);
    }
    if (node["@id"] && node.author?.name) fail(`${rel} book duplicates the author object`);
  }
  if (rel.endsWith(`${join("philosophy", "phainesis", "index.html")}`)) {
    const terms = findAll(data, (node) => typesOf(node).includes("DefinedTerm") && node.name === "Phainesis");
    const sets = findAll(data, (node) => typesOf(node).includes("DefinedTermSet"));
    if (!terms.length) fail(`${rel} missing Phainesis DefinedTerm`);
    if (!sets.some((node) => node.name === "Perpetualism lexicon" && node.creator?.["@id"] === IDS.person)) {
      fail(`${rel} missing Perpetualism lexicon linked to #person`);
    }
  }
  if (rel.endsWith(`${join("about", "aeon-timaeus-crux", "index.html")}`)) {
    const profiles = findAll(data, (node) => typesOf(node).includes("ProfilePage"));
    if (!profiles.some((node) => node.mainEntity?.["@id"] === IDS.person)) fail(`${rel} ProfilePage mainEntity is not #person`);
  }
}

const home = await readFile(join(dist, "index.html"), "utf8");
const homeVisible = visibleText(home);
if (!home.includes(`<title>${SITE_NAME}</title>`)) fail("Home title is not the site name");
if (!homeVisible.includes(SITE_NAME)) fail("Home page is missing the site wordmark");
if (!home.includes(PERSON_NAME)) fail("Home page is missing the name");
if (!homeVisible.includes(HOME_SENTENCE)) fail("Home page is missing the approved homepage sentence");
if (homeVisible.includes("Richard Roberson") || homeVisible.includes(PEN_NAME_NOTE)) {
  fail("Home page still shows the pen-name note");
}
const booksHtml = await readFile(join(dist,"books","index.html"),"utf8");
for (const book of books) {
  if (!booksHtml.includes(book.title.split(":")[0])) fail(`Book catalogue is missing title: ${book.title}`);
}
for (const href of ["/statement/","/writing/","/books/","/atlas/","/technology/trvce/"]) {
  if (!home.includes('href="'+href+'"')) fail("Homepage is missing destination "+href);
}

const aboutPath = files.find((file) => file.endsWith(`${join("about", "aeon-timaeus-crux", "index.html")}`));
const contactPath = files.find((file) => file.endsWith(`${join("contact", "index.html")}`) || file.endsWith(`${join("contact.html")}`));
if (!aboutPath) fail("Missing about page");
if (!contactPath) fail("Missing contact page");
if (aboutPath) {
  const aboutHtml = await readFile(aboutPath, "utf8");
  const aboutVisible = visibleText(aboutHtml);
  if (/TODO|Portrait placeholder|Extended biography|An approved portrait/i.test(aboutVisible)) {
    fail("About page still shows a placeholder");
  }
  if (!aboutVisible.includes("The following articulations belong to the philosophical work of " + PERSON_NAME)) {
    fail("About missing consolidated authorial attribution");
  }
  for (const concept of Object.keys(ATTRIBUTION_STATEMENTS)) {
    if (!aboutHtml.includes('id="' + concept + '"')) fail("About missing contribution anchor: " + concept);
  }
  if (!aboutVisible.includes("provenance registry")) fail("About missing provenance registry reference");
  if (!aboutVisible.includes("Phainesis is appearing.")) fail("About missing governing Phainesis formulation");
  if (aboutVisible.split(ESSAY_TITLE).length - 1 !== 1) fail("About must show the full Third Articulation title once");
  const notes = aboutVisible.split(PEN_NAME_NOTE).length - 1;
  if (notes !== 1) fail(`About page should show the pen-name note once, found ${notes}`);
}
if (contactPath && /TODO|placeholder/i.test(visibleText(await readFile(contactPath, "utf8")))) {
  fail("Contact page still shows a placeholder");
}

// Presentation grouping must preserve every role, title, date, URL and detail.
for (const articulation of registry.articulations) {
  const grouped = groupAttestations(articulation.attestations);
  for (const [key, role] of [
    ["earliestDocumented", "Earliest documented occurrence"],
    ["earliestSubstantive", "Earliest substantive formulation"],
    ["earliestVerifiable", "Earliest verifiable publication"],
  ]) {
    const source = articulation.attestations?.[key];
    if (!source?.title) continue;
    const matches = grouped.filter((item) => item.date === source.date &&
      item.url === source.url && item.title === source.title && item.roles.includes(role));
    if (matches.length !== 1 || (source.detail && !matches[0].details.some(
      (detail) => detail.text === source.detail && detail.roles.includes(role)))) {
      fail("Attestation presentation parity mismatch: " + articulation.id + " / " + key);
    }
  }
}
// Source and rendered parity checks protect the consolidated inventory.
const entries = corpusEntries();
const essays = registry.publications.filter((item) => item.venue === "Substack");
for (const essay of essays) {
  const matches = entries.filter((entry) => entry.id === essay.id);
  const entry = matches[0];
  if (matches.length !== 1 || entry.title !== essay.title ||
      entry.subtitle !== (essay.subtitle || "") ||
      entry.sortDate !== essay.originalPublicationDate || entry.url !== essay.url) {
    fail("Corpus record parity mismatch: " + essay.id);
  }
  if (essay.revisionDate) fail("Corpus needs revision date support for: " + essay.id);
}

function decodeHtml(value) {
  const named = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };
  return value.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (_, key) => {
    if (key.startsWith("#x")) return String.fromCodePoint(parseInt(key.slice(2), 16));
    if (key.startsWith("#")) return String.fromCodePoint(Number(key.slice(1)));
    return named[key] ?? _;
  });
}
function corpusRows(html) {
  return [...html.matchAll(/<details\b([^>]*\bdata-corpus-row\b[^>]*)>([\s\S]*?)<\/details>/gi)].map(([, attrs, body]) => ({
    id: decodeHtml(attrs.match(/\bdata-id="([^"]*)"/)?.[1] || ""),
    date: decodeHtml(attrs.match(/\bdata-date="([^"]*)"/)?.[1] || ""),
    title: decodeHtml(body.match(/<span\b[^>]*class="index-title"[^>]*>([\s\S]*?)<\/span>/)?.[1] || ""),
    subtitle: decodeHtml(body.match(/<div\b[^>]*class="corpus-panel"[^>]*>\s*<p>([\s\S]*?)<\/p>/)?.[1] || ""),
    url: decodeHtml(body.match(/<a\b[^>]*href="([^"]*)"[^>]*>Read/)?.[1] || ""),
  }));
}
const homepageRows = corpusRows(home);
if (homepageRows.length !== 0) fail("Corpus rows belong on the Research page, not the homepage");
const writing = await readFile(join(dist, "writing", "index.html"), "utf8");
const writingRows = corpusRows(writing);
const writingVisible = decodeHtml(visibleText(writing).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ");
for (const articulation of registry.articulations) {
  if (!articulation.attribution) continue;
  // Preserve each paragraph of the source record in the disclosure.
  for (const part of articulation.attribution.split(/\n\n+/)) {
    if (!writingVisible.includes(part.trim().replace(/\s+/g, " "))) fail("Writing missing preserved attribution: " + articulation.id);
  }
}
if ((writing.match(/class="quiet articulation-attribution"/g) || []).length !== registry.articulations.filter(a => a.attribution).length) {
  fail("Writing must retain one attribution disclosure per attributed articulation");
}
if (writingRows.length !== entries.length) fail("Rendered Corpus record count mismatch");
for (const entry of entries) {
  const matches = writingRows.filter((row) => row.id === entry.id);
  const row = matches[0];
  if (matches.length !== 1 || row.title !== entry.title || row.subtitle !== entry.subtitle ||
      row.date !== entry.date || row.url !== entry.url) fail("Rendered Corpus mismatch: " + entry.id);
}
if (writing.includes('aria-labelledby="essays-heading"') || writing.includes('aria-labelledby="channels-heading"')) {
  fail("Writing still includes a duplicate Essays or Channels section");
}
if (books.some((book, i) => i && books[i - 1].datePublished > book.datePublished)) fail("Books are not in chronological order");
console.log("Corpus parity: " + essays.length + " former essay records; " + entries.length + " index records.");

const robots = await readFile(join(dist, "robots.txt"), "utf8");
if (!robots.includes(`Sitemap: ${absoluteUrl("/sitemap.xml")}`)) fail("robots.txt sitemap URL is wrong");
if (!/Allow:\s*\//.test(robots)) fail("robots.txt does not allow crawling");

const sitemap = await readFile(join(dist, "sitemap.xml"), "utf8");
for (const page of Object.values(pages)) {
  const loc = absoluteUrl(page.path);
  if (!sitemap.includes(`<loc>${loc}</loc>`)) fail(`Sitemap missing ${loc}`);
}

function parseValidator(text) {
  const start = text.indexOf("{");
  if (start === -1) throw new Error(text.slice(0, 240));
  return JSON.parse(text.slice(start));
}

async function validateWithSchemaOrg(file) {
  const html = await readFile(file, "utf8");
  const body = new URLSearchParams({ html });
  let response;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    response = await fetch("https://validator.schema.org/validate?output=json", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    if (response.status !== 429) break;
    await new Promise((resolve) => setTimeout(resolve, 1500 * (attempt + 1)));
  }
  if (!response.ok) throw new Error(`${response.status} ${await response.text()}`);
  return parseValidator(await response.text());
}

const schemaTargets = indexed.filter((file) => !isUnindexedHtml(file));
const schemaReports = [];
for (const file of schemaTargets) {
  const rel = file.slice(dist.length);
  try {
    const report = await validateWithSchemaOrg(file);
    schemaReports.push({ rel, report });
    const count = report.totalNumErrors ?? 0;
    if (count > 0) {
      fail(`${rel} schema.org validator reported ${count} error(s): ${JSON.stringify(report.errors ?? report, null, 2).slice(0, 2000)}`);
    }
  } catch (error) {
    fail(`${rel} schema.org validator request failed: ${error.message}`);
  }
}

if (errors.length) {
  console.error(`\n${errors.length} check(s) failed:\n`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Local checks passed for ${htmlFiles.length} HTML files.`);
for (const { rel, report } of schemaReports) {
  console.log(
    `${rel}: schema errors ${report.totalNumErrors ?? 0}, warnings ${report.totalNumWarnings ?? 0}, objects ${report.numObjects ?? "?"}`,
  );
  if ((report.totalNumWarnings ?? 0) > 0) {
    console.log(JSON.stringify(report.warnings ?? report.errors ?? report, null, 2).slice(0, 2500));
  }
}
