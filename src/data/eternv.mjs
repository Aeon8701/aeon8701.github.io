/**
 * ETERNV catalogue.
 *
 * Listed products are those without `hidden: true`. Example records stay in
 * this file, flagged hidden, and do not appear in the shop.
 *
 * How to add a real product
 * 1. Copy one object in `products` and give it a unique `id` (the URL slug).
 * 2. Set `example: false` and `hidden: false`.
 * 3. Fill only approved facts. Leave unknown fields empty so the page hides them.
 * 4. Point `images` at files under `public/eternv/`.
 * 5. Set `checkoutUrl` to a Stripe Payment Link when one exists. Leave it
 *    empty and the buy control stays in the disabled “Coming soon” state.
 * 6. List companion `id`s in `look` only when those pieces are ETERNV garments.
 * 7. When the owner asks to index the shop, set `catalogueIsExample` to false.
 *
 * Do not invent price, sizes, measurements, materials, fit, care, or shipping.
 */

export const ETERNV_NAME = "ETERNV";
export const ETERNV_PATH = "/eternv/";
export const ETERNV_HOUSE = "House ETERNV";
export const ETERNV_LINE = "Modern Artifacts for the Eternal.";
export const ETERNV_TITLE = "ETERNV — Modern Artifacts for the Eternal";

/** Store categories that the current catalogue can actually fill. */
export const ETERNV_COLLECTIONS = [
  { id: "all", label: "All", path: "/eternv/", title: "Shop All" },
  { id: "women", label: "Women", path: "/eternv/collections/women/", title: "Women" },
  { id: "tees", label: "Tees", path: "/eternv/collections/tees/", title: "Tees" },
  { id: "knitwear", label: "Knitwear", path: "/eternv/collections/knitwear/", title: "Knitwear" },
];

/** While true, ETERNV pages stay noindex. */
export const catalogueIsExample = true;

export const exampleNotice = "Catalogue in preparation. Pieces shown are placeholders.";

const exampleShipping = ["Policy pending."];
const exampleMaterials = ["Composition pending."];
const exampleDetails = ["Notes pending."];
const exampleFit = ["Fit unconfirmed."];
const exampleSummary = "Placeholder.";

