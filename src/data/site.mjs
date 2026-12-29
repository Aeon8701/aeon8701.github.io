import { BASE_PATH, SITE_ORIGIN } from "../../site.config.mjs";
import registry from "./registry.json" with { type: "json" };
import atlasPrints from "./atlas.json" with { type: "json" };

export { registry };

/**
 * Facts for the official site of Æon Timæus Crux.
 * Do not add credentials, quotations, reviews, or biographical claims
 * that are not in this file. No public placeholder is shown where a
 * longer biography or a direct contact address has not been supplied.
 */

export { BASE_PATH, SITE_ORIGIN };

export const SITE_NAME = "The Open-Ground Society";
export const PERSON_NAME = "Æon Timæus Crux";
export const ALTERNATE_NAMES = ["Aeon Timaeus Crux", "Richard Roberson"];
export const JOB_TITLE = "Philosopher";
export const ONE_LINER = "Independent philosopher and author.";
export const PUBLISHER = SITE_NAME;

export function sitePath(path = "/") {
  const prefix = BASE_PATH === "/" ? "" : BASE_PATH.replace(/\/$/, "");
  const hashAt = String(path).indexOf("#");
  const hash = hashAt === -1 ? "" : String(path).slice(hashAt);
  let pathname = hashAt === -1 ? String(path) : String(path).slice(0, hashAt);
  if (pathname === "" || pathname === "/") return `${prefix || "/"}${hash}`;
  if (!pathname.startsWith("/")) pathname = `/${pathname}`;
  const isFile = /\/[^/]+\.[a-z0-9]+$/i.test(pathname);
  if (!isFile && !pathname.endsWith("/")) pathname = `${pathname}/`;
  return `${prefix}${pathname}${hash}`;
}

