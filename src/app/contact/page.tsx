import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Checker, Flower, Star } from "@/components/Decor";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Events & Contact",
  description:
    "Request Pink Sugar Coffee for your event, party or pop-up, or send the team a question. Sparks, NV.",
};

export default function ContactPage() {
  return (
    <>
      <section className="menu-hero">
        <div className="container menu-hero__inner">
          <Star size={34} className="float-a" style={{ position: "absolute", top: 8, right: "12%" }} />
          <Flower size={72} className="menu-hero__flower" />
          <p className="eyebrow">Events & contact</p>
          <h1 className="display">Let’s plan something sweet.</h1>
          <p className="lede">
            Birthdays, showers, work events, pop-ups — or just a question. Fill in what you know and the
            Pink Sugar team will get back to you.
          </p>
        </div>
        <Checker />
      </section>

      <div className="container contact-layout">
        <ContactForm />
        <aside className="contact-aside" aria-label="Other ways to reach Pink Sugar">
          <div className="visit__card visit__card--pink">
            <p className="eyebrow">Rather talk?</p>
            <h2 className="display display--md">Call or DM</h2>
            <p>
              <a className="contact-big" href={site.cateringPhone.href}>{site.cateringPhone.display}</a>
            </p>
            <p>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                {site.instagramHandle}<span className="sr-only"> on Instagram (opens in a new tab)</span>
              </a>
            </p>
          </div>
          <div className="visit__card">
            <p className="eyebrow">The trailer</p>
            <p className="visit__addr">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
            <p>Hours shift with the seasons and events — Instagram has the latest.</p>
          </div>
          <div className="visit__card tip-card">
            <h2 className="tip-card__title">Helpful to know when you ask</h2>
            <ul>
              <li>Date and start time</li>
              <li>About how many guests</li>
              <li>Where it is, and if there’s room to park a trailer or van</li>
              <li>Any theme you’re going for</li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
