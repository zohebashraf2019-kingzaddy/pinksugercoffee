"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { currentMenu, pastSpecials, type MenuCategory, type MenuItem } from "@/data/menu";
import { countItems, filterMenu } from "@/lib/search";
import { DEMO_MODE, pricing, showPrices, site } from "@/site.config";
import { Star } from "./Decor";

type View = "current" | "past";

const visible = (i: MenuItem) => !i.needsConfirmation || DEMO_MODE;

export default function MenuBoard() {
  const [view, setView] = useState<View>("current");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // /menu#past-specials opens the archive directly.
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#past-specials") setView("past");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const source = view === "current" ? currentMenu : pastSpecials;
  const other = view === "current" ? pastSpecials : currentMenu;

  const results = useMemo(() => filterMenu(source, query, category, visible), [source, query, category]);
  const otherMatches = useMemo(
    () => (query.trim() ? countItems(filterMenu(other, query, null, visible)) : 0),
    [other, query]
  );
  const total = countItems(results);

  const switchView = (v: View) => {
    setView(v);
    setCategory(null);
    const url = v === "past" ? "#past-specials" : window.location.pathname;
    window.history.replaceState(null, "", url);
  };

  const clear = () => {
    setQuery("");
    setCategory(null);
    inputRef.current?.focus();
  };

  return (
    <div className="menu-board">
      <form
        role="search"
        className="menu-search"
        onSubmit={(e) => {
          e.preventDefault();
          resultsRef.current?.focus();
        }}
      >
        <label htmlFor="menu-q" className="menu-search__label">
          Search by drink name or ingredient
        </label>
        <div className="menu-search__row">
          <input
            ref={inputRef}
            id="menu-q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “matcha”, “horchata” or “cafe de olla”"
            autoComplete="off"
          />
          <button type="submit" className="btn btn--green">
            Search
          </button>
          <button type="button" className="btn btn--ghost" onClick={clear} disabled={!query && !category}>
            Clear search
          </button>
        </div>
      </form>

      <div className="view-switch" role="group" aria-label="Which menu">
        <button type="button" aria-pressed={view === "current"} onClick={() => switchView("current")}>
          Current menu
        </button>
        <button type="button" aria-pressed={view === "past"} onClick={() => switchView("past")} id="past-specials">
          Past Specials <span className="view-switch__tag">Archive</span>
        </button>
      </div>

      {view === "past" && (
        <p className="archive-banner" role="note">
          <strong>Archive — past specials.</strong> These themed menus have ended and aren’t being served
          right now. Check{" "}
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">
            Instagram<span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          for this month’s theme.
        </p>
      )}

      <div className="chips" role="group" aria-label="Filter by category">
        <button type="button" className="chip" aria-pressed={category === null} onClick={() => setCategory(null)}>
          All
        </button>
        {source.map((c) => (
          <button
            key={c.id}
            type="button"
            className="chip"
            aria-pressed={category === c.id}
            onClick={() => setCategory(category === c.id ? null : c.id)}
          >
            {c.title}
          </button>
        ))}
      </div>

      {view === "current" && <SizeGuide />}

      <div ref={resultsRef} tabIndex={-1} className="menu-results" aria-labelledby="results-count">
        <p id="results-count" className="results-count" aria-live="polite">
          {total} {total === 1 ? "item" : "items"}
          {query.trim() ? ` matching “${query.trim()}”` : ""}
          {view === "past" ? " in the archive" : ""}
        </p>

        {total === 0 ? (
          <div className="empty-state">
            <Star size={40} />
            <h2>Nothing matches “{query.trim()}”</h2>
            <p>Try a single ingredient like “strawberry” or “espresso”, or clear the search.</p>
            <div className="empty-state__actions">
              <button type="button" className="btn btn--green" onClick={clear}>
                Clear search
              </button>
              {otherMatches > 0 && (
                <button type="button" className="btn btn--ghost" onClick={() => switchView(view === "current" ? "past" : "current")}>
                  See {otherMatches} in {view === "current" ? "Past Specials" : "the current menu"}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="menu-grid">
            {results.map((c) => (
              <CategoryCard key={c.id} category={c} archived={view === "past"} />
            ))}
          </div>
        )}

        {total > 0 && otherMatches > 0 && (
          <p className="also-in">
            Also {otherMatches} {otherMatches === 1 ? "match" : "matches"} in{" "}
            <button type="button" className="link-btn" onClick={() => switchView(view === "current" ? "past" : "current")}>
              {view === "current" ? "Past Specials (archive)" : "the current menu"}
            </button>
            .
          </p>
        )}
      </div>
    </div>
  );
}

function CategoryCard({ category, archived }: { category: MenuCategory; archived: boolean }) {
  return (
    <section className={`menu-card${archived ? " menu-card--archived" : ""}`} aria-labelledby={`cat-${category.id}`}>
      <header className="menu-card__head">
        <h2 id={`cat-${category.id}`}>{category.title}</h2>
        {archived && <span className="badge badge--archive">Past special</span>}
      </header>
      {category.blurb && <p className="menu-card__blurb">{category.blurb}</p>}
      <ul className="menu-card__items">
        {category.items.map((i) => (
          <li key={i.id}>
            <p className="menu-item__name">
              {i.name}
              {i.needsConfirmation && <span className="badge badge--confirm">To confirm</span>}
            </p>
            {i.description.trim() && <p className="menu-item__desc">{i.description}</p>}
            {i.note && <p className="menu-item__note">{i.note}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function SizeGuide() {
  return (
    <aside className="size-guide" aria-labelledby="size-guide-title">
      <h2 id="size-guide-title">Sizes</h2>
      {showPrices ? (
        <>
          <ul className="size-guide__list">
            {pricing.sizes.map((s) => (
              <li key={s.label}>
                <span className="size-guide__name">{s.label}</span>
                <span className="size-guide__oz">{s.oz} oz</span>
                <span className="size-guide__price">${s.price}</span>
              </li>
            ))}
          </ul>
          <p className="size-guide__note">
            {pricing.source} Sizes apply to the regular drinks below — not to specials, flights or food.
          </p>
        </>
      ) : (
        <p className="size-guide__note">Ask at the window for today’s sizes and prices.</p>
      )}
      <p className="size-guide__note">{pricing.milkNote}</p>
    </aside>
  );
}
