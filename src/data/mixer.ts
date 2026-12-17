/**
 * Mix Lab ingredients — every option comes from the real menu
 * (current drinks, milks, cloud toppers or past specials). Edit freely.
 */

export type Option = { id: string; label: string; color: string; word: string };

export const bases: Option[] = [
  { id: "espresso", label: "Espresso", color: "#6b3e26", word: "Latte" },
  { id: "matcha", label: "Matcha", color: "#86ad4f", word: "Matcha" },
  { id: "cold-brew", label: "Cold brew", color: "#3d2416", word: "Cold Brew" },
  { id: "cafe-de-olla", label: "Café de olla", color: "#7a4526", word: "Olla" },
  { id: "chai", label: "Chai", color: "#b07d4f", word: "Chai" },
];

export const flavors: Option[] = [
  { id: "banana", label: "Muddled banana", color: "#f2d46b", word: "Banana" },
  { id: "strawberry", label: "Fresh strawberry", color: "#e0475f", word: "Strawberry" },
  { id: "blueberry", label: "Blueberry", color: "#5b3a7a", word: "Blueberry" },
  { id: "horchata", label: "Horchata", color: "#ece0c6", word: "Horchata" },
  { id: "biscoff", label: "Biscoff", color: "#b77a3e", word: "Biscoff" },
  { id: "vanilla", label: "Vanilla bean", color: "#f3e3bd", word: "Vanilla" },
  { id: "brown-sugar", label: "Brown sugar", color: "#8a5a2b", word: "Brown Sugar" },
  { id: "caramel", label: "Caramel", color: "#c98a3a", word: "Caramel" },
  { id: "peach", label: "Cinnamon peach", color: "#f2a66b", word: "Peach" },
  { id: "apple", label: "Apple", color: "#d6c25a", word: "Apple" },
];
export const MAX_FLAVORS = 2;

export const milks: Option[] = [
  { id: "two-percent", label: "2% milk", color: "#f7f2e8", word: "" },
  { id: "oat", label: "Oat milk", color: "#e9d9b8", word: "Oat" },
  { id: "coconut", label: "Coconut milk", color: "#fbfaf4", word: "Coconut" },
  { id: "none", label: "No milk", color: "", word: "" },
];

export const toppers: Option[] = [
  { id: "strawberry-foam", label: "Strawberry foam", color: "#f7b3c7", word: "Pink Cloud" },
  { id: "sweet-cream", label: "Sweet cream foam", color: "#fff8ea", word: "Sweet Cloud" },
  { id: "matcha-foam", label: "Matcha foam", color: "#c5da95", word: "Green Cloud" },
  { id: "none", label: "No topper", color: "", word: "" },
];

export const crunches: Option[] = [
  { id: "none", label: "No cereal", color: "", word: "" },
  { id: "lucky-charms", label: "Lucky Charms", color: "#f4e7c4", word: "Lucky" },
  { id: "cocoa-puffs", label: "Cocoa Puffs", color: "#4a2a1a", word: "Puff" },
];

export const temps: Option[] = [
  { id: "iced", label: "Iced", color: "", word: "Iced" },
  { id: "hot", label: "Hot", color: "", word: "Hot" },
];

export type Mix = {
  base: string;
  flavors: string[];
  milk: string;
  topper: string;
  crunch: string;
  temp: string;
};

export const defaultMix: Mix = {
  base: "matcha",
  flavors: ["strawberry"],
  milk: "oat",
  topper: "none",
  crunch: "none",
  temp: "iced",
};

/** Real menu drinks the builder can recognise. `needs` must all be in the mix. */
export const signatures: { name: string; where: string; needs: Partial<Mix> & { flavors?: string[] }; preset: Mix }[] = [
  { name: "Gold Digger", where: "I Love You So Matcha", needs: { base: "matcha", flavors: ["strawberry"], milk: "oat" }, preset: { base: "matcha", flavors: ["strawberry"], milk: "oat", topper: "none", crunch: "none", temp: "iced" } },
  { name: "Banana Dream Matcha", where: "I Love You So Matcha", needs: { base: "matcha", flavors: ["banana"] }, preset: { base: "matcha", flavors: ["banana"], milk: "oat", topper: "none", crunch: "none", temp: "iced" } },
  { name: "Horchata Matcha", where: "I Love You So Matcha", needs: { base: "matcha", flavors: ["horchata"] }, preset: { base: "matcha", flavors: ["horchata"], milk: "two-percent", topper: "none", crunch: "none", temp: "iced" } },
  { name: "Banana Dream Latte", where: "Espresso & Lattes", needs: { base: "espresso", flavors: ["banana"] }, preset: { base: "espresso", flavors: ["banana"], milk: "two-percent", topper: "none", crunch: "none", temp: "iced" } },
  { name: "Monday Blues", where: "Espresso & Lattes", needs: { base: "espresso", flavors: ["blueberry"] }, preset: { base: "espresso", flavors: ["blueberry"], milk: "two-percent", topper: "none", crunch: "none", temp: "iced" } },
  { name: "Miss Biscoff", where: "Espresso & Lattes", needs: { base: "espresso", flavors: ["biscoff"], topper: "sweet-cream" }, preset: { base: "espresso", flavors: ["biscoff"], milk: "two-percent", topper: "sweet-cream", crunch: "none", temp: "iced" } },
  { name: "Canelita", where: "Espresso & Lattes", needs: { base: "espresso", flavors: ["horchata"] }, preset: { base: "espresso", flavors: ["horchata"], milk: "two-percent", topper: "none", crunch: "none", temp: "iced" } },
  { name: "Basic Bitch", where: "Espresso & Lattes", needs: { base: "espresso", flavors: ["vanilla"], temp: "iced" }, preset: { base: "espresso", flavors: ["vanilla"], milk: "two-percent", topper: "none", crunch: "none", temp: "iced" } },
  { name: "El Ocote", where: "Espresso & Lattes", needs: { base: "cafe-de-olla", flavors: ["brown-sugar"] }, preset: { base: "cafe-de-olla", flavors: ["brown-sugar"], milk: "two-percent", topper: "none", crunch: "none", temp: "iced" } },
  { name: "Lucky Gal", where: "Cereal Killer", needs: { base: "matcha", crunch: "lucky-charms" }, preset: { base: "matcha", flavors: [], milk: "two-percent", topper: "strawberry-foam", crunch: "lucky-charms", temp: "iced" } },
  { name: "Puff Puff", where: "Cereal Killer", needs: { base: "cold-brew", crunch: "cocoa-puffs" }, preset: { base: "cold-brew", flavors: [], milk: "none", topper: "sweet-cream", crunch: "cocoa-puffs", temp: "iced" } },
  { name: "Your Mom’s Peach Cobbler", where: "Past special · Fall", needs: { base: "espresso", flavors: ["peach"] }, preset: { base: "espresso", flavors: ["peach"], milk: "two-percent", topper: "sweet-cream", crunch: "none", temp: "iced" } },
  { name: "Sweater Weather", where: "Past special · Fall", needs: { base: "espresso", flavors: ["apple"] }, preset: { base: "espresso", flavors: ["apple"], milk: "two-percent", topper: "none", crunch: "none", temp: "hot" } },
];

export const byId = (list: Option[], id: string) => list.find((o) => o.id === id);
