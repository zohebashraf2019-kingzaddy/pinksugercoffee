import Link from "next/link";
import { site } from "@/site.config";
import { Checker, Star } from "./Decor";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Checker />
      <div className="site-footer__inner container">
        <div className="site-footer__brand">
          <img src="/images/logo.png" alt="Pink Sugar Coffee logo" width={96} height={96} loading="lazy" />
          <p>
            A pink floral coffee trailer on Prater Way in Sparks. New theme, new menu — follow along for
            updates.
          </p>
        </div>
        <div>
          <h2 className="site-footer__title">Visit</h2>
          <ul>
            <li>
              <a href={site.address.mapUrl} target="_blank" rel="noopener noreferrer">
                {site.address.line1}, {site.address.line2}
                <span className="sr-only"> (opens map in a new tab)</span>
              </a>
            </li>
            <li>
              <Link href="/menu">Menu</Link>
            </li>
            <li>
              <Link href="/menu#past-specials">Past specials</Link>
            </li>
            <li>
              <Link href="/mix">Mix Lab</Link>
            </li>
            <li>
              <Link href="/contact">Events &amp; contact</Link>
            </li>
            <li>
              <a href={site.cateringPhone.href}>Call {site.cateringPhone.display}</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="site-footer__title">Follow</h2>
          <ul>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                Instagram {site.instagramHandle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={site.tiktok} target="_blank" rel="noopener noreferrer">
                TikTok<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="site-footer__base container">
        <Star size={18} />
        <p>
          © {new Date().getFullYear()} {site.name} · Site by{" "}
          <a href="https://www.nexoradigital.live" target="_blank" rel="noopener noreferrer">
            Nexora Digital
          </a>
        </p>
      </div>
    </footer>
  );
}
