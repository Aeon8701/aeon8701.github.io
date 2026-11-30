import registry from "./registry.json" with { type: "json" };

/**
 * Presentation-only categories. The registry has no category field.
 * A publication is tagged when its title or subtitle matches a keyword.
 * An entry may receive more than one tag. No match stays Uncategorized.
 */
const RULES = [
  ["Language", [/language/i, /vocabulary/i, /grammar/i, /middle voice/i, /tractatus/i, /φαινολογ/i, /ΦΑΙΝΟΛΟΓ/i, /term phainesis/i]],
  ["Physics", [/quantum/i, /(?<!meta)physics/i, /thermodynamic/i, /relativity/i, /post-quantum/i]],
  ["Consciousness", [/consciousness/i, /hard problem/i, /sympheresis/i]],
  ["Ethics", [/\bevil\b/i, /\blove\b/i, /\bfaith\b/i, /\bwrong\b/i, /\bmoral/i, /\bethic/i]],
  ["Methodology", [/methodolog/i, /research program/i, /externalization/i, /diagnostic/i, /adequacy test/i, /\bmethod\b/i, /white paper/i, /gestalt shift/i]],
  ["Ontology", [/ontolog/i, /phainesis/i, /phainolog/i, /appear/i, /ground/i, /\bbeing\b/i, /perpetualism/i, /wound/i, /recursion/i, /coheris/i, /solum/i, /axiom/i, /\bvoid\b/i, /boundary/i, /differentiation/i, /metaphysic/i]],
];

export const CORPUS_FILTERS = ["Ontology", "Physics", "Consciousness", "Ethics", "Methodology", "Language"];

export function categoriesFor(title, subtitle = "") {
  const haystack = `${title} ${subtitle}`;
  const matched = RULES.filter(([, patterns]) => patterns.some((pattern) => pattern.test(haystack))).map(([name]) => name);
  return matched.length ? matched : ["Uncategorized"];
}

export function corpusEntries() {
  return registry.publications.map((item, index) => ({
    number: String(index + 1).padStart(2, "0"),
    id: item.id,
    title: item.title,
    subtitle: item.subtitle || "",
    date: item.originalPublicationDate || "",
    venue: item.venue || "",
    url: item.url,
    categories: categoriesFor(item.title, item.subtitle || ""),
  }));
}

export function publicationByTitle(title) {
  return registry.publications.find((item) => item.title === title) || null;
}