export const products = [
  {
    id: "aporia-performed-tee",
    name: "Aporia Performed Tee",
    example: false,
    hidden: false,
    category: "tops",
    collections: ["tees"],
    diagram: "top",
    price: "$25",
    priceNote: "",
    checkoutUrl: "https://buy.stripe.com/00w14o4sQ2ToffO3dL7Zu03",
    colour: "Black",
    strip: {
      src: "/eternv/perform-the-aporia-tee-01-front-flat-white.jpg",
      webp: "/eternv/perform-the-aporia-tee-01-front-flat-white.webp",
      alt: "Black short-sleeve tee laid flat on white, front, with a rectangular print of APORIA in a purple-to-orange gradient above white contour lines of waves on black.",
    },
    summary: "",
    facts: [],
    details: [],
    fit: [],
    materials: [],
    shipping: [],
    colors: [],
    sizes: [],
    images: [
      {
        src: "/eternv/perform-the-aporia-tee-01-front-flat.jpg",
        webp: "/eternv/perform-the-aporia-tee-01-front-flat.webp",
        flat: true,
        alt: "Black short-sleeve tee laid flat on light grey, front, with a rectangular print of APORIA in a purple-to-orange gradient above white contour lines of waves on black.",
      },
      {
        src: "/eternv/perform-the-aporia-tee-02-back-flat.jpg",
        webp: "/eternv/perform-the-aporia-tee-02-back-flat.webp",
        flat: true,
        alt: "Black short-sleeve tee laid flat on light grey, plain back.",
      },
      {
        src: "/eternv/perform-the-aporia-tee-03-model-front-full.jpg",
        webp: "/eternv/perform-the-aporia-tee-03-model-front-full.webp",
        alt: "Model standing front-facing in the black APORIA tee, with light blue denim shorts, white socks, and white sneakers, against a grey wall.",
      },
      {
        src: "/eternv/perform-the-aporia-tee-04-model-front-close.jpg",
        webp: "/eternv/perform-the-aporia-tee-04-model-front-close.webp",
        alt: "Closer front view of the model wearing the black APORIA tee, looking down, hands clasped.",
      },
      {
        src: "/eternv/perform-the-aporia-tee-05-model-side.jpg",
        webp: "/eternv/perform-the-aporia-tee-05-model-side.webp",
        alt: "Side view of the model wearing the black APORIA tee, looking down, one hand in a pocket.",
      },
      {
        src: "/eternv/perform-the-aporia-tee-06-model-back.jpg",
        webp: "/eternv/perform-the-aporia-tee-06-model-back.webp",
        alt: "Back view of the model wearing the plain black tee, with light blue denim shorts, white socks, and white sneakers.",
      },
    ],
    views: [],
    look: [],
    showMeasurements: false,
    measurements: null,
    fabric: "81.4% cotton, 18.6% polyester · 230 gsm · Regular fit.",
    sizeGuide: {
      columns: ["Size", "Length", "Chest", "Shoulder", "Sleeve"],
      inches: [
        ["S", "25.59", "18.90", "16.14", "7.28"],
        ["M", "26.38", "19.68", "16.93", "7.48"],
        ["L", "27.17", "20.47", "17.72", "7.68"],
        ["XL", "27.95", "21.26", "18.50", "7.87"],
      ],
      cm: [
        ["S", "65", "48", "41", "18.5"],
        ["M", "67", "50", "43", "19"],
        ["L", "69", "52", "45", "19.5"],
        ["XL", "71", "54", "47", "20"],
      ],
    },
  },
  {
    id: "la-perpetuv-eternv-sweater",
    name: "Women's La Perpetuv Eternv Sweater",
    example: false,
    hidden: false,
    category: "tops",
    collections: ["women", "knitwear"],
    diagram: "top",
    price: "$30",
    priceNote: "",
    checkoutUrl: "https://buy.stripe.com/4gMcN63oM79EgjS01z7Zu01",
    colour: "Black",
    strip: {
      src: "/eternv/la-perpetuv-eternv-sweater-01-front-flat-white.jpg",
      webp: "/eternv/la-perpetuv-eternv-sweater-01-front-flat-white.webp",
      alt: "Black crewneck sweatshirt laid flat on white, front, with a rectangular print of a black-and-white cat among coral and blue flowers and gold wave lines, and stacked letters reading LA PERPETUV ETERNV.",
    },
    summary: "Your Appearing Is Eternal.",
    facts: [],
    details: [],
    fit: [],
    materials: [],
    shipping: [],
    colors: [],
    sizes: [],
    images: [
      {
        src: "/eternv/la-perpetuv-eternv-sweater-01-front-flat.jpg",
        webp: "/eternv/la-perpetuv-eternv-sweater-01-front-flat.webp",
        flat: true,
        alt: "Black crewneck sweatshirt laid flat on light grey, front, with a rectangular print of a black-and-white cat among coral and blue flowers and gold wave lines, and stacked letters reading LA PERPETUV ETERNV.",
      },
      {
        src: "/eternv/la-perpetuv-eternv-sweater-02-back-flat.jpg",
        webp: "/eternv/la-perpetuv-eternv-sweater-02-back-flat.webp",
        flat: true,
        alt: "Black crewneck sweatshirt laid flat on light grey, plain back.",
      },
      {
        src: "/eternv/la-perpetuv-eternv-sweater-03-model-front.jpg",
        webp: "/eternv/la-perpetuv-eternv-sweater-03-model-front.webp",
        alt: "Model facing forward in the black crewneck sweatshirt with the cat print, wearing black leggings, against a white background.",
      },
      {
        src: "/eternv/la-perpetuv-eternv-sweater-04-model-side-front.jpg",
        webp: "/eternv/la-perpetuv-eternv-sweater-04-model-side-front.webp",
        alt: "Model turned slightly with one hand on the hip, wearing the black crewneck sweatshirt with the cat print and black leggings.",
      },
      {
        src: "/eternv/la-perpetuv-eternv-sweater-05-model-back.jpg",
        webp: "/eternv/la-perpetuv-eternv-sweater-05-model-back.webp",
        alt: "Back view of the model wearing the plain black crewneck sweatshirt and black leggings.",
      },
    ],
    views: [],
    look: [],
    showMeasurements: false,
    measurements: null,
    fabric: "Cotton-poly blend with spandex · 400 gsm heavyweight · Loose, drop-shoulder fit.",
    sizeGuide: {
      columns: ["Size", "Length", "Chest", "Shoulder", "Sleeve"],
      inches: [
        ["S", "27.17", "21.26", "20.83", "21.81"],
        ["M", "27.95", "22.05", "21.54", "22.13"],
        ["L", "28.74", "22.83", "22.24", "22.44"],
        ["XL", "29.53", "23.62", "22.95", "22.76"],
      ],
      cm: [
        ["S", "69", "54", "52.9", "55.4"],
        ["M", "71", "56", "54.7", "56.2"],
        ["L", "73", "58", "56.5", "57"],
        ["XL", "75", "60", "58.3", "57.8"],
      ],
    },
  },
  {
    id: "the-open-ground-society-tee",
    name: "The Open-Ground Society Tee",
    example: false,
    hidden: false,
    category: "tops",
    collections: ["tees"],
    diagram: "top",
    price: "$25",
    priceNote: "",
    checkoutUrl: "https://buy.stripe.com/eVq14o3oMfGaaZy6pX7Zu02",
    colour: "Black",
    strip: {
      src: "/eternv/the-open-ground-society-tee-01-front-flat-strip.jpg",
      webp: "/eternv/the-open-ground-society-tee-01-front-flat-strip.webp",
      alt: "Black short-sleeve tee laid flat on white, front, with a collage print of a woman's face, butterflies, red triangles, and stacked letters reading THE OPEN GROUND SOCIETY.",
    },
    summary: "",
    facts: [],
    details: [],
    fit: [],
    materials: [],
    shipping: [],
    colors: [],
    sizes: [],
    images: [
      {
        src: "/eternv/the-open-ground-society-tee-01-front-flat.jpg",
        webp: "/eternv/the-open-ground-society-tee-01-front-flat.webp",
        flat: true,
        alt: "Black short-sleeve tee laid flat on white, front, with a collage print of a woman's face, butterflies, red triangles, and stacked letters reading THE OPEN GROUND SOCIETY.",
      },
      {
        src: "/eternv/the-open-ground-society-tee-05-back-flat.jpg",
        webp: "/eternv/the-open-ground-society-tee-05-back-flat.webp",
        flat: true,
        alt: "Black short-sleeve tee laid flat on white, plain back.",
      },
      {
        src: "/eternv/the-open-ground-society-tee-02-model-front.jpg",
        webp: "/eternv/the-open-ground-society-tee-02-model-front.webp",
        alt: "Model facing forward in the black Open-Ground Society tee with the collage print, wearing black leggings, against a white background.",
      },
      {
        src: "/eternv/the-open-ground-society-tee-03-model-side.jpg",
        webp: "/eternv/the-open-ground-society-tee-03-model-side.webp",
        alt: "Model turned slightly with one hand on the hip, wearing the black Open-Ground Society tee with the collage print and black leggings.",
      },
      {
        src: "/eternv/the-open-ground-society-tee-04-model-back.jpg",
        webp: "/eternv/the-open-ground-society-tee-04-model-back.webp",
        alt: "Back view of the model wearing the plain black tee and black leggings.",
      },
    ],
    views: [],
    look: [],
    showMeasurements: false,
    measurements: null,
    fabric: "95% cotton, 5% spandex · 180 gsm · Regular fit.",
    sizeGuide: {
      columns: ["Size", "Length", "Chest", "Shoulder", "Sleeve"],
      inches: [
        ["S", "26.77", "18.90", "17.72", "8.07"],
        ["M", "27.17", "19.88", "18.11", "8.27"],
        ["L", "27.95", "21.06", "18.70", "8.50"],
        ["XL", "28.74", "22.24", "19.29", "8.74"],
      ],
      cm: [
        ["S", "68", "48", "45", "20.5"],
        ["M", "69", "50.5", "46", "21"],
        ["L", "71", "53.5", "47.5", "21.6"],
        ["XL", "73", "56.5", "49", "22.2"],
      ],
    },
  },
  {
    id: "example-overshirt",
    name: "ETERNV. Example Overshirt",
    example: true,
    hidden: true,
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
    hidden: true,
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
    hidden: true,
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
    hidden: true,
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

export function listedProducts() {
  return products.filter((product) => !product.hidden);
}

export function collectionById(id) {
  return ETERNV_COLLECTIONS.find((collection) => collection.id === id) ?? null;
}

export function productsInCollection(id = "all") {
  const catalogue = listedProducts();
  if (!id || id === "all") return catalogue;
  return catalogue.filter((product) => (product.collections ?? []).includes(id));
}

export function priceValue(product) {
  const match = String(product.price || "").match(/[\d.]+/);
  return match ? Number(match[0]) : null;
}

export function relatedProducts(product) {
  return listedProducts().filter((item) => item.id !== product.id);
}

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
