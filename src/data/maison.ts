// ─────────────────────────────────────────────────────────────────────────────
// VESPÈRE — Maison d'Extraits
// Every piece of editable content lives here: names, notes, prices, copy.
// The bottles are modelled in code (see components/maison/Bottle.tsx), so a
// new fragrance only needs a new entry below.
// ─────────────────────────────────────────────────────────────────────────────

export type BottleShape = "pebble" | "square" | "jar" | "tall";
export type CapStyle = "brassBall" | "walnut" | "brassDome" | "ivory" | "ebony" | "brassTall";

export interface Fragrance {
  id: string;
  no: string;
  name: string;
  family: string;
  shape: BottleShape;
  cap: CapStyle;
  /** colour of the juice inside the glass */
  liquid: string;
  /** faint tint of the glass itself */
  glass: string;
  price: { "50": number; "100": number };
  inStock: boolean;
}

export const brand = {
  name: "VESPÈRE",
  tagline: "Maison d'Extraits",
  place: "Atelier — Uzès, France",
  collection: "Collection N°1",
  intro: "Ten extraits distilled from resin, smoke & skin.",
  email: "bonjour@vespere.fr",
  badgeText: "WE GATHER · WE DISTIL · WE MACERATE · WE WAIT · ",
};

export const fragrances: Fragrance[] = [
  { id: "miel-noir", no: "01", name: "Miel Noir", family: "Ambré — Gourmand", shape: "pebble", cap: "brassBall", liquid: "#d9860f", glass: "#fff6e6", price: { "50": 190, "100": 270 }, inStock: true },
  { id: "encens-rouge", no: "02", name: "Encens Rouge", family: "Résineux — Épicé", shape: "square", cap: "walnut", liquid: "#6e0f1c", glass: "#fff1ee", price: { "50": 185, "100": 260 }, inStock: true },
  { id: "cafe-minuit", no: "03", name: "Café Minuit", family: "Gourmand — Boisé", shape: "jar", cap: "brassDome", liquid: "#3a1d12", glass: "#f6ece4", price: { "50": 195, "100": 280 }, inStock: true },
  { id: "iris-poudre", no: "04", name: "Iris Poudré", family: "Floral — Poudré", shape: "tall", cap: "ivory", liquid: "#e9d8de", glass: "#ffffff", price: { "50": 180, "100": 255 }, inStock: false },
  { id: "bois-flotte", no: "05", name: "Bois Flotté", family: "Boisé — Marin", shape: "square", cap: "ebony", liquid: "#d9c08a", glass: "#f8f5ee", price: { "50": 175, "100": 250 }, inStock: true },
  { id: "neroli-sel", no: "06", name: "Néroli Sel", family: "Hespéridé — Salé", shape: "tall", cap: "brassTall", liquid: "#f2e7b8", glass: "#ffffff", price: { "50": 170, "100": 240 }, inStock: true },
  { id: "cuir-doux", no: "07", name: "Cuir Doux", family: "Cuiré — Ambré", shape: "jar", cap: "walnut", liquid: "#9a4b1c", glass: "#fbf0e6", price: { "50": 200, "100": 290 }, inStock: true },
  { id: "figue-verte", no: "08", name: "Figue Verte", family: "Vert — Lacté", shape: "pebble", cap: "ebony", liquid: "#a7a256", glass: "#f8fbef", price: { "50": 180, "100": 255 }, inStock: false },
  { id: "rose-fumee", no: "09", name: "Rose Fumée", family: "Floral — Fumé", shape: "square", cap: "brassDome", liquid: "#a3354a", glass: "#fff3f2", price: { "50": 190, "100": 270 }, inStock: true },
  { id: "santal-lune", no: "10", name: "Santal Lune", family: "Boisé — Crémeux", shape: "tall", cap: "walnut", liquid: "#efe0c4", glass: "#ffffff", price: { "50": 185, "100": 265 }, inStock: true },
];

/** The four extraits the hero scroll walks through. */
export const heroIds = ["miel-noir", "encens-rouge", "cafe-minuit", "rose-fumee"];

