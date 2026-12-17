import type { MenuCategory, MenuItem } from "@/data/menu";

/** Lowercase, strip accents (café → cafe) and normalize curly quotes. */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .toLowerCase()
    .trim();
}

function haystack(item: MenuItem): string {
  return normalize([item.name, item.description, ...(item.keywords ?? [])].join(" "));
}

/** Every word in the query must appear in the item's name, description or keywords. */
export function matches(item: MenuItem, query: string): boolean {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const text = haystack(item);
  return words.every((w) => text.includes(w));
}

export function filterMenu(
  categories: MenuCategory[],
  query: string,
  categoryId: string | null,
  includeItem: (item: MenuItem) => boolean = () => true
): MenuCategory[] {
  return categories
    .filter((c) => !categoryId || c.id === categoryId)
    .map((c) => ({ ...c, items: c.items.filter((i) => includeItem(i) && matches(i, query)) }))
    .filter((c) => c.items.length > 0);
}

export function countItems(categories: MenuCategory[]): number {
  return categories.reduce((n, c) => n + c.items.length, 0);
}
