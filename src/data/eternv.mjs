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
export const ETERNV_LABEL = "An Open-Ground Society label";

/** While true, ETERNV pages stay noindex and the shop shows an example notice. */
export const catalogueIsExample = true;

export const exampleNotice =
  "Example catalogue. Names, prices, measurements, and descriptions below are labelled examples for layout review. They are not offers for sale.";

const exampleShipping = [
  "Example shipping and returns text. Replace this accordion with the approved policy before launch.",
  "No shipping times, carriers, destinations, or return windows are stated here, because none have been supplied.",
];

const exampleMaterials = [
  "Example materials and care text. Fibre content, construction, and care instructions have not been supplied.",
  "Replace this accordion with the approved composition and care notes for the finished garment.",
];

export const products = [
  {
    id: "example-overshirt",
    name: "Example Overshirt",
    example: true,
    category: "tops",
    diagram: "top",
    price: "$000",
    priceNote: "Example price",
    checkoutUrl: "",
    summary:
      "Example product copy for layout review. This paragraph is not a description of a finished garment. Replace it with a short factual statement once the piece is approved.",
    facts: [
      "Example fact: garment type — overshirt",
      "Example fact: closure — to be confirmed",
      "Example fact: collar — to be confirmed",
      "Example fact: pockets — to be confirmed",
      "Example fact: hem — to be confirmed",
    ],
    details: [
      "Example details. Use this accordion for construction notes that belong on the product page.",
      "Do not add claims about cloth, origin, or finish until those facts are supplied.",
    ],
    fit: [
      "Example fit and sizing text. The intended fit has not been supplied.",
      "Use the size guide on this page for the measurement method. Replace the table with approved garment measurements.",
    ],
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
      note: "Example measurements for layout only. Not taken from a finished garment.",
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
    name: "Example Trouser",
    example: true,
    category: "bottoms",
    diagram: "bottom",
    price: "$000",
    priceNote: "Example price",
    checkoutUrl: "",
    summary:
      "Example product copy for layout review. This paragraph is not a description of a finished garment. Replace it with a short factual statement once the piece is approved.",
    facts: [
      "Example fact: garment type — trouser",
      "Example fact: waistband — to be confirmed",
      "Example fact: closure — to be confirmed",
      "Example fact: pockets — to be confirmed",
      "Example fact: hem — to be confirmed",
    ],
    details: [
      "Example details. Use this accordion for construction notes that belong on the product page.",
      "Do not add claims about cloth, origin, or finish until those facts are supplied.",
    ],
    fit: [
      "Example fit and sizing text. The intended fit has not been supplied.",
      "Use the size guide on this page for the measurement method. Replace the table with approved garment measurements.",
    ],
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
      note: "Example measurements for layout only. Not taken from a finished garment.",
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
    name: "Example Tee",
    example: true,
    category: "tops",
    diagram: "top",
    price: "$000",
    priceNote: "Example price",
    checkoutUrl: "",
    summary:
      "Example product copy for layout review. This paragraph is not a description of a finished garment. Replace it with a short factual statement once the piece is approved.",
    facts: [
      "Example fact: garment type — tee",
      "Example fact: neckline — to be confirmed",
      "Example fact: sleeve — to be confirmed",
      "Example fact: hem — to be confirmed",
    ],
    details: [
      "Example details. Use this accordion for construction notes that belong on the product page.",
      "Do not add claims about cloth, origin, or finish until those facts are supplied.",
    ],
    fit: [
      "Example fit and sizing text. The intended fit has not been supplied.",
      "Use the size guide on this page for the measurement method. Replace the table with approved garment measurements.",
    ],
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
      note: "Example measurements for layout only. Not taken from a finished garment.",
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
    name: "Example Knit",
    example: true,
    category: "tops",
    diagram: "top",
    price: "$000",
    priceNote: "Example price",
    checkoutUrl: "",
    summary:
      "Example product copy for layout review. This paragraph is not a description of a finished garment. Replace it with a short factual statement once the piece is approved.",
    facts: [
      "Example fact: garment type — knit",
      "Example fact: neckline — to be confirmed",
      "Example fact: sleeve — to be confirmed",
      "Example fact: hem — to be confirmed",
    ],
    details: [
      "Example details. Use this accordion for construction notes that belong on the product page.",
      "Do not add claims about cloth, origin, or finish until those facts are supplied.",
    ],
    fit: [
      "Example fit and sizing text. The intended fit has not been supplied.",
      "Use the size guide on this page for the measurement method. Replace the table with approved garment measurements.",
    ],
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
      note: "Example measurements for layout only. Not taken from a finished garment.",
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
