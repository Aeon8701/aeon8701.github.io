import registry from "./registry.json" with { type: "json" };

/**
 * Presentation-only categories. The registry has no category field.
 * Edit CATEGORY_MAP to change an entry. An id that is not listed falls
 * back to the keyword rules below.
 */
export const CATEGORY_MAP = {
  "substack-202841844": ["Ontology"],
  "substack-202847375": ["Ontology"],
  "substack-202851308": ["Language", "Ontology"],
  "substack-202853006": ["Language", "Ontology"],
  "substack-202854247": ["Ontology"],
  "substack-202891044": ["Ontology"],
  "substack-202899625": ["Methodology", "Ontology"],
  "substack-203056926": ["Language", "Ontology"],
  "substack-203233658": ["Consciousness", "Ontology"],
  "substack-204051812": ["Ontology"],
  "substack-204055105": ["Ontology"],
  "substack-204285439": ["Ontology"],
  "substack-204513689": ["Ethics"],
  "substack-204733236": ["Methodology", "Ontology"],
  "substack-204739984": ["Ontology"],
  "substack-204793420": ["Physics", "Methodology"],
  "substack-204800567": ["Ontology"],
  "substack-205060449": ["Ontology"],
  "substack-205249765": ["Language", "Ontology"],
  "substack-205650403": ["Methodology"],
  "substack-205710425": ["Uncategorized"],
  "substack-206213293": ["Ontology"],
  "substack-206396063": ["Physics", "Ontology"],
  "substack-206676943": ["Language", "Ontology"],
  "substack-206789784": ["Ontology"],
  "substack-207026379": ["Ontology"],
  "substack-207213031": ["Uncategorized"],
  "substack-207224073": ["Uncategorized"],
  "substack-207474023": ["Ontology"],
  "substack-207628571": ["Ontology"],
  "substack-208012648": ["Methodology", "Ontology"],
  "substack-207739688": ["Uncategorized"],
  "substack-208607742": ["Physics", "Ontology"],
  "substack-208654896": ["Uncategorized"],
  "substack-208772759": ["Methodology", "Ontology"],
  "substack-209193705": ["Ethics"],
  "substack-209335860": ["Ontology"],
  "substack-209480979": ["Ethics"],
  "substack-209626480": ["Physics", "Ontology"],
  "substack-209702291": ["Physics", "Ontology"],
  "substack-210013398": ["Physics"],
  "substack-210436619": ["Ethics", "Methodology", "Ontology"],
  "substack-210591287": ["Uncategorized"],
  "substack-210763259": ["Uncategorized"],
  "substack-210828520": ["Language", "Ontology"],
  "substack-211362381": ["Ontology"],
  "substack-211518129": ["Ontology"],
  "substack-211784352": ["Ontology"],
  "substack-211674529": ["Consciousness", "Ontology"],
  "substack-212144243": ["Uncategorized"],
  "substack-212272450": ["Language", "Ontology"],
  "substack-213177296": ["Ontology"],
  "substack-213239914": ["Ontology"],
  "substack-213289973": ["Ontology"],
  "substack-213460256": ["Ontology"],
  "substack-214224934": ["Ontology"],
  "substack-214337237": ["Ontology"],
  "substack-221191985": ["Ontology"],
  "substack-224106995": ["Ontology"],
  "substack-225872312": ["Methodology"],
  "substack-226312938": ["Uncategorized"],
  "philarchive-CRUPIZ": ["Ontology"],
};

const RULES = [
  ["Language", [/language/i, /vocabulary/i, /grammar/i, /middle voice/i, /tractatus/i, /φαινολογ/i, /ΦΑΙΝΟΛΟΓ/i, /term phainesis/i]],
  ["Physics", [/quantum/i, /(?<!meta)physics/i, /thermodynamic/i, /relativity/i, /post-quantum/i]],
  ["Consciousness", [/consciousness/i, /hard problem/i, /sympheresis/i]],
  ["Ethics", [/\bevil\b/i, /\blove\b/i, /\bfaith\b/i, /\bwrong\b/i, /\bmoral/i, /\bethic/i]],
  ["Methodology", [/methodolog/i, /research program/i, /externalization/i, /diagnostic/i, /adequacy test/i, /\bmethod\b/i, /white paper/i, /gestalt shift/i]],
  ["Ontology", [/ontolog/i, /phainesis/i, /phainolog/i, /appear/i, /ground/i, /\bbeing\b/i, /perpetualism/i, /wound/i, /recursion/i, /coheris/i, /solum/i, /axiom/i, /\bvoid\b/i, /boundary/i, /differentiation/i, /metaphysic/i]],
];

export const CORPUS_FILTERS = ["Ontology", "Physics", "Consciousness", "Ethics", "Methodology", "Language"];

function keywordCategories(title, subtitle = "") {
  const haystack = `${title} ${subtitle}`;
  const matched = RULES.filter(([, patterns]) => patterns.some((pattern) => pattern.test(haystack))).map(([name]) => name);
  return matched.length ? matched : ["Uncategorized"];
}

export function categoriesFor(item) {
  return CATEGORY_MAP[item.id] || keywordCategories(item.title, item.subtitle || "");
}

export function descriptorFor(categories) {
  return CORPUS_FILTERS.find((name) => categories.includes(name)) || "Uncategorized";
}

export function corpusEntries() {
  return registry.publications.map((item, index) => {
    const categories = categoriesFor(item);
    return {
      number: String(index + 1).padStart(2, "0"),
      id: item.id,
      title: item.title,
      subtitle: item.subtitle || "",
      date: item.originalPublicationDate || "",
      venue: item.venue || "",
      url: item.url,
      categories,
      descriptor: descriptorFor(categories),
    };
  });
}

export function publicationByTitle(title) {
  return registry.publications.find((item) => item.title === title) || null;
}

export const REFERENCE_LINE = "The Activity of Reference at the Limit of Differentiation";
