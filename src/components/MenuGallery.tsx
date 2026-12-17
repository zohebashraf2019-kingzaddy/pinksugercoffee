"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { pastSpecials } from "@/data/menu";
import { showPrices, site } from "@/site.config";

type Board =
  | { kind: "image"; src: string; w: number; h: number; title: string; sub: string; alt: string; demoOnly?: boolean }
  | { kind: "drawn"; categoryIds: string[]; title: string; sub: string; tone: string };

/** Swap these images for the client's better photos — keep the same file names or edit the paths. */
const boards: Board[] = [
  { kind: "image", src: "/images/boards/menu-lattes-cereal.webp", w: 690, h: 990, title: "Lattes & Cereal Killer", sub: "The regular board", alt: "Pink Sugar Coffee menu board: Lattes, Cereal Killer, You're Hot, Essentials, milks and cloud toppers" },
  { kind: "image", src: "/images/boards/menu-matcha.webp", w: 632, h: 908, title: "I Love You So Matcha", sub: "The regular board", alt: "Matcha menu board in a green arch: Gold Digger, Banana Dream and Horchata Matcha" },
  { kind: "image", src: "/images/boards/window-board.webp", w: 758, h: 766, title: "The window board", sub: "Sizes and prices — confirm at the truck", alt: "Photo of the menu posted in the trailer window, with sizes and prices", demoOnly: true },
  { kind: "image", src: "/images/boards/fall-selections.webp", w: 794, h: 1072, title: "Fall Selections", sub: "Past special · with coffee flights", alt: "Fall Selections menu: Your Mom's Peach Cobbler, Sweater Weather, Pumpkin Spice N Everything Nice and the Fall Girl Essentials flight" },
  { kind: "image", src: "/images/boards/dear-santa.webp", w: 640, h: 900, title: "Dear Santa", sub: "Past special · holidays", alt: "Dear Santa menu framed in pine: Mistletoe, Miss Debbie, Santa's S'mores and Gingerbread Man" },
  { kind: "drawn", categoryIds: ["lukes-drinks", "lukes-food"], title: "Luke’s", sub: "Past special · drinks & food", tone: "butter" },
  { kind: "drawn", categoryIds: ["friendsgiving", "friendsgiving-kids"], title: "Snoopy’s Friendsgiving", sub: "Past special · with a kids menu", tone: "peach" },
];

export default function MenuGallery() {
  const track = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Extract<Board, { kind: "image" }> | null>(null);
  const list = boards.filter((b) => b.kind === "drawn" || !b.demoOnly || showPrices);

  const scroll = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  const show = (b: Extract<Board, { kind: "image" }>) => {
    setOpen(b);
    dialog.current?.showModal();
  };

  return (
    <div className="boards">
      <div className="boards__nav">
        <button type="button" className="round-btn" onClick={() => scroll(-1)}>
          <span aria-hidden="true">←</span>
          <span className="sr-only">Previous menus</span>
        </button>
        <button type="button" className="round-btn" onClick={() => scroll(1)}>
          <span aria-hidden="true">→</span>
          <span className="sr-only">More menus</span>
        </button>
      </div>

      <ul className="boards__track" ref={track} aria-label="Menu boards">
        {list.map((b, i) => (
          <li key={b.title} className={`board board--tilt${i % 3}`}>
            {b.kind === "image" ? (
              <button type="button" className="board__frame" onClick={() => show(b)}>
                <img src={b.src} alt={b.alt} width={b.w} height={b.h} loading="lazy" />
                <span className="sr-only">Open larger: {b.title}</span>
              </button>
            ) : (
              <Link href="/menu#past-specials" className={`board__frame board__drawn board__drawn--${b.tone}`}>
                <span className="board__drawn-title">{b.title}</span>
                {pastSpecials
                  .filter((c) => b.categoryIds.includes(c.id))
                  .map((c) => (
                    <span key={c.id} className="board__drawn-list">
                      {c.items.map((it) => (
                        <span key={it.id}>{it.name}</span>
                      ))}
                    </span>
                  ))}
                <span className="board__drawn-foot">Board photo coming soon · tap for the full list</span>
              </Link>
            )}
            <h3 className="board__title">{b.title}</h3>
            <p className="board__sub">{b.sub}</p>
          </li>
        ))}
      </ul>

      <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn--green btn--big boards__cta">
        <InstaIcon /> This month’s menu<span className="sr-only"> on Instagram (opens in a new tab)</span>
      </a>

      <dialog ref={dialog} className="lightbox" onClose={() => setOpen(null)} aria-label={open?.title ?? "Menu board"}>
        {open && (
          <>
            <img src={open.src} alt={open.alt} width={open.w} height={open.h} />
            <p className="lightbox__caption">
              <strong>{open.title}</strong> — {open.sub}
            </p>
          </>
        )}
        <form method="dialog">
          <button className="btn btn--pink lightbox__close" autoFocus>
            Close
          </button>
        </form>
      </dialog>
    </div>
  );
}

function InstaIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}
