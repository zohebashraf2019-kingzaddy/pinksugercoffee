import { visibleHighlights } from "@/site.config";
import { Star } from "./Decor";

/** Continuous scrolling highlights strip. Pauses on hover; static for reduced-motion users. */
export default function HighlightsBand() {
  const items = visibleHighlights;
  return (
    <section className="highlights" aria-label="Highlights">
      {/* Readable once for screen readers */}
      <ul className="sr-only">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="highlights__track" aria-hidden="true">
        {[0, 1].map((k) => (
          <div className="highlights__row" key={k}>
            {items.map((t) => (
              <span key={t + k}>
                {t}
                <Star size={22} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
