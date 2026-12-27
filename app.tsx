import React, { useEffect, useState } from "react";

export type Product = { name: string; kind: string; text: string; short: string; icon: string; web?: string; ios?: string; android?: string };

export const INTRO =
  "LeetCraft is an independent French studio for SaaS products, mobile apps and games, and cybersecurity.";

export const SERVICES = [
  { title: "SaaS", text: "Web platforms and online services, from the first idea to daily operation." },
  { title: "Mobile Apps & Games", text: "Apps and games for iPhone and Android, designed, built and published in-house." },
  { title: "Cybersecurity", text: "Secure design, protection and hardening for applications and infrastructure." },
];

export const PRODUCTS: Product[] = [
  {
    name: "Kleopatra", kind: "SaaS", icon: "/apps/kleopatra.jpg",
    text: "Encrypted password manager and PGP tools.", short: "Passwords and PGP",
    web: "https://kleopatra.app",
  },
  {
    name: "Top Z: Army Survival", kind: "Game", icon: "/apps/topz.jpg",
    text: "Lead your squad across the bridge against the zombies.", short: "Soldiers vs zombies",
    ios: "https://apps.apple.com/app/id6847925749",
  },
  {
    name: "Dogodoku", kind: "Puzzle game", icon: "/apps/dogodoku.jpg",
    text: "A calm logic puzzle full of dogs.", short: "Dog logic puzzle",
    ios: "https://apps.apple.com/app/id6835055284",
    android: "https://play.google.com/store/apps/details?id=com.dogodoku.app",
  },
  {
    name: "Klik AI", kind: "AI app", icon: "/apps/klik.jpg",
    text: "AI video generator for Android.", short: "AI video generator",
    web: "https://klik-ai.azerazer.app",
    android: "https://play.google.com/store/apps/details?id=com.leetcraft.klikai",
  },
  {
    name: "Aminoka", kind: "Social app", icon: "/apps/aminoka.jpg",
    text: "Communities for fans, with chats, wikis and characters.", short: "Fan communities",
    web: "https://aminoka.com",
    ios: "https://apps.apple.com/app/id6755978630",
    android: "https://play.google.com/store/apps/details?id=com.leetcraft.aminoka",
  },
];

/** The best link for this device, or null when the product does not exist on it. */
function linkFor(p: Product): { url: string; label: string } | null {
  if (/android/i.test(navigator.userAgent)) {
    if (p.android) return { url: p.android, label: "Install" };
    return p.web ? { url: p.web, label: "Open" } : null;
  }
  if (/iphone|ipad|ipod/i.test(navigator.userAgent) && p.ios) return { url: p.ios, label: "Install" };
  return { url: (p.web ?? p.ios)!, label: p.web ? "Open" : "Get" };
}

const Logo = () => (
  <svg className="logo" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
    {/* Minimalist diamond/rhombus with inner L shape */}
    <polygon points="50,5 95,50 50,95 5,50" />
    <polyline points="30,50 30,70 50,70" strokeLinecap="square" />
  </svg>
);

const Card = ({ p }: { p: Product }) => (
  <li className="card">
    <img src={p.icon} alt="" width="64" height="64" />
    <div>
      <h3>{p.name}</h3>
      <p className="kind">{p.kind}</p>
      <p>{p.text}</p>
      <p className="links">
        {p.web && <a href={p.web} aria-label={`${p.name}, website`}>Website</a>}
        {p.ios && <a href={p.ios} aria-label={`${p.name} on the App Store`}>App Store</a>}
        {p.android && <a href={p.android} aria-label={`${p.name} on Google Play`}>Google Play</a>}
      </p>
    </div>
  </li>
);

/** Small card anchored to the bottom of the screen that presents our products one after the other. */
const Anchor = () => {
  const [items] = useState(() => PRODUCTS.flatMap((p) => { const l = linkFor(p); return l ? [{ p, ...l }] : []; }));
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const [closed, setClosed] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShown(true), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!shown || closed || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % items.length), 6000);
    return () => clearTimeout(t);
  }, [i, shown, closed, paused]);

  if (!shown || closed) return null;
  const { p, url, label } = items[i]!;
  return (
    <aside
      className="anchor" aria-label="Our products"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
    >
      <a className="anchor-link" href={url} key={p.name}>
        <img src={p.icon} alt="" width="48" height="48" />
        <span className="anchor-text">
          <strong>{p.name.split(":")[0]}</strong>
          <span>{p.short}</span>
        </span>
        <span className="anchor-cta">{label}</span>
      </a>
      <button type="button" className="anchor-close" aria-label="Close" onClick={() => setClosed(true)}>
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" /></svg>
      </button>
    </aside>
  );
};

export const App = () => (
  <>
    <header className="top">
      <a href="/" className="brand" aria-label="LeetCraft, home"><Logo /> LeetCraft</a>
      <nav aria-label="Main">
        <a href="#portfolio">Portfolio</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>

    <div className="hero">
      <div>
        <h1>We design, build and run our own software.</h1>
        <p>{INTRO}</p>
        <p className="actions">
          <a href="#portfolio" className="button">See the portfolio</a>
          <a href="mailto:hello@leetcraft.net">Write to us</a>
        </p>
      </div>
      <svg className="mark" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.35" aria-hidden="true">
        <polygon points="50,1 99,50 50,99 1,50" pathLength="1" />
        <polyline points="28,50 28,72 50,72" pathLength="1" />
      </svg>
    </div>

    <main>
      <section className="services" aria-label="What we do">
        {SERVICES.map((s) => (
          <article key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </article>
        ))}
      </section>

      <section id="portfolio" aria-labelledby="products">
        <h2 id="products" className="section-title">Public portfolio</h2>
        <ul className="cards">
          {PRODUCTS.map((p) => <Card key={p.name} p={p} />)}
          <li className="card soon">
            <div>
              <h3>And more</h3>
              <p>This is only our public portfolio. We have other projects too, and more are coming.</p>
            </div>
          </li>
        </ul>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <h2 id="contact-title" className="section-title">Contact</h2>
        <a href="mailto:hello@leetcraft.net" className="contact-email">hello@leetcraft.net</a>
      </section>
    </main>

    <footer className="footer">
      <span>&copy; 2014-2026 LeetCraft 🇫🇷</span>
      <a href="/privacy">Privacy</a>
      <a href="/legal">Legal notice</a>
    </footer>

    <Anchor />
  </>
);
