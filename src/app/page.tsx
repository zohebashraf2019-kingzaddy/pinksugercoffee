import Link from "next/link";
import { Checker, Flower, SpinBadge, Star } from "@/components/Decor";
import Reel from "@/components/Reel";
import { currentMenu, pastSpecials } from "@/data/menu";
import { site } from "@/site.config";

const pours = [
  { src: "/images/monday-blues.webp", alt: "Layered iced drink with a purple blueberry base and cream top in a Pink Sugar cup", caption: "blueberry, layered" },
  { src: "/images/matcha.webp", alt: "Iced matcha with a fluffy cloud topper and a pink straw", caption: "matcha, cloud on top" },
  { src: "/images/iced-latte.webp", alt: "Iced latte held in front of the illustrated girl on the pink trailer", caption: "iced, with foam" },
  { src: "/images/hot-cup.webp", alt: "Hot drink in a pink cup with a Pink Sugar Coffee sleeve", caption: "hot, and still pink" },
];

const tickerWords = currentMenu
  .flatMap((c) => c.items)
  .filter((i) => !i.needsConfirmation && i.description)
  .map((i) => i.name);

const themes = [
  { title: "Fall Selections", note: "Peach cobbler, apple and pumpkin" },
  { title: "Dear Santa", note: "Eggnog, peppermint and gingerbread" },
  { title: "Luke’s", note: "A diner-inspired drinks and food menu" },
  { title: "Snoopy’s Friendsgiving", note: "Pie lattes and a kids menu" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">
              {site.address.line1} · {site.address.line2}
            </p>
            <h1 className="display display--xl">
              Your local <span className="hl">caffeine</span> dealers
            </h1>
            <p className="lede">
              Espresso, matcha and cereal-milk drinks with house-made syrups and muddled fruit — poured from
              a pink floral trailer, with a brand-new themed menu every month.
            </p>
            <div className="hero__actions">
              <Link href="/menu" className="btn btn--green btn--big">
                View Menu
              </Link>
              <a href={site.instagram} className="btn btn--pink btn--big" target="_blank" rel="noopener noreferrer">
                This month on Instagram<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="hero__art">
            <div className="arch arch--hero">
              <img
                src="/images/trailer-side.webp"
                alt="The Pink Sugar Coffee trailer: pink, covered in big flowers, with its retro logo and an illustrated girl holding a drink"
                width={1000}
                height={750}
                fetchPriority="high"
              />
            </div>
            <p className="tag-caption">the real one ↑</p>
            <SpinBadge text="PINK SUGAR COFFEE ✦ SPARKS NV ✦ " />
            <Star size={44} className="float-a hero__star1" />
            <Star size={26} className="float-b hero__star2" />
            <Flower size={90} className="hero__flower" />
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker" aria-hidden="true">
        <Checker />
        <div className="ticker__track">
          {[0, 1].map((k) => (
            <div className="ticker__row" key={k}>
              {tickerWords.map((w) => (
                <span key={w + k}>
                  {w} <Star size={16} />
                </span>
              ))}
            </div>
          ))}
        </div>
        <Checker />
      </div>

      {/* WHAT WE POUR */}
      <section className="section" aria-labelledby="pour-title">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">What we pour</p>
            <h2 id="pour-title" className="display">
              Pretty drinks, <br />
              poured to order.
            </h2>
            <p className="lede">
              Six espresso drinks, matcha, the Cereal Killer lineup and the essentials — plus milks and
              cloud toppers to make it yours.
            </p>
          </div>
          <ul className="pour-grid">
            {pours.map((p, i) => (
              <li key={p.src} className={`pour pour--${i}`}>
                <div className="arch">
                  <img src={p.src} alt={p.alt} width={1050} height={1400} loading="lazy" />
                </div>
                <p className="tag-caption">{p.caption}</p>
              </li>
            ))}
          </ul>
          <div className="center">
            <Link href="/menu" className="btn btn--green btn--big">
              See the full menu
            </Link>
          </div>
        </div>
      </section>

      {/* REELS */}
      <section className="section section--pink" aria-labelledby="reels-title">
        <Checker />
        <div className="container">
          <div className="section__head section__head--light">
            <p className="eyebrow">Behind the window</p>
            <h2 id="reels-title" className="display">
              Grind, shake, pour, repeat.
            </h2>
          </div>
          <div className="reels">
            <Reel src="/video/banana-latte.mp4" poster="/video/banana-latte.jpg" caption="Banana latte, start to finish" />
            <Reel src="/video/rib-cookoff.mp4" poster="/video/rib-cookoff.jpg" caption="Pulling up to the Rib Cook-Off" />
            <Reel src="/video/event-diaries.mp4" poster="/video/event-diaries.jpg" caption="September diaries: Rib Cook-Off & Balloon Race" />
            <Reel src="/video/dear-santa.mp4" poster="/video/dear-santa.jpg" caption="The Dear Santa menu drop" />
          </div>
        </div>
        <Checker />
      </section>

      {/* THEMES */}
      <section className="section" id="themes" aria-labelledby="themes-title">
        <div className="container themes">
          <div className="section__head">
            <p className="eyebrow">A new menu every month</p>
            <h2 id="themes-title" className="display">
              The trailer changes its outfit.
            </h2>
            <p className="lede">
              Once a month the truck gets a new theme and a new specials board. Instagram is where each one
              drops first — the old ones live in the menu archive.
            </p>
            <div className="hero__actions">
              <a href={site.instagram} className="btn btn--pink" target="_blank" rel="noopener noreferrer">
                Follow for the next theme<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <Link href="/menu#past-specials" className="btn btn--ghost">
                Browse past specials ({pastSpecials.length} boards)
              </Link>
            </div>
          </div>
          <ol className="theme-cards">
            {themes.map((t, i) => (
              <li key={t.title} className={`theme-card theme-card--${i}`}>
                <span className="theme-card__label">Past special</span>
                <h3>{t.title}</h3>
                <p>{t.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* STORY */}
      <section className="section section--cream2" aria-labelledby="story-title">
        <div className="container story">
          <div className="story__photos">
            <div className="polaroid polaroid--a">
              <img src="/images/trailer-window.webp" alt="A customer ordering at the open window of the pink trailer" width={1050} height={1400} loading="lazy" />
            </div>
            <div className="polaroid polaroid--b">
              <img src="/images/bear-jar.webp" alt="Iced coffee in a bear-shaped jar with a pink piggy topper on the trailer counter" width={1050} height={1400} loading="lazy" />
            </div>
          </div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2 id="story-title" className="display">
              Two cousins, <br />
              one pink trailer.
            </h2>
            <p>
              Pink Sugar Coffee is run by cousins Yajaira and Valerie Valenzuela. The trailer opened on
              Prater Way in July 2025, right next to El Cantarito and Tipsy Bar &amp; Lounge — and became a
              spot people come back to for the drinks, the photos and whatever the month’s theme turns out
              to be.
            </p>
            <p>
              Banana Dream is the flavor they’re best known for, and it’s still on the board — as a latte
              and as a matcha.
            </p>
          </div>
        </div>
      </section>

      {/* VISIT + CATERING */}
      <section className="section" aria-label="Visit and catering">
        <div className="container visit">
          <div className="visit__card" id="visit">
            <Star size={36} className="visit__star" />
            <p className="eyebrow">Come say hi</p>
            <h2 className="display display--md">Find the trailer</h2>
            <p className="visit__addr">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
            <p>Hours shift with the seasons and events, so check Instagram before you head over.</p>
            <div className="hero__actions">
              <a href={site.address.mapUrl} className="btn btn--green" target="_blank" rel="noopener noreferrer">
                Get directions<span className="sr-only"> (opens map in a new tab)</span>
              </a>
              <a href={site.instagram} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
                Today’s updates<span className="sr-only"> (opens Instagram in a new tab)</span>
              </a>
            </div>
          </div>
          <div className="visit__card visit__card--pink" id="catering">
            <Flower size={70} className="visit__flower" />
            <p className="eyebrow">We cater</p>
            <h2 className="display display--md">Pink Sugar at your event</h2>
            <p>
              You may have spotted us at the Rib Cook-Off or the Great Reno Balloon Race. To ask about your
              party, shower or work event, give us a call.
            </p>
            <div className="hero__actions">
              <a href={site.cateringPhone.href} className="btn btn--green">
                Call {site.cateringPhone.display}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
