import type { Metadata } from "next";
import MenuBoard from "@/components/MenuBoard";
import HighlightsBand from "@/components/HighlightsBand";
import { Flower, Star } from "@/components/Decor";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The Pink Sugar Coffee menu: espresso and lattes, matcha, Cereal Killer drinks, essentials, hot drinks, milk and cloud toppers — plus an archive of past specials.",
};

export default function MenuPage() {
  return (
    <>
      <section className="menu-hero">
        <div className="container menu-hero__inner">
          <Star size={34} className="float-a" style={{ position: "absolute", top: 8, right: "12%" }} />
          <Flower size={72} className="menu-hero__flower" />
          <p className="eyebrow">The menu</p>
          <h1 className="display">What’s your usual?</h1>
          <p className="lede">
            Every drink on the board, searchable. Specials change monthly — for what’s pouring today, check{" "}
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              {site.instagramHandle}
              <span className="sr-only"> on Instagram (opens in a new tab)</span>
            </a>
            .
          </p>
        </div>
      </section>
      <HighlightsBand />
      <div className="container menu-wrap">
        <MenuBoard />
      </div>
    </>
  );
}
