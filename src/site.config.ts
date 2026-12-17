/**
 * Site-wide settings. Edit here — no component changes needed.
 *
 * DEMO MODE
 * Prices from the photographed size guide and menu items still waiting on owner
 * confirmation only appear when demo mode is on. Demo mode is on in `npm run dev`
 * and wherever NEXT_PUBLIC_DEMO_MODE=true is set (e.g. a Vercel preview/demo deploy).
 * A normal production build hides them until `confirmed` is set to true below.
 */
export const DEMO_MODE =
  process.env.NEXT_PUBLIC_DEMO_MODE === "true" || process.env.NODE_ENV !== "production";

export const site = {
  name: "Pink Sugar Coffee",
  tagline: "Your local caffeine dealers",
  address: {
    line1: "1923 Prater Way",
    line2: "Sparks, NV",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=1923+Prater+Way+Sparks+NV",
  },
  // Number printed on the trailer under "We Cater".
  cateringPhone: { display: "(775) 338-6323", href: "tel:+17753386323" },
  instagram: "https://www.instagram.com/pinksugarcoffeereno/",
  instagramHandle: "@pinksugarcoffeereno",
  tiktok: "https://www.tiktok.com/@pinksugarcoffeereno",
};

export type Size = { label: string; oz: number; price: number };

export const pricing = {
  /** Flip to true once the owners confirm sizes and prices — then they show in production too. */
  confirmed: false,
  source: "From a photographed size guide — please confirm at the truck.",
  /** Applies to the regular drinks only. Never shown on specials, flights or food. */
  sizes: [
    { label: "Small", oz: 12, price: 6 },
    { label: "Medium", oz: 16, price: 7 },
    { label: "Large", oz: 20, price: 8 },
  ] as Size[],
  milkNote: "The board at the window says drinks come with 2% milk unless you specify otherwise.",
};

export const showPrices = pricing.confirmed || DEMO_MODE;

/**
 * Highlights band (the scrolling green strip). Edit freely — keep each line short.
 * Lines with `demoOnly: true` (prices) only show in demo mode until pricing is confirmed.
 */
export const highlights: { text: string; demoOnly?: boolean }[] = [
  { text: "new theme every month" },
  { text: "house-made syrups & muddled fruit" },
  { text: "oat, 2% & coconut milk" },
  { text: "strawberry, sweet cream & matcha cloud toppers" },
  { text: "cereal killer drinks" },
  { text: "hot girls drink matcha" },
  { text: "12oz $6 · 16oz $7 · 20oz $8", demoOnly: true },
  { text: "we cater events" },
  { text: "1923 Prater Way, Sparks" },
  { text: "build your own in the Mix Lab" },
];

export const visibleHighlights = highlights.filter((h) => !h.demoOnly || showPrices).map((h) => h.text);
