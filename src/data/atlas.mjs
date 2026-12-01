import prints from "./atlas.json" with { type: "json" };

export { prints };

export function atlasPath(print) {
  return `/atlas/${print.slug}/`;
}

export function printsFor(id) {
  return prints.filter((print) => print.related.includes(id));
}

export function seriesPrints() {
  return prints.filter((print) => print.series);
}

export function unverifiedPrints() {
  return prints.filter((print) => print.provenanceStatus === "Unverified");
}

export function atlasStatusLine(print) {
  if (print.provenanceStatus === "Verified" && String(print.publishedAt?.pt || "").startsWith("Jul 29, 2026")) {
    return "Dated artifact · published Jul 29, 2026";
  }
  if (print.provenanceStatus === "Unverified" && !print.publishedAt) {
    return "Undated illustration · publication date unverified";
  }
  return "";
}