/** The extrait the long-form story is about. */
export const featured = {
  id: "miel-noir",
  title: "MIEL NOIR",
  eyebrow: "N° 01 — The story",
  story:
    "Black honey poured over labdanum, a curl of tonka and the warmth of a stone wall after sunset. It smells like the last hour of light, kept in glass.",
  specs: [
    { label: "Concentration", value: "Extrait — 28%" },
    { label: "Longevity", value: "12 h +" },
    { label: "Sillage", value: "Radiant" },
    { label: "Season", value: "Autumn" },
  ],
  footnote: "Complimentary engraving & hand-wrapped box with every bottle.",
  portraits: [
    { caption: "The gilded hour", tone: "dusk" },
    { caption: "On warm skin", tone: "skin" },
  ],
};

export const composition = {
  title: ["THREE MOVEMENTS,", "one signature."],
  tiers: [
    { key: "Top", roman: "I", label: "Top notes", notes: ["Orange blossom", "Mandarin", "Pink pepper"], hint: "The first ten minutes" },
    { key: "Heart", roman: "II", label: "Heart notes", notes: ["Labdanum", "Black honey", "Cistus"], hint: "From the first hour" },
    { key: "Base", roman: "III", label: "Base notes", notes: ["Benzoin", "Tonka", "Sandalwood"], hint: "What stays on the skin" },
  ],
};

/** Words that drift past the bottle in “Into the scent”. */
export const scentWords = [
  { word: "Orange blossom", tier: 0 },
  { word: "Mandarin", tier: 0 },
  { word: "Pink pepper", tier: 0 },
  { word: "Labdanum", tier: 1 },
  { word: "Honey", tier: 1 },
  { word: "Cistus", tier: 1 },
  { word: "Benzoin", tier: 2 },
  { word: "Tonka", tier: 2 },
  { word: "Sandalwood", tier: 2 },
];

export type LookTone = "night" | "skin" | "atelier" | "campaign" | "dusk";
export const lookFilters = ["All", "Atelier", "Campaign", "Night", "Skin"] as const;

/** Lookbook cards. Add `image: "/path.jpg"` to swap the painted art for a photo. */
export const lookbook: { title: string; tag: (typeof lookFilters)[number]; tone: LookTone; image?: string }[] = [
  { title: "After the vespers bell", tag: "Night", tone: "night" },
  { title: "Wrist, 7 pm", tag: "Skin", tone: "skin" },
  { title: "The maceration room", tag: "Atelier", tone: "atelier" },
  { title: "Campaign N°1", tag: "Campaign", tone: "campaign" },
  { title: "Gold on garnet", tag: "Night", tone: "dusk" },
  { title: "Collarbone", tag: "Skin", tone: "skin" },
  { title: "Turned walnut", tag: "Atelier", tone: "atelier" },
  { title: "Uzès, late June", tag: "Campaign", tone: "campaign" },
  { title: "Last light", tag: "Night", tone: "dusk" },
];

export const atelier = [
  { kind: "walnut", label: "American walnut", caption: "Every cap is turned by hand from solid wood." },
  { kind: "glow", label: "Bottled dusk.", caption: "The juice rests in amber glass, away from the light." },
  { kind: "plinth", label: "Miel Noir", caption: "Poured, sealed and numbered at the atelier." },
  { kind: "stone", label: "UZÈS", caption: "Macerated eight weeks in a limestone cellar." },
  { kind: "type", label: "Wear it close.", caption: "An extrait sits near the skin and speaks softly." },
] as const;

export const menuLinks = ["Fragrances", "The Maison", "Atelier", "Journal", "Boutiques"];

export const contactTopics = ["Bespoke extrait", "Private consultation", "Boutique visit", "Press & trade"];

export const footer = {
  columns: [
    { title: "Maison", lines: ["Fragrances", "The Maison", "Atelier", "Journal"] },
    { title: "Atelier", lines: ["4 Rue des Tanneurs", "30700 Uzès — France"] },
    { title: "Boutique", lines: ["17 Rue de Saintonge", "75003 Paris"] },
  ],
  newsletter: "New extraits, atelier notes, nothing else.",
  social: ["Instagram", "Pinterest"],
  legal: "© 2026 Vespère — a concept study. Bottles modelled in code, lit in real time.",
};
