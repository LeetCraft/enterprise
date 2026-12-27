import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

type Product = { name: string; kind: string; text: string; short: string; icon: string; web?: string; ios?: string; android?: string };

const SERVICES = [
  { title: "SaaS", text: "Web platforms and online services, from the first idea to daily operation." },
  { title: "Mobile Apps & Games", text: "Apps and games for iPhone and Android, designed, built and published in-house." },
  { title: "Cybersecurity", text: "Secure design, protection and hardening for applications and infrastructure." },
];

const PRODUCTS: Product[] = [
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
  <svg className="logo" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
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

const App = () => (
  <>
    <header className="hero">
      <Logo />
      <h1 className="title">LeetCraft</h1>
      <p className="tagline">
        <span>SaaS</span> <span>Mobile Apps &amp; Games</span> <span>Cybersecurity</span>
      </p>
    </header>

    <main>
      <section className="services" aria-label="What we do">
        {SERVICES.map((s) => (
          <article key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </article>
        ))}
      </section>

      <section aria-labelledby="products">
        <h2 id="products" className="section-title">Our products</h2>
        <ul className="cards">
          {PRODUCTS.map((p) => <Card key={p.name} p={p} />)}
          {["01", "02", "03"].map((n) => (
            <li className="card" key={n}>
              <span className="stealth-icon" aria-hidden="true">
                <svg viewBox="0 0 100 100"><polygon points="50,20 80,50 50,80 20,50" /></svg>
              </span>
              <div>
                <h3>Stealth {n}</h3>
                <p className="kind">Web</p>
                <p>In private development.</p>
              </div>
            </li>
          ))}
          <li className="card soon">
            <div>
              <h3>More coming</h3>
              <p>New apps, games and tools are in the works.</p>
            </div>
          </li>
        </ul>
      </section>

      <section className="contact" aria-labelledby="contact">
        <h2 id="contact" className="section-title">Contact</h2>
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

createRoot(document.getElementById("root")!).render(<App />);
