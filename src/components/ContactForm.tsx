"use client";

import { useEffect, useRef, useState } from "react";
import {
  drinkInterests,
  inquiryTypes,
  isEventInquiry,
  validate,
  venueTypes,
  type ContactPayload,
} from "@/lib/contact";
import { site } from "@/site.config";
import { Star } from "./Decor";

const empty: ContactPayload = {
  name: "",
  email: "",
  phone: "",
  preferredContact: "Email",
  inquiry: "",
  eventDate: "",
  startTime: "",
  hours: "",
  guests: "",
  location: "",
  venue: "",
  power: "",
  parking: "",
  drinks: [],
  budget: "",
  heardFrom: "",
  message: "",
  company: "",
};

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [data, setData] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const today = new Date().toISOString().slice(0, 10);

  // /contact?type=event preselects the inquiry
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (t && inquiryTypes.some((x) => x.id === t)) setData((d) => ({ ...d, inquiry: t }));
  }, []);

  const set = (k: keyof ContactPayload, v: string) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };
  const toggleDrink = (d: string) =>
    setData((x) => ({ ...x, drinks: x.drinks.includes(d) ? x.drinks.filter((y) => y !== d) : [...x.drinks, d] }));

  const isEvent = isEventInquiry(data.inquiry);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = isEvent
      ? data
      : { ...data, eventDate: "", startTime: "", hours: "", guests: "", location: "", venue: "", power: "", parking: "", budget: "" };
    const found = Object.fromEntries(Object.entries(validate(payload)).filter(([, v]) => v));
    setErrors(found);
    if (Object.keys(found).length) {
      setTimeout(() => summaryRef.current?.focus(), 0);
      return;
    }
    setStatus("sending");
    setServerMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        setTimeout(() => doneRef.current?.focus(), 0);
      } else {
        if (json.errors) setErrors(json.errors);
        setServerMsg(json.error || "Something went wrong.");
        setStatus("error");
      }
    } catch {
      setServerMsg("You seem to be offline.");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="form-done" tabIndex={-1} ref={doneRef}>
        <Star size={46} />
        <h2 className="display display--md">Request sent!</h2>
        <p>
          Thanks, {data.name.split(" ")[0]}. Your request went to the Pink Sugar team, and they’ll reply to{" "}
          <strong>{data.email}</strong>. Sending this doesn’t book a date — the team will confirm details with you.
        </p>
        <button type="button" className="btn btn--ghost" onClick={() => { setData(empty); setStatus("idle"); }}>
          Send another request
        </button>
      </div>
    );
  }

  const errorList = Object.entries(errors).filter(([, v]) => v);
  const fieldProps = (k: keyof ContactPayload) => ({
    id: `f-${k}`,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });
  const Err = ({ k }: { k: string }) =>
    errors[k] ? (
      <p className="field__error" id={`e-${k}`}>
        {errors[k]}
      </p>
    ) : null;

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      {errorList.length > 0 && (
        <div className="form-errors" role="alert" tabIndex={-1} ref={summaryRef}>
          <p>
            <strong>Almost there — please fix {errorList.length === 1 ? "this" : "these"}:</strong>
          </p>
          <ul>
            {errorList.map(([k, v]) => (
              <li key={k}>
                <a href={`#f-${k}`}>{v}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* honeypot */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" tabIndex={-1} autoComplete="off" value={data.company} onChange={(e) => set("company", e.target.value)} />
      </div>

      <fieldset className="form-card">
        <legend>
          <span className="step__n" aria-hidden="true">1</span> About you
        </legend>
        <div className="grid2">
          <div className="field">
            <label htmlFor="f-name">Name <span className="req">(required)</span></label>
            <input {...fieldProps("name")} autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} />
            <Err k="name" />
          </div>
          <div className="field">
            <label htmlFor="f-email">Email <span className="req">(required)</span></label>
            <input {...fieldProps("email")} type="email" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} />
            <Err k="email" />
          </div>
          <div className="field">
            <label htmlFor="f-phone">Phone</label>
            <input {...fieldProps("phone")} type="tel" autoComplete="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} />
            <Err k="phone" />
          </div>
          <div className="field">
            <label htmlFor="f-preferredContact">Best way to reach you</label>
            <select {...fieldProps("preferredContact")} value={data.preferredContact} onChange={(e) => set("preferredContact", e.target.value)}>
              <option>Email</option>
              <option>Phone call</option>
              <option>Text</option>
            </select>
          </div>
        </div>
      </fieldset>

      <fieldset className="form-card" aria-describedby={errors.inquiry ? "e-inquiry" : undefined}>
        <legend>
          <span className="step__n" aria-hidden="true">2</span> What’s this about? <span className="req">(required)</span>
        </legend>
        <div className="opts" id="f-inquiry" tabIndex={-1}>
          {inquiryTypes.map((t) => (
            <label key={t.id} className="opt">
              <input type="radio" name="inquiry" value={t.id} checked={data.inquiry === t.id} onChange={() => set("inquiry", t.id)} />
              <span>{t.label}</span>
            </label>
          ))}
        </div>
        <Err k="inquiry" />
      </fieldset>

      {isEvent && (
        <fieldset className="form-card form-card--pink">
          <legend>
            <span className="step__n" aria-hidden="true">3</span> Event details
          </legend>
          <p className="form-hint">Best guesses are fine — you can sort out the details together later.</p>
          <div className="grid2">
            <div className="field">
              <label htmlFor="f-eventDate">Event date <span className="req">(required)</span></label>
              <input {...fieldProps("eventDate")} type="date" min={today} value={data.eventDate} onChange={(e) => set("eventDate", e.target.value)} />
              <Err k="eventDate" />
            </div>
            <div className="field">
              <label htmlFor="f-startTime">Start time</label>
              <input {...fieldProps("startTime")} type="time" value={data.startTime} onChange={(e) => set("startTime", e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="f-hours">How long should drinks be served?</label>
              <select {...fieldProps("hours")} value={data.hours} onChange={(e) => set("hours", e.target.value)}>
                <option value="">Choose…</option>
                <option>1 hour</option>
                <option>2 hours</option>
                <option>3 hours</option>
                <option>4+ hours</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-guests">Guest count <span className="req">(required)</span></label>
              <input {...fieldProps("guests")} inputMode="numeric" placeholder="e.g. 75" value={data.guests} onChange={(e) => set("guests", e.target.value)} />
              <Err k="guests" />
            </div>
            <div className="field field--wide">
              <label htmlFor="f-location">Event address or city <span className="req">(required)</span></label>
              <input {...fieldProps("location")} autoComplete="street-address" placeholder="Venue name, address or city" value={data.location} onChange={(e) => set("location", e.target.value)} />
              <Err k="location" />
            </div>
            <div className="field">
              <label htmlFor="f-venue">Setting</label>
              <select {...fieldProps("venue")} value={data.venue} onChange={(e) => set("venue", e.target.value)}>
                <option value="">Choose…</option>
                {venueTypes.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-parking">Room to park a trailer or van?</label>
              <select {...fieldProps("parking")} value={data.parking} onChange={(e) => set("parking", e.target.value)}>
                <option value="">Choose…</option>
                <option>Yes</option>
                <option>No</option>
                <option>Not sure</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-power">Power outlet nearby?</label>
              <select {...fieldProps("power")} value={data.power} onChange={(e) => set("power", e.target.value)}>
                <option value="">Choose…</option>
                <option>Yes</option>
                <option>No</option>
                <option>Not sure</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-budget">Budget (optional)</label>
              <input {...fieldProps("budget")} placeholder="A range is fine" value={data.budget} onChange={(e) => set("budget", e.target.value)} />
            </div>
          </div>

          <fieldset className="subfield">
            <legend>What drinks are you dreaming of?</legend>
            <div className="opts">
              {drinkInterests.map((d) => (
                <label key={d} className="opt">
                  <input type="checkbox" checked={data.drinks.includes(d)} onChange={() => toggleDrink(d)} />
                  <span>{d}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </fieldset>
      )}

      <fieldset className="form-card">
        <legend>
          <span className="step__n" aria-hidden="true">{isEvent ? 4 : 3}</span> Your message
        </legend>
        <div className="field">
          <label htmlFor="f-message">
            {isEvent ? "Tell them about the event — theme, vibe, anything special" : "How can they help?"}{" "}
            <span className="req">(required)</span>
          </label>
          <textarea {...fieldProps("message")} rows={6} value={data.message} onChange={(e) => set("message", e.target.value)} />
          <Err k="message" />
        </div>
        <div className="field">
          <label htmlFor="f-heardFrom">How did you hear about Pink Sugar? (optional)</label>
          <select {...fieldProps("heardFrom")} value={data.heardFrom} onChange={(e) => set("heardFrom", e.target.value)}>
            <option value="">Choose…</option>
            <option>Instagram</option>
            <option>TikTok</option>
            <option>Saw the trailer</option>
            <option>At an event</option>
            <option>A friend</option>
            <option>Google</option>
            <option>Other</option>
          </select>
        </div>
      </fieldset>

      {status === "error" && (
        <div className="form-errors" role="alert">
          <p>
            <strong>{serverMsg}</strong> Your answers are still here. You can try again, or reach the team directly:
            call <a href={site.cateringPhone.href}>{site.cateringPhone.display}</a> or DM{" "}
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              {site.instagramHandle}
            </a>
            .
          </p>
        </div>
      )}

      <div className="form-submit">
        <button type="submit" className="btn btn--green btn--big" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send request"}
        </button>
        <p className="form-hint">This sends a request; it doesn’t book a date. The team will reply to confirm.</p>
      </div>
    </form>
  );
}
