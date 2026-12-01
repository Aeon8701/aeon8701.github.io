import registry from "./registry.json" with { type: "json" };

/**
 * Presentation classification. The registry has no category fields.
 * Domains, publication type, and a third dimension (research field,
 * framework, and theme) follow the approved review recommendations.
 * Edit CATEGORY_OVERRIDES to change one publication.
 */
export const FEATURED_PUBLICATION_ID = "substack-221191985";

export const START_HERE_TITLES = [
  "The Problem of Our Own Understanding",
  "Open Ontology | Phainesis and the Architecture of Zero Ground",
  "Phainology as a Research Program",
];

export const HOMEPAGE_CORPUS_TITLES = [
  "Phainesis in Zero Ground",
  "The Triune Recursion III | The Recursive Condition of Determinate Encounter",
  "Externalization",
  "Perpetualism’s Phainetic | A Single Moment",
  "Perpetualism’s Sympheresis | A Perpetualist Theory of Consciousness",
  "The Metaphysics of Race as Externalized Difference",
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
];

export const AFFILIATION_FILTERS = [
  "Phainology",
  "Perpetualism",
  "Race",
  "Human Orientation",
  "Methodology",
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

/**
 * Overrides replace domains or type when set.
 * addDomains, addThemes, addFields, and addFrameworks are merged in.
 */
export const CATEGORY_OVERRIDES = {
  "substack-206396063": { domains: ["Physics", "Ontology"] },
  "substack-203233658": { domains: ["Consciousness", "Ontology"] },
  "substack-208772759": { domains: ["Ontology"], type: "Methodological paper" },
  "substack-202851308": { domains: ["Language", "Ontology"] },
  "substack-202899625": { domains: ["Social Philosophy", "Ontology"], type: "Essay" },
  "substack-204285439": { domains: ["Ethics"], addThemes: ["Human Orientation"] },
  "substack-202854247": { addDomains: ["Epistemology"] },
  "substack-207628571": { type: "Foundational articulation" },
  "substack-208012648": { domains: ["Ontology"], type: "Research paper" },
  "substack-221191985": { type: "Research paper" },
  "substack-209335860": { type: "Applied investigation" },
  "substack-226312938": { domains: [], type: "Literary work" },
  "substack-212144243": { domains: [], type: "Literary work" },
};

export const CATEGORY_NOTES = {
  "substack-202854247": "Epistemology added for The Primary Constraint.",
  "substack-207628571": "Foundational articulation, with Phainology as a research field.",
  "substack-208012648": "Research paper, with a Phainology affiliation and a Methodology theme.",
  "substack-221191985": "Research paper. The Constitutive #2 designation stays in the registry subtitle.",
  "substack-202899625": "Race is a theme under Social Philosophy.",
  "substack-204285439": "Human Orientation is a theme, distinct from the Ethics domain.",
  "substack-209335860": "Applied investigation, from its demonstration designation.",
  "substack-206396063": "Physics and Ontology.",
  "substack-203233658": "Consciousness and Ontology.",
  "substack-208772759": "Methodological paper, with Methodology also recorded as a theme.",
  "substack-202851308": "Language and Ontology.",
  "substack-226312938": "Literary work. No domain asserted.",
  "substack-212144243": "Literary work. No domain asserted.",
  "philarchive-CRUPIZ": "The stored date is an archival upload. It is not used as the original publication date.",
};

function proposedDomains(title, subtitle = "") {
  const haystack = `${title} ${subtitle}`;
  return DOMAIN_RULES.filter(([, patterns]) => patterns.some((pattern) => pattern.test(haystack))).map(([name]) => name);
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function proposedThemes(item) {
  const haystack = `${item.title} ${item.subtitle || ""}`;
  const themes = [];
  if (/race|colorblind|cofnas/i.test(haystack)) themes.push("Race");
  if (/methodolog|externalization|research program|adequacy test|gestalt shift|diagnostic/i.test(haystack)) themes.push("Methodology");
  return themes;
}

function proposedFields(item) {
  return /phainolog/i.test(`${item.title} ${item.subtitle || ""}`) ? ["Phainology"] : [];
}

function proposedFrameworks(item) {
  return /perpetualism/i.test(`${item.title} ${item.subtitle || ""}`) ? ["Perpetualism"] : [];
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
  const domains = unique([
    ...(override.domains || proposedDomains(item.title, item.subtitle || "")),
    ...(override.addDomains || []),
  ]);
  return {
    domains,
    type: override.type || proposedType(item),
    themes: unique([...(proposedThemes(item)), ...(override.addThemes || []), ...(override.themes || [])]),
    fields: unique([...(proposedFields(item)), ...(override.addFields || [])]),
    frameworks: unique([...(proposedFrameworks(item)), ...(override.addFrameworks || [])]),
  };
}

export function publicationDate(item) {
  const note = item.revisionDateNote || "";
  const archival = item.venue === "PhilArchive" && /not used as a publication date/i.test(note);
  if (archival) {
    return {
      sortDate: "",
      label: item.originalPublicationDate ? `Archival upload ${item.originalPublicationDate}` : "Archival upload",
      note: "Original publication date not recorded",
    };
  }
  if (item.originalPublicationDate) {
    return { sortDate: item.originalPublicationDate, label: item.originalPublicationDate, note: "" };
  }
  return { sortDate: "", label: "Original publication date not recorded", note: "" };
}

export function corpusEntries() {
  return registry.publications.map((item, index) => {
    const classification = classificationFor(item);
    const dated = publicationDate(item);
    const affiliations = [...classification.fields, ...classification.frameworks, ...classification.themes];
    return {
      number: String(index + 1).padStart(2, "0"),
      index,
      id: item.id,
      title: item.title,
      subtitle: item.subtitle || "",
      date: dated.label,
      sortDate: dated.sortDate,
      dateNote: dated.note,
      venue: item.venue || "",
      url: item.url,
      domains: classification.domains,
      type: classification.type,
      themes: classification.themes,
      fields: classification.fields,
      frameworks: classification.frameworks,
      affiliations,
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
