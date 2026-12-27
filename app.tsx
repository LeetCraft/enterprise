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
  {
    name: "Top Z: Army Survival", kind: "Game", icon: "/apps/topz.jpg",
    text: "Lead your squad across the bridge against the zombies.", short: "Soldiers vs zombies",
    ios: "https://apps.apple.com/app/id6847925749",
  },
  {
    name: "Kleopatra", kind: "SaaS", icon: "/apps/kleopatra.jpg",
    text: "Encrypted password manager and PGP tools.", short: "Passwords and PGP",
    web: "https://kleopatra.app",
  },
  {
    name: "Klik AI", kind: "AI app", icon: "/apps/klik.jpg",
    text: "AI video generator for Android.", short: "AI video generator",
    web: "https://klik-ai.azerazer.app",
    android: "https://play.google.com/store/apps/details?id=com.leetcraft.klikai",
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

const ICONS = {
  apple: <path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />,
  play: <path fill="currentColor" d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />,
  web: <path fill="none" stroke="currentColor" strokeWidth="1.8" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M2 12h20M12 2c5.5 5.5 5.5 14.5 0 20M12 2c-5.5 5.5-5.5 14.5 0 20" />,
};

/** Small store badge: logo and name, or the logo alone in a round button. */
const Badge = ({ href, icon, label, title, compact }: { href: string; icon: keyof typeof ICONS; label: string; title: string; compact?: boolean }) => (
  <a className={`badge badge-${icon}${compact ? " compact" : ""}`} href={href} aria-label={title} title={compact ? label : undefined}>
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">{ICONS[icon]}</svg>
    {!compact && label}
  </a>
);

const Card = ({ p }: { p: Product }) => (
  <li className="card">
    <img src={p.icon} alt="" width="64" height="64" />
    <div>
      <h3>{p.name}</h3>
      <p className="kind">{p.kind}</p>
      <p>{p.text}</p>
    </div>
    <p className="links">
      {p.ios && <Badge href={p.ios} icon="apple" label="App Store" title={`${p.name} on the App Store`} />}
      {p.android && <Badge href={p.android} icon="play" label="Google Play" title={`${p.name} on Google Play`} />}
      {p.web && <Badge href={p.web} icon="web" label="Website" title={`${p.name}, website`} compact={!!(p.ios && p.android)} />}
    </p>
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
