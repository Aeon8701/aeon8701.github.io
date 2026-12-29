/**
 * ETERNV catalogue — example records only.
 *
 * There is no real product data yet. Every name, price, measurement, and
 * sentence in this file is a labelled example so the storefront can be
 * reviewed. Replace these records with approved product facts before launch.
 *
 * How to add a real product
 * 1. Copy one object in `products` and give it a unique `id` (the URL slug).
 * 2. Set `example: false` once the copy, price, and measurements are approved.
 * 3. Fill `name`, `price`, `description`, `facts`, accordion copy, colours,
 *    sizes, and `measurements` from the real garment.
 * 4. Point `images` at files under `public/eternv/` (flat lays on a hanger).
 *    Leave `images` empty to keep the generated SVG plate.
 * 5. Set `checkoutUrl` to a Stripe Payment Link when one exists. Leave it
 *    empty and the buy control stays in the disabled “Coming soon” state.
 * 6. List companion `id`s in `look` for Complete the look.
 * 7. When every listed product is real, set `catalogueIsExample` to false
 *    so the pages can be indexed.
 *
 * Do not invent materials, origin, fit, or policy claims. If a field is
 * unknown, keep the example wording or leave the field unused.
 */

export const ETERNV_NAME = "ETERNV";
export const ETERNV_PATH = "/eternv/";
export const ETERNV_HOUSE = "House ETERNV";
export const ETERNV_LINE = "Modern Artifacts for the Eternal.";
export const ETERNV_AFFILIATION = "An Open-Ground Society house";
export const ETERNV_TITLE = "ETERNV — Modern Artifacts for the Eternal";

/** While true, ETERNV pages stay noindex and the shop shows an example notice. */
export const catalogueIsExample = true;

export const exampleNotice = "Catalogue in preparation. Pieces shown are placeholders.";

const exampleShipping = ["Policy pending."];
const exampleMaterials = ["Composition pending."];
const exampleDetails = ["Notes pending."];
const exampleFit = ["Fit unconfirmed."];
const exampleSummary = "Placeholder.";

export const products = [
  {
    id: "example-overshirt",
    name: "ETERNV. Example Overshirt",
    example: true,
    category: "tops",
    diagram: "top",
    price: "$000",
    priceNote: "Placeholder",
    checkoutUrl: "",
    summary: exampleSummary,
    facts: [
      "Overshirt",
      "Closure. Unconfirmed.",
      "Collar. Unconfirmed.",
      "Pockets. Unconfirmed.",
      "Hem. Unconfirmed.",
    ],
    details: exampleDetails,
    fit: exampleFit,
    materials: exampleMaterials,
    shipping: exampleShipping,
    colors: [
      { id: "ink", name: "Ink", swatch: "#1c1c1e" },
      { id: "stone", name: "Stone", swatch: "#8d8880" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [],
    views: ["front", "back", "detail"],
    look: ["example-trouser", "example-tee"],
    measurements: {
      unit: "cm",
      note: "Placeholder measurements.",
      columns: ["Size", "Chest", "Length", "Shoulder", "Sleeve"],
      rows: [
        ["XS", "00", "00", "00", "00"],
        ["S", "00", "00", "00", "00"],
        ["M", "00", "00", "00", "00"],
        ["L", "00", "00", "00", "00"],
        ["XL", "00", "00", "00", "00"],
      ],
    },
  },
  {
    id: "example-trouser",
    name: "ETERNV. Example Trouser",
    example: true,
    category: "bottoms",
    diagram: "bottom",
    price: "$000",
    priceNote: "Placeholder",
    checkoutUrl: "",
    summary: exampleSummary,
    facts: [
      "Trouser",
      "Waistband. Unconfirmed.",
      "Closure. Unconfirmed.",
      "Pockets. Unconfirmed.",
      "Hem. Unconfirmed.",
    ],
    details: exampleDetails,
    fit: exampleFit,
    materials: exampleMaterials,
    shipping: exampleShipping,
    colors: [
      { id: "ink", name: "Ink", swatch: "#1c1c1e" },
      { id: "stone", name: "Stone", swatch: "#8d8880" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [],
    views: ["front", "back", "detail"],
    look: ["example-overshirt", "example-knit"],
    measurements: {
      unit: "cm",
      note: "Placeholder measurements.",
      columns: ["Size", "Waist", "Hip", "Rise", "Inseam"],
      rows: [
        ["XS", "00", "00", "00", "00"],
        ["S", "00", "00", "00", "00"],
        ["M", "00", "00", "00", "00"],
        ["L", "00", "00", "00", "00"],
        ["XL", "00", "00", "00", "00"],
      ],
    },
  },
  {
    id: "example-tee",
    name: "ETERNV. Example Tee",
    example: true,
    category: "tops",
    diagram: "top",
    price: "$000",
    priceNote: "Placeholder",
    checkoutUrl: "",
    summary: exampleSummary,
    facts: [
      "Tee",
      "Neckline. Unconfirmed.",
      "Sleeve. Unconfirmed.",
      "Hem. Unconfirmed.",
    ],
    details: exampleDetails,
    fit: exampleFit,
    materials: exampleMaterials,
    shipping: exampleShipping,
    colors: [
      { id: "ink", name: "Ink", swatch: "#1c1c1e" },
      { id: "chalk", name: "Chalk", swatch: "#d8d4cc" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [],
    views: ["front", "back", "detail"],
    look: ["example-trouser", "example-overshirt"],
    measurements: {
      unit: "cm",
      note: "Placeholder measurements.",
      columns: ["Size", "Chest", "Length", "Shoulder", "Sleeve"],
      rows: [
        ["XS", "00", "00", "00", "00"],
        ["S", "00", "00", "00", "00"],
        ["M", "00", "00", "00", "00"],
        ["L", "00", "00", "00", "00"],
        ["XL", "00", "00", "00", "00"],
      ],
    },
  },
  {
    id: "example-knit",
    name: "ETERNV. Example Knit",
    example: true,
    category: "tops",
    diagram: "top",
    price: "$000",
    priceNote: "Placeholder",
    checkoutUrl: "",
    summary: exampleSummary,
    facts: [
      "Knit",
      "Neckline. Unconfirmed.",
      "Sleeve. Unconfirmed.",
      "Hem. Unconfirmed.",
    ],
    details: exampleDetails,
    fit: exampleFit,
    materials: exampleMaterials,
    shipping: exampleShipping,
    colors: [
      { id: "ink", name: "Ink", swatch: "#1c1c1e" },
      { id: "stone", name: "Stone", swatch: "#8d8880" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [],
    views: ["front", "back", "detail"],
    look: ["example-trouser", "example-tee"],
    measurements: {
      unit: "cm",
      note: "Placeholder measurements.",
      columns: ["Size", "Chest", "Length", "Shoulder", "Sleeve"],
      rows: [
        ["XS", "00", "00", "00", "00"],
        ["S", "00", "00", "00", "00"],
        ["M", "00", "00", "00", "00"],
        ["L", "00", "00", "00", "00"],
        ["XL", "00", "00", "00", "00"],
      ],
    },
  },
];

export function productPath(product) {
  return `/eternv/${product.id}/`;
}

export function getProduct(id) {
  return products.find((product) => product.id === id) ?? null;
}

export function lookProducts(product) {
  return (product.look ?? []).map(getProduct).filter(Boolean);
}

export function plateKind(product) {
  if (product.diagram === "bottom") return "trouser";
  if (product.id.includes("tee")) return "tee";
  if (product.id.includes("knit")) return "knit";
  return "overshirt";
}
