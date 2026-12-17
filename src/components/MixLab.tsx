"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  MAX_FLAVORS,
  bases,
  byId,
  crunches,
  defaultMix,
  flavors,
  milks,
  signatures,
  temps,
  toppers,
  type Mix,
  type Option,
} from "@/data/mixer";

/* ---------- helpers ---------- */

const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function blend(a: string, b: string, t: number): string {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
}

function encode(m: Mix): string {
  return `b=${m.base}&f=${m.flavors.join(",")}&m=${m.milk}&t=${m.topper}&c=${m.crunch}&h=${m.temp}`;
}

function decode(hash: string): Mix | null {
  const q = new URLSearchParams(hash.replace(/^#/, ""));
  const ok = (list: Option[], v: string | null) => (v && byId(list, v) ? v : null);
  const base = ok(bases, q.get("b"));
  if (!base) return null;
  const f = (q.get("f") || "")
    .split(",")
    .filter((id) => byId(flavors, id))
    .slice(0, MAX_FLAVORS);
  return {
    base,
    flavors: f,
    milk: ok(milks, q.get("m")) ?? defaultMix.milk,
    topper: ok(toppers, q.get("t")) ?? "none",
    crunch: ok(crunches, q.get("c")) ?? "none",
    temp: ok(temps, q.get("h")) ?? "iced",
  };
}

function findSignature(m: Mix) {
  let best: (typeof signatures)[number] | null = null;
  let bestScore = 0;
  for (const s of signatures) {
    const n = s.needs;
    const okay =
      (!n.base || n.base === m.base) &&
      (!n.milk || n.milk === m.milk) &&
      (!n.topper || n.topper === m.topper) &&
      (!n.crunch || n.crunch === m.crunch) &&
      (!n.temp || n.temp === m.temp) &&
      (n.flavors ?? []).every((f) => m.flavors.includes(f));
    const score = Object.keys(n).length + (n.flavors?.length ?? 0);
    if (okay && score > bestScore) {
      best = s;
      bestScore = score;
    }
  }
  return best;
}

function nameFor(m: Mix): string {
  const base = byId(bases, m.base)!;
  const fl = m.flavors.map((id) => byId(flavors, id)!.word);
  const crunch = byId(crunches, m.crunch)!;
  const topper = byId(toppers, m.topper)!;
  const parts = [m.temp === "hot" ? "Hot" : "", crunch.word, ...fl, base.word].filter(Boolean);
  let name = parts.join(" ");
  if (crunch.id === "cocoa-puffs") name = name.replace("Puff ", "") + " Crunch";
  if (topper.word) name += ` with a ${topper.word}`;
  return name;
}

function describe(m: Mix): string {
  const list = (xs: string[]) =>
    xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
  const base = byId(bases, m.base)!.label.toLowerCase();
  const adds = [
    ...m.flavors.map((id) => byId(flavors, id)!.label.toLowerCase()),
    m.milk !== "none" ? byId(milks, m.milk)!.label.replace(/^(\w)/, (c) => c.toLowerCase()) : "",
    m.topper !== "none" ? byId(toppers, m.topper)!.label.toLowerCase() : "",
    m.crunch !== "none" ? byId(crunches, m.crunch)!.label : "",
  ].filter(Boolean);
  const start = `${m.temp === "hot" ? "Hot" : "Iced"} ${base}`;
  return adds.length ? `${start} with ${list(adds)}.` : `${start}, nothing else.`;
}

function randomMix(): Mix {
  const flavorCount = pick([0, 1, 1, 2, 2]);
  return {
    base: pick(bases).id,
    flavors: shuffle(flavors).slice(0, flavorCount).map((f) => f.id),
    milk: pick(milks).id,
    topper: pick(toppers).id,
    crunch: Math.random() < 0.3 ? pick(crunches.slice(1)).id : "none",
    temp: Math.random() < 0.75 ? "iced" : "hot",
  };
}

/* ---------- component ---------- */

export default function MixLab() {
  const [mix, setMix] = useState<Mix>(defaultMix);
  const [copied, setCopied] = useState("");
  const [shake, setShake] = useState(0);
  const ready = useRef(false);

  useEffect(() => {
    const load = () => {
      const fromHash = decode(window.location.hash);
      if (fromHash && encode(fromHash) !== window.location.hash.slice(1)) return setMix(fromHash);
      if (fromHash) setMix((m) => (encode(m) === encode(fromHash) ? m : fromHash));
    };
    load();
    ready.current = true;
    window.addEventListener("hashchange", load);
    return () => window.removeEventListener("hashchange", load);
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    window.history.replaceState(null, "", "#" + encode(mix));
    setCopied("");
  }, [mix]);

  const set = <K extends keyof Mix>(key: K, value: Mix[K]) => setMix((m) => ({ ...m, [key]: value }));
  const toggleFlavor = (id: string) =>
    setMix((m) => {
      if (m.flavors.includes(id)) return { ...m, flavors: m.flavors.filter((f) => f !== id) };
      if (m.flavors.length >= MAX_FLAVORS) return m;
      return { ...m, flavors: [...m.flavors, id] };
    });

  const surprise = () => {
    setMix(randomMix());
    setShake((s) => s + 1);
  };
  const surpriseFavorite = () => {
    const s = pick(signatures.filter((x) => findSignature(mix)?.name !== x.name));
    setMix({ ...s.preset });
    setShake((n) => n + 1);
  };

  const name = useMemo(() => nameFor(mix), [mix]);
  const description = useMemo(() => describe(mix), [mix]);
  const signature = useMemo(() => findSignature(mix), [mix]);

  const copy = async () => {
    const text = `My Pink Sugar Mix Lab drink: ${name} — ${description} ${window.location.href}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied("Copied! Paste it in your DMs or show it at the window.");
    } catch {
      setCopied("Couldn’t copy automatically — take a screenshot instead.");
    }
  };

  return (
    <div className="mixlab">
      <div className="mixlab__stage">
        <div className="mixlab__stage-sticky">
          <Cup mix={mix} shakeKey={shake} label={`${name}. ${description}`} />
          <div className="mixlab__readout" aria-live="polite">
            <p className="eyebrow">Your drink</p>
            <h2 className="mixlab__name">{name}</h2>
            <p className="mixlab__desc">{description}</p>
            {signature && (
              <p className="mixlab__match">
                ★ Close to our <strong>{signature.name}</strong>{" "}
                <span>({signature.where})</span>
              </p>
            )}
          </div>
          <div className="mixlab__actions">
            <button type="button" className="btn btn--pink btn--big" onClick={surprise}>
              ✦ Surprise me
            </button>
            <button type="button" className="btn btn--ghost" onClick={surpriseFavorite}>
              Surprise me with a menu favorite
            </button>
            <button type="button" className="btn btn--green" onClick={copy}>
              Copy my mix
            </button>
          </div>
          <p className="mixlab__copied" role="status">
            {copied}
          </p>
        </div>
      </div>

      <form className="mixlab__controls" onSubmit={(e) => e.preventDefault()} aria-label="Build your drink">
        <Step n={1} title="Hot or iced?">
          <Radios name="temp" options={temps} value={mix.temp} onChange={(v) => set("temp", v)} />
        </Step>
        <Step n={2} title="Pick a base">
          <Radios name="base" options={bases} value={mix.base} onChange={(v) => set("base", v)} swatch />
        </Step>
        <Step n={3} title="Add flavor" hint={`Pick up to ${MAX_FLAVORS}. (${mix.flavors.length}/${MAX_FLAVORS})`}>
          <div className="opts">
            {flavors.map((o) => {
              const checked = mix.flavors.includes(o.id);
              const disabled = !checked && mix.flavors.length >= MAX_FLAVORS;
              return (
                <label key={o.id} className={`opt${disabled ? " opt--disabled" : ""}`}>
                  <input type="checkbox" checked={checked} disabled={disabled} onChange={() => toggleFlavor(o.id)} />
                  <span>
                    <i className="swatch" style={{ background: o.color }} aria-hidden="true" />
                    {o.label}
                  </span>
                </label>
              );
            })}
          </div>
        </Step>
        <Step n={4} title="Choose your milk">
          <Radios name="milk" options={milks} value={mix.milk} onChange={(v) => set("milk", v)} swatch />
        </Step>
        <Step n={5} title="Cloud topper">
          <Radios name="topper" options={toppers} value={mix.topper} onChange={(v) => set("topper", v)} swatch />
        </Step>
        <Step n={6} title="Cereal crunch?">
          <Radios name="crunch" options={crunches} value={mix.crunch} onChange={(v) => set("crunch", v)} />
        </Step>
        <p className="mixlab__fine">
          Just for fun — the Mix Lab isn’t an order form, and not every combo is on the board every day.
          Show your mix at the window and the crew will tell you what they can make. See the real{" "}
          <Link href="/menu">menu</Link>.
        </p>
      </form>
    </div>
  );
}

function Step({ n, title, hint, children }: { n: number; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="step">
      <legend>
        <span className="step__n" aria-hidden="true">
          {n}
        </span>
        {title}
      </legend>
      {hint && <p className="step__hint">{hint}</p>}
      {children}
    </fieldset>
  );
}

function Radios({
  name,
  options,
  value,
  onChange,
  swatch,
}: {
  name: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  swatch?: boolean;
}) {
  return (
    <div className="opts">
      {options.map((o) => (
        <label key={o.id} className="opt">
          <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
          <span>
            {swatch && (
              <i
                className={`swatch${o.color ? "" : " swatch--none"}`}
                style={o.color ? { background: o.color } : undefined}
                aria-hidden="true"
              />
            )}
            {o.label}
          </span>
        </label>
      ))}
    </div>
  );
}

/* ---------- the cup ---------- */

const CEREAL_COLORS: Record<string, string[]> = {
  "lucky-charms": ["#f7a8c8", "#f7da6e", "#8ec5ff", "#9bd48a", "#f4e7c4", "#c9a7f0"],
  "cocoa-puffs": ["#4a2a1a", "#5a3420", "#3b2014"],
};
const DOTS = [
  [12, 30], [24, 55], [38, 20], [50, 60], [62, 28], [74, 52], [86, 34], [30, 80], [58, 84], [80, 76], [44, 40], [68, 70],
];

function Cup({ mix, shakeKey, label }: { mix: Mix; shakeKey: number; label: string }) {
  const base = byId(bases, mix.base)!;
  const milk = byId(milks, mix.milk)!;
  const topper = byId(toppers, mix.topper)!;
  const body = milk.color ? blend(base.color, milk.color, mix.base === "matcha" ? 0.35 : 0.5) : base.color;
  const flavorLayers = mix.flavors.map((id) => byId(flavors, id)!);
  const foamH = topper.color ? 17 : 0;
  const flavorH = 13;
  const iced = mix.temp === "iced";

  return (
    <div className={`cup-wrap ${iced ? "is-iced" : "is-hot"}`} role="img" aria-label={`Illustration: ${label}`}>
      <div className="cup-shake" key={shakeKey}>
        {iced ? <div className="cup-lid" /> : <div className="cup-steam"><i /><i /><i /></div>}
        {iced && <div className="cup-straw" />}
        <div className="cup">
          <div className="cup__liquid">
            {topper.color && (
              <div className="layer layer--foam" style={{ height: `${foamH}%`, background: topper.color }}>
                {mix.crunch !== "none" &&
                  DOTS.map(([x, y], i) => {
                    const colors = CEREAL_COLORS[mix.crunch];
                    return (
                      <span key={i} className="cereal" style={{ left: `${x}%`, top: `${y * 0.6}%`, background: colors[i % colors.length] }} />
                    );
                  })}
              </div>
            )}
            {!topper.color && mix.crunch !== "none" && (
              <div className="layer layer--float">
                {DOTS.slice(0, 8).map(([x], i) => {
                  const colors = CEREAL_COLORS[mix.crunch];
                  return <span key={i} className="cereal" style={{ left: `${x}%`, top: `${(i % 3) * 20}%`, background: colors[i % colors.length] }} />;
                })}
              </div>
            )}
            <div
              className="layer layer--body"
              style={{ flexGrow: 1, background: `linear-gradient(to bottom, ${body} 0%, ${blend(body, base.color, 0.45)} 100%)` }}
            />
            {flavorLayers.map((f) => (
              <div key={f.id} className="layer layer--syrup" style={{ height: `${flavorH}%`, background: f.color }} />
            ))}
          </div>
          {iced && (
            <div className="ice" aria-hidden="true">
              <i style={{ left: "18%", top: "30%" }} />
              <i style={{ left: "52%", top: "24%", transform: "rotate(18deg)" }} />
              <i style={{ left: "34%", top: "46%", transform: "rotate(-14deg)" }} />
            </div>
          )}
          <div className="cup__logo" aria-hidden="true">
            <img src="/images/logo.png" alt="" width={70} height={70} />
          </div>
        </div>
      </div>
    </div>
  );
}
