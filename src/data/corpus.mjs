import registry from "./registry.json" with { type: "json" };

/**
 * PENDING AUTHOR APPROVAL.
 * Two presentation dimensions. The registry has neither field.
 * Edit CATEGORY_OVERRIDES to change one publication. Everything else
 * is a proposed keyword classification, listed for review in
 * corpus-categories-proposed.md.
 */
export const FEATURED_PUBLICATION_ID = "substack-221191985";

export const START_HERE_TITLES = [
  "The Problem of Our Own Understanding",
  "Open Ontology | Phainesis and the Architecture of Zero Ground",
  "Phainology as a Research Program",
];

export const HOMEPAGE_CORPUS_TITLES = [
  "The Problem of Our Own Understanding",
  "Open Ontology | Phainesis and the Architecture of Zero Ground",
  "Phainology as a Research Program",
  "Phainesis in Zero Ground",
  "Externalization",
  "The Triune Recursion III | The Recursive Condition of Determinate Encounter",
];

export const DOMAIN_FILTERS = [
  "Ontology",
  "Epistemology",
  "Physics",
  "Consciousness",
  "Ethics",
  "Language",
  "Social Philosophy",
  "Religion",
  "Political Economy",
];

export const TYPE_FILTERS = [
  "Foundational articulation",
  "Research paper",
  "Methodological paper",
  "Critical interrogation",
  "Applied investigation",
  "Addendum",
  "Essay",
  "Literary work",
  "Book",
];

const DOMAIN_RULES = [
  ["Epistemology", [/epistemolog/i, /certainty/i]],
  ["Physics", [/quantum/i, /(?<!meta)physics/i, /thermodynamic/i, /relativity/i, /post-quantum/i]],
  ["Consciousness", [/consciousness/i, /hard problem/i, /sympheresis/i]],
  ["Ethics", [/\bevil\b/i, /\blove\b/i, /\bfaith\b/i, /\bwrong\b/i, /\bmoral/i, /\bethic/i]],
  ["Language", [/language/i, /vocabulary/i, /grammar/i, /middle voice/i, /tractatus/i, /φαινολογ/i, /ΦΑΙΝΟΛΟΓ/i, /term phainesis/i]],
  ["Social Philosophy", [/race/i, /colorblind/i, /cofnas/i]],
  ["Religion", [/\bgod\b/i, /\bfaith\b/i]],
  ["Political Economy", [/market/i, /economic/i]],
  ["Ontology", [/ontolog/i, /phainesis/i, /phainolog/i, /appear/i, /ground/i, /\bbeing\b/i, /perpetualism/i, /wound/i, /recursion/i, /coheris/i, /solum/i, /axiom/i, /\bvoid\b/i, /boundary/i, /differentiation/i, /metaphysic/i]],
];

const FOUNDATIONAL_TITLES = new Set([
  "Phainesis in Zero Ground",
  "The Problem of Our Own Understanding",
  "Open Ontology | Phainesis and the Architecture of Zero Ground",
  "Phainesis Is Appearing",
  "Phainesis in Zero Ground Showing the Work | On the Dissolution of the Problem of Ontological Grounding",
]);

/** ChatGPT's candidate recodings, mapped onto the two lists above. */
export const CATEGORY_OVERRIDES = {
  "substack-206396063": { domains: ["Physics", "Ontology"] },
  "substack-203233658": { domains: ["Consciousness", "Ontology"] },
  "substack-208772759": { domains: ["Ontology"], type: "Methodological paper" },
  "substack-202851308": { domains: ["Language", "Ontology"] },
  "substack-202899625": { domains: ["Social Philosophy", "Ontology"], type: "Essay" },
  "substack-204285439": { domains: ["Ethics"] },
  "substack-208012648": { domains: ["Ontology"], type: "Methodological paper" },
  "substack-226312938": { domains: [], type: "Literary work" },
  "substack-212144243": { domains: [], type: "Literary work" },
};

export const CATEGORY_NOTES = {
  "substack-202899625": "The review also named Race. Race is not in the domain list, so the proposed domains are Social Philosophy and Ontology.",
  "substack-204285439": "The review also named Human Orientation. That phrase is not in the domain list, so the proposed domain is Ethics.",
  "substack-208012648": "The review named Phainology and Methodology. Phainology is not in the domain list. The proposal uses the domain Ontology and the type Methodological paper.",
  "substack-206396063": "Review recoding: Physics and Ontology.",
  "substack-203233658": "Review recoding: Consciousness and Ontology.",
  "substack-208772759": "Review recoding: Methodology and Ontology, split into type and domain.",
  "substack-202851308": "Review recoding: Language and Ontology.",
  "substack-226312938": "Review recoding: literary. No domain asserted.",
  "substack-212144243": "Review recoding: literary, subject to verification. No domain asserted.",
};

function proposedDomains(title, subtitle = "") {
  const haystack = `${title} ${subtitle}`;
  return DOMAIN_RULES.filter(([, patterns]) => patterns.some((pattern) => pattern.test(haystack))).map(([name]) => name);
}

function proposedType(item) {
  const haystack = `${item.title} ${item.subtitle || ""}`;
  if (/addendum/i.test(haystack)) return "Addendum";
  if (/dark aeon|mythopoetic/i.test(item.subtitle || "")) return "Literary work";
  if (item.title === "Little Life of Peef") return "Literary work";
  if (/methodolog|externalization|research program|adequacy test|gestalt shift|diagnostic/i.test(haystack)) return "Methodological paper";
  if (/critique|interrogat/i.test(haystack)) return "Critical interrogation";
  if (/phainology paper|constitutive|paper #/i.test(haystack)) return "Research paper";
  if (/market|economic/i.test(haystack)) return "Applied investigation";
  if (FOUNDATIONAL_TITLES.has(item.title)) return "Foundational articulation";
  return "Essay";
}

export function classificationFor(item) {
  const override = CATEGORY_OVERRIDES[item.id] || {};
  return {
    domains: override.domains || proposedDomains(item.title, item.subtitle || ""),
    type: override.type || proposedType(item),
  };
}

export function corpusEntries() {
  return registry.publications.map((item, index) => {
    const classification = classificationFor(item);
    return {
      number: String(index + 1).padStart(2, "0"),
      index,
      id: item.id,
      title: item.title,
      subtitle: item.subtitle || "",
      date: item.originalPublicationDate || "",
      venue: item.venue || "",
      url: item.url,
      domains: classification.domains,
      type: classification.type,
    };
  });
}

export function publicationById(id) {
  return registry.publications.find((item) => item.id === id) || null;
}

export function publicationByTitle(title) {
  return registry.publications.find((item) => item.title === title) || null;
}

export const REFERENCE_LINE = "The Activity of Reference at the Limit of Differentiation";

export function featuredMeta(item) {
  if (!item) return null;
  const designation = item.subtitle?.startsWith("Constitutive #2") ? "Constitutive #2" : "";
  const date = item.originalPublicationDate === "2026-10-21" ? "Oct 21, 2026" : "";
  if (!designation || !date) return "";
  return `${designation} · ${date}`;
}