export function absoluteUrl(path = "/") {
  const hashAt = String(path).indexOf("#");
  const hash = hashAt === -1 ? "" : String(path).slice(hashAt);
  const pathname = hashAt === -1 ? String(path) : String(path).slice(0, hashAt);
  const prefixed = sitePath(pathname === "" ? "/" : pathname);
  if (pathname === "" || pathname === "/") {
    const root = prefixed === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${prefixed}/`;
    return `${root}${hash}`;
  }
  return `${SITE_ORIGIN}${prefixed}${hash}`;
}

const ROOT_URL = absoluteUrl("/");
export const AUTHOR_PATH = "/about/aeon-timaeus-crux/";
export const PHAINESIS_PATH = "/philosophy/phainesis/";
export const TRVCE_URL = "https://trvce.vercel.app";
export const TRVCE_PATH = "/technology/trvce/";
export const TRVCE_DESCRIPTION = "TRVCE is a computational research instrument developed by The Open-Ground Society for the systematic interrogation of philosophical frameworks, theoretical constructions and explanatory claims.";

export function bookPath(book) {
  return `/books/${book.id}/`;
}

export const IDS = {
  person: `${ROOT_URL}#person`,
  organization: `${ROOT_URL}#organization`,
  website: `${ROOT_URL}#website`,
  lexicon: `${ROOT_URL}#perpetualism-lexicon`,
  bibliography: `${absoluteUrl("/books")}#bibliography`,
};

export function bookId(book) {
  return `${absoluteUrl(bookPath(book))}#book`;
}

export function conceptId(concept) {
  return `${ROOT_URL}#${concept.id}`;
}
export const ESSAY_TITLE = "Open Ontology | Phainesis and the Architecture of Zero Ground";
export const ESSAY_YEAR = "2026";
export const PEN_NAME_NOTE = "Æon Timæus Crux is the pen name of Richard Roberson.";

// Approved public-facing attributions; keep the provenance registry unchanged.
export const ATTRIBUTION_STATEMENTS = Object.freeze({
  "perpetualism": "Perpetualism originated by Æon Timæus Crux",
  "phainesis": "Phainesis philosophically introduced and developed by Æon Timæus Crux within Perpetualism",
  "open-ontology": "Open Ontology developed by Æon Timæus Crux",
  "phainology": "Phainology is the research program established by Æon Timæus Crux",
  "externalization-analysis": "Externalization Analysis is the methodology developed by Æon Timæus Crux"
});
export const BIO_LEAD = `${ONE_LINER} Founder of ${SITE_NAME}.`;
export const BIO_TEXT = `${BIO_LEAD} ${Object.values(ATTRIBUTION_STATEMENTS).join(". ")}. Phainesis is appearing.`;
export const PERSON_DESCRIPTION = BIO_TEXT;
export const GOVERNING_ARTICULATION = registry.publications.find(
  (item) => item.title === ESSAY_TITLE && item.subtitle === "Third Articulation",
);

export const HOME_SENTENCE =
  "Founded by the independent philosopher and author Æon Timæus Crux, The Open-Ground Society draws its originating philosophical orientation from Perpetualism and pursues research through Phainology.";

export const nav = [
  { href: sitePath("/statement"), label: "Society" },
  { href: sitePath("/writing"), label: "Research" },
  { href: sitePath("/books"), label: "Books" },
  { href: sitePath("/atlas"), label: "Atlas" },
  { href: sitePath(TRVCE_PATH), label: "Technology" },
  { href: sitePath("/support"), label: "Patronage" },
  { href: sitePath("/eternv"), label: "ETERNV" },
];

function titled(page) {
  return `${page} — ${SITE_NAME}`;
}

export const pages = {
  home: {
    path: "/",
    title: SITE_NAME,
    description: HOME_SENTENCE,
    kind: "home",
  },
  statement: {
    path: "/statement",
    title: titled("The Founding Statement"),
    description: "The Society's institutional purpose: philosophy as orientation, intellectual independence, and the cultivation of Black and Indigenous intellectual life.",
    kind: "statement",
  },
  prospectus: {
    path: "/prospectus",
    title: titled("Institutional Prospectus"),
    description: "The Open-Ground Society’s public institutional prospectus: philosophy, research, technology, publishing, civilizational knowledge and stewardship.",
    kind: "prospectus",
  },
  trvce: {
    path: TRVCE_PATH,
    title: titled("TRVCE | Philosophical Diagnostic Instrument"),
    description: TRVCE_DESCRIPTION,
    kind: "technology",
  },
  support: {
    path: "/support",
    title: titled("Support Intellectual Sovereignty"),
    description: "Voluntary support for independent philosophical inquiry, Black and Indigenous intellectual sovereignty and the development of The Open-Ground Society.",
    kind: "support",
  },
  stewardship: {
    path: "/stewardship",
    title: titled("Stewardship & Accountability"),
    description: "Current contribution arrangements and the developing institutional record of stewardship, governance and accountability.",
    kind: "stewardship",
  },
  books: {
    path: "/books",
    title: titled("Books"),
    description: "Books by Æon Timæus Crux.",
    kind: "books",
  },
  atlas: {
    path: "/atlas",
    title: titled("Visual Atlas"),
    description: "Original philosophical artwork, historical sources and commentary from the Visual Atlas.",
    kind: "atlas",
  },
  repositioning: {
    path: "/atlas/repositioning-philosophy",
    title: titled("The Repositioning of Philosophy"),
    description: "A contemporary Blackprint of Phainology's proposed repositioning of philosophy within appearing, with commentary and governing sources.",
    kind: "atlas",
  },
  writing: {
    path: "/writing",
    title: titled("Writing & Media"),
    description:
      "Publication index and intellectual provenance registry for Æon Timæus Crux.",
    kind: "writing",
  },
  author: {
    path: AUTHOR_PATH,
    title: `${PERSON_NAME} — ${SITE_NAME}`,
    description: PERSON_DESCRIPTION,
    kind: "profile",
  },
  phainesis: {
    path: PHAINESIS_PATH,
    title: titled("Phainesis"),
    description:
      `Phainesis is appearing. ${ATTRIBUTION_STATEMENTS.phainesis}.`,
    kind: "phainesis",
  },
  contact: {
    path: "/contact",
    title: titled("Contact"),
    description: "Public channels for Æon Timæus Crux: ORCID, PhilPeople, YouTube, Substack, and Amazon.",
    kind: "contact",
  },
};

/**
 * Visible channels. sameAs is only the three identity profiles.
 * YouTube and Substack stay on the page, and are separate WebSite nodes where those links are explained.
 */
export const profiles = [
  {
    id: "orcid",
    kicker: "ORCID",
    label: "ORCID record (0009-0003-1738-0265)",
    href: "https://orcid.org/0009-0003-1738-0265",
    tone: "teal",
    sameAs: true,
  },
  {
    id: "philpeople",
    kicker: "PhilPeople",
    label: "Æon Timæus Crux",
    href: "https://philpeople.org/profiles/aeon-timaeus-crux",
    tone: "gold",
    sameAs: true,
  },
  {
    id: "youtube",
    kicker: "YouTube",
    label: "Phainology | The Black Aperture",
    href: "https://www.youtube.com/@Phainology",
    tone: "rose",
    sameAs: false,
  },
  {
    id: "substack",
    kicker: "Substack",
    label: "Aeon Timaeus Crux | Phainology | Substack",
    href: "https://aeonthinks.substack.com",
    tone: "lavender",
    sameAs: false,
  },
  {
    id: "amazon",
    kicker: "Amazon",
    label: "Amazon author page",
    href: "https://www.amazon.com/stores/author/B0DJ3P61FS",
    tone: "mauve",
    sameAs: true,
  },
];

export const sameAsLinks = profiles.filter((profile) => profile.sameAs).map((profile) => profile.href);

/**
 * Roles are the approved captions. Creator-of is stated for Perpetualism and Phainology alone.
 * Tones are the same wherever a concept or book is drawn.
 */
/** Five principal articulations. role is the full attribution. functionLabel is the orb caption. */
export const concepts = [
  {
    id: "perpetualism",
    name: "Perpetualism",
    role: "Originated by Æon Timæus Crux",
    functionLabel: "Philosophical framework",
    contributionLabel: "Originated",
    tone: "rose",
    href: `${AUTHOR_PATH}#perpetualism`,
    size: 11,
    mobileSize: 84,
    x: 12,
    y: 62,
    mx: 30,
    my: 12,
    delay: "0s",
    dur: "12s",
  },
  {
    id: "phainesis",
    name: "Phainesis",
    role: "Philosophically introduced and developed by Æon Timæus Crux within Perpetualism",
    functionLabel: "Phainesis is appearing",
    contributionLabel: "Philosophically introduced and developed within Perpetualism",
    tone: "mauve",
    href: PHAINESIS_PATH,
    size: 12.2,
    mobileSize: 90,
    x: 31,
    y: 38,
    mx: 72,
    my: 30,
    delay: "-3s",
    dur: "13s",
  },
  {
    id: "open-ontology",
    name: "Open Ontology",
    role: "Developed by Æon Timæus Crux",
    functionLabel: "Ontological articulation",
    contributionLabel: "Developed",
    tone: "gold",
    href: `${AUTHOR_PATH}#open-ontology`,
    size: 12.6,
    mobileSize: 96,
    x: 50,
    y: 22,
    mx: 28,
    my: 50,
    delay: "-5s",
    dur: "11s",
  },
  {
    id: "phainology",
    name: "Phainology",
    role: "Research program established by Æon Timæus Crux",
    functionLabel: "Discipline proper to Open Ontology",
    contributionLabel: "Research program established",
    tone: "lavender",
    href: "/writing/#phainology",
    size: 12.2,
    mobileSize: 90,
    x: 69,
    y: 38,
    mx: 72,
    my: 70,
    delay: "-1.5s",
    dur: "12.5s",
  },
  {
    id: "externalization-analysis",
    name: "Externalization Analysis",
    role: "Methodology developed by Æon Timæus Crux",
    functionLabel: "Diagnostic methodology",
    contributionLabel: "Methodology developed",
    tone: "teal",
    href: "/writing/#externalization-analysis",
    size: 11,
    mobileSize: 84,
    x: 88,
    y: 62,
    mx: 36,
    my: 88,
    delay: "-7s",
    dur: "10.5s",
  },
];

export const conceptEdges = [
  ["perpetualism", "phainesis", false],
  ["phainesis", "open-ontology", false],
  ["open-ontology", "phainology", false],
  ["phainology", "externalization-analysis", false],
  ["perpetualism", "open-ontology", true],
  ["phainesis", "phainology", true],
  ["open-ontology", "externalization-analysis", true],
];

/** Published volumes in ascending publication chronology; orb coordinates are retained. */
export const books = [
  {
    id: "the-gestalt-shift",
    cover: "/the-gestalt-shift-cover.png",
    coverSize: 2400,
    title: "The Gestalt Shift: From Externalization to Relation",
    isbn: "9798276864570",
    publisherConfirmed: true,
    datePublished: "2025-12-01",
    amazon: "https://a.co/d/0aZYjLt1",
    tone: "rose",
    size: 11,
    mobileSize: 78,
    x: 14,
    y: 66,
    mx: 30,
    my: 12,
    delay: "0s",
    dur: "12s",
  },
  {
    id: "the-relational-constant",
    title: "The Relational Constant: An Aeonian Traversal of the Platonic Bridge",
    spotify: "https://open.spotify.com/show/1UmkcG9owmy5i8vddhtpxQ",
    cover: "/the-relational-constant-cover.png",
    // Historical print edition: retain for provenance and chronology only.
    printEditionTitle: "The Relational Constant: Redefining Universality",
    isbn: "9798278470496",
    publisherConfirmed: true,
    datePublished: "2025-12-12",
    amazon: "https://www.amazon.com/dp/B0G6RW5999",
    tone: "lavender",
    size: 12.2,
    mobileSize: 84,
    x: 32,
    y: 40,
    mx: 72,
    my: 30,
    delay: "-3s",
    dur: "13s",
  },
  {
    id: "the-triune-recursion",
    cover: "/the-triune-recursion-cover.png",
    coverSize: 2400,
    title: "The Triune Recursion: The Irreducible Continuity",
    isbn: "9798241328939",
    publisherConfirmed: true,
    datePublished: "2025-12-26",
    amazon: "https://www.amazon.com/dp/B0GCNQYM8N",
    tone: "gold",
    size: 13.6,
    mobileSize: 92,
    x: 50,
    y: 24,
    mx: 28,
    my: 50,
    delay: "-5s",
    dur: "11s",
  },
  {
    id: "of-isness-and-suchness",
    cover: "/of-isness-and-suchness-cover.png",
    coverSize: 2400,
    title: "Of Isness & Suchness: A Performed Aporia",
    isbn: "9798242215559",
    publisherConfirmed: true,
    datePublished: "2026-01-02",
    amazon: "https://www.amazon.com/dp/B0GDQ81QSP",
    tone: "peach",
    size: 12.2,
    mobileSize: 84,
    x: 68,
    y: 40,
    mx: 70,
    my: 70,
    delay: "-1.5s",
    dur: "12.5s",
  },
  {
    id: "the-aristotelian-periphery",
    cover: "/the-aristotelian-periphery-cover.png",
    coverSize: 2400,
    title: "The Aristotelian Periphery: The Divine & the Determined",
    spotify: "https://open.spotify.com/show/54zUDxa209DiFBLZa79NhE",
    audiobook: true,
    // Retain print edition metadata for historical provenance only.
    printEditionTitle: "The Aristotelian Periphery: The Divine & the Determined",
    isbn: "9798340198396",
    publisherConfirmed: true,
    datePublished: "2024-10-01",
    amazon: "https://www.amazon.com/dp/B0DHXBPKDX",
    tone: "olive",
    size: 11,
    mobileSize: 78,
    x: 86,
    y: 66,
    mx: 34,
    my: 88,
    delay: "-7s",
    dur: "10.5s",
  },
  {
    id: "de-philosophia-reconstituenda",
    title: "De Philosophia Reconstituenda: A Treatise on the Constitution of Philosophy",
    seriesTitle: "The First | The Question & The Responsibility",
    description: "What changes when philosophy is constituted not through the wisdom it seeks, but through the Finitude and Uncertainty of those who undertake it? Æon Timæus Crux interrogates philosophy's inherited definition and derives the First Responsibility: no philosophical articulation may claim exemption from the conditions through which its authority becomes possible, nor claim authority beyond its warrant. The treatise proposes an alternative constitution of philosophy and subjects Perpetualism itself to the responsibility it establishes.",
    cover: "/de-philosophia-reconstituenda-cover.webp",
    coverSize: 776,
    coverHeight: 1100,
    format: "Paperback",
    amazon: "https://a.co/d/00q2Lw5r",
    tone: "lavender",
  },
].sort((a, b) => (a.datePublished ?? "9999").localeCompare(b.datePublished ?? "9999"));

// Resolve current work labels without rewriting historical edition attestations.
export function historicalPrintSource(source) {
  return books.find((book) =>
    book.printEditionTitle && source.title === book.printEditionTitle &&
    source.url === bookPath(book)
  );
}

export function currentBookSourceTitle(source) {
  return historicalPrintSource(source)?.title ?? source.title;
}

export const bookEdges = [
  ["the-gestalt-shift", "the-relational-constant", false],
  ["the-relational-constant", "the-triune-recursion", false],
  ["the-triune-recursion", "of-isness-and-suchness", false],
  ["of-isness-and-suchness", "the-aristotelian-periphery", false],
  ["the-gestalt-shift", "the-triune-recursion", true],
  ["the-relational-constant", "of-isness-and-suchness", true],
  ["the-triune-recursion", "the-aristotelian-periphery", true],
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatPublished(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) throw new Error(`Bad publication date: ${iso}`);
  const [, year, month, day] = match;
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
}

export function splitTitle(title) {
  const index = title.indexOf(": ");
  if (index === -1) return { heading: title, subtitle: null };
  return { heading: title.slice(0, index), subtitle: title.slice(index + 2) };
}

export function bookOrbs() {
  return books.filter((book) => Number.isFinite(book.x)).map((book) => {
    const { heading } = splitTitle(book.title);
    return {
      id: book.id,
      href: sitePath(bookPath(book)),
      label: heading,
      ariaLabel: book.title,
      tone: book.tone,
      size: book.size,
      mobileSize: book.mobileSize,
      x: book.x,
      y: book.y,
      mx: book.mx,
      my: book.my,
      delay: book.delay,
      dur: book.dur,
    };
  });
}

export function conceptOrbs() {
  return concepts.map((concept) => ({
    id: concept.id,
    href: sitePath(concept.href),
    label: concept.name,
    caption: concept.functionLabel,
    ariaLabel: `${concept.name}. ${concept.functionLabel}`,
    tone: concept.tone,
    size: concept.size,
    mobileSize: concept.mobileSize,
    x: concept.x,
    y: concept.y,
    mx: concept.mx,
    my: concept.my,
    delay: concept.delay,
    dur: concept.dur,
  }));
}

function bookNode(book) {
  return {
    "@type": "Book",
    "@id": bookId(book),
    name: book.title,
    url: absoluteUrl(bookPath(book)),
    author: { "@id": IDS.person },
    ...(book.spotify || book.audiobook
      ? { bookFormat: "https://schema.org/AudiobookFormat", ...(book.spotify ? { sameAs: book.spotify } : {}) }
      : {
          ...(book.isbn ? { isbn: book.isbn } : {}),
          ...(book.datePublished ? { datePublished: book.datePublished } : {}),
          ...(book.format === "Paperback" ? { bookFormat: "https://schema.org/Paperback" } : {}),
          ...(book.publisherConfirmed ? { publisher: { "@id": IDS.organization } } : {}),
          sameAs: book.amazon,
        }),
  };
}

export const PHAINESIS_DESCRIPTION =
  "Phainesis is appearing. It names neither a substance nor a process responsible for appearance, and neither presupposes nor produces an already constituted subject or object. It is co-extensive with zero ground without being identical to it. Its derivational priority establishes neither temporal precedence nor metaphysical sovereignty. The binding formulation is Phainesis is appearing. The inescapability of appearing within articulation does not establish that appearing exhausts reality.";

function conceptNode(concept) {
  const node = {
    "@type": "DefinedTerm",
    "@id": conceptId(concept),
    name: concept.name,
    inDefinedTermSet: { "@id": IDS.lexicon },
    url: absoluteUrl(concept.href),
  };
  if (concept.id === "phainesis") node.description = PHAINESIS_DESCRIPTION;
  return node;
}

function lexiconNode() {
  return {
    "@type": "DefinedTermSet",
    "@id": IDS.lexicon,
    name: "Perpetualism lexicon",
    creator: { "@id": IDS.person },
    hasDefinedTerm: concepts.map((concept) => ({ "@id": conceptId(concept) })),
  };
}

function mediaNodes() {
  return profiles
    .filter((profile) => !profile.sameAs)
    .map((profile) => ({
      "@type": "WebSite",
      "@id": profile.href,
      name: profile.label,
      url: profile.href,
    }));
}

export function buildGraph({ path, title, description, kind = "page", book = null, image = null }) {
  const pageUrl = absoluteUrl(path);
  const graph = [
    {
      "@type": "WebSite",
      "@id": IDS.website,
      name: SITE_NAME,
      url: ROOT_URL,
      inLanguage: "en",
      publisher: { "@id": IDS.organization },
    },
    {
      "@type": "Organization",
      "@id": IDS.organization,
      name: SITE_NAME,
      url: ROOT_URL,
      founder: { "@id": IDS.person },
    },
  ];
  // Define the Person only on the canonical author profile. Other graphs
  // keep the same stable @id in their founder/author/creator references.
  if (kind === "profile") {
    graph.push({
      "@type": "Person",
      "@id": IDS.person,
      name: PERSON_NAME,
      alternateName: ALTERNATE_NAMES,
      jobTitle: JOB_TITLE,
      description: BIO_TEXT,
      url: absoluteUrl(AUTHOR_PATH),
      sameAs: sameAsLinks,
    });
  }

  const includeConcepts = kind === "home" || kind === "profile";
  const includeAllBooks = kind === "home" || kind === "books" || kind === "profile";
  const includeMedia = kind === "writing" || kind === "contact" || kind === "profile";

  if (includeConcepts || kind === "phainesis") {
    graph.push(lexiconNode());
    graph.push(...concepts.map(conceptNode));
  }
  if (includeAllBooks) graph.push(...books.map(bookNode));
  if (kind === "book" && book) graph.push(bookNode(book));
  if (includeMedia) graph.push(...mediaNodes());

  if (kind === "profile") {
    graph.push({
      "@type": "ProfilePage",
      "@id": `${pageUrl}#page`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": IDS.website },
      mainEntity: { "@id": IDS.person },
    });
  } else if (kind === "book" && book) {
    graph.push({
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": IDS.website },
      mainEntity: { "@id": bookId(book) },
    });
  } else if (kind === "books" || kind === "home") {
    graph.push({
      "@type": "ItemList",
      "@id": IDS.bibliography,
      name: "Books by Æon Timæus Crux",
      numberOfItems: books.length,
      itemListElement: books.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        item: { "@id": bookId(item) },
      })),
    });
    graph.push({
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": IDS.website },
      mainEntity: kind === "home" ? { "@id": IDS.organization } : { "@id": IDS.bibliography },
    });
  } else if (kind === "technology") {
    graph.push({ "@type": "SoftwareApplication", "@id": `${pageUrl}#instrument`, name: "TRVCE", description: TRVCE_DESCRIPTION, applicationCategory: "EducationalApplication", operatingSystem: "Web browser", url: TRVCE_URL, publisher: { "@id": IDS.organization } });
    graph.push({ "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: title, description, inLanguage: "en", isPartOf: { "@id": IDS.website }, mainEntity: { "@id": `${pageUrl}#instrument` } });
  } else if (kind === "phainesis") {
    const term = concepts.find((concept) => concept.id === "phainesis");
    const termNode = graph.find((node) => node["@id"] === conceptId(term));
    const sources = registry.articulations.find((item) => item.id === "phainesis")?.sourceLinks ?? [];
    if (termNode) termNode.subjectOf = sources.map((source) => ({ "@id": source.url }));
    for (const source of sources) {
      const article = {
        "@type": "Article",
        "@id": source.url,
        headline: source.title,
        name: source.title,
        url: source.url,
        author: { "@id": IDS.person },
      };
      if (source.date) article.datePublished = source.date;
      graph.push(article);
    }
    graph.push({
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": IDS.website },
      mainEntity: { "@id": conceptId(term) },
      about: { "@id": IDS.person },
    });
  } else {
    graph.push({
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": IDS.website },
      about: { "@id": ["statement", "prospectus", "support", "stewardship"].includes(kind) ? IDS.organization : IDS.person },
    });
  }

  if (image) {
    const imageNode = {
      "@type": "ImageObject",
      "@id": `${pageUrl}#image`,
      name: image.name,
      description: image.description,
      contentUrl: absoluteUrl(image.contentUrl),
      thumbnailUrl: absoluteUrl(image.thumbnailUrl),
      width: image.width,
      height: image.height,
      encodingFormat: "image/png",
      creator: { "@id": IDS.person },
    };
    // Atlas date is when this site published the print. The original Note
    // timestamp, when independently documented, stays on dateCreated.
    if (image.addedToAtlas) imageNode.datePublished = image.addedToAtlas;
    if (image.dateCreated) imageNode.dateCreated = image.dateCreated;
    graph.push(imageNode);
    const pageNode = graph.find((node) => node["@type"] === "WebPage");
    if (pageNode && image.addedToAtlas) pageNode.datePublished = image.addedToAtlas;
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function indexablePaths() {
  return [
    ...Object.values(pages).map((page) => page.path),
    ...books.map((book) => bookPath(book)),
    ...atlasPrints.map((print) => `/atlas/${print.slug}/`),
  ];
}

export function jsonLd(graph) {
  return JSON.stringify(graph).replace(/</g, "\\u003c");
}
