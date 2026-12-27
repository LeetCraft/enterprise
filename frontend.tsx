import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const SERVICES = [
  { title: "SaaS", text: "Web platforms and online services, from the first idea to daily operation." },
  { title: "Mobile Apps & Games", text: "Apps and games for iPhone and Android, designed, built and published in-house." },
  { title: "Cybersecurity", text: "Secure design, protection and hardening for applications and infrastructure." },
];

const APPS = [
  { name: "Top Z: Army Survival", kind: "Game", icon: "/apps/topz.jpg", url: "https://apps.apple.com/app/id6847925749" },
  { name: "Dogodoku", kind: "Puzzle game", icon: "/apps/dogodoku.jpg", url: "https://apps.apple.com/app/id6835055284" },
  { name: "Aminoka", kind: "Social app", icon: "/apps/aminoka.jpg", url: "https://aminoka.com" },
];

const Logo = () => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
    {/* Minimalist diamond/rhombus with inner L shape */}
    <polygon points="50,5 95,50 50,95 5,50" />
    <polyline points="30,50 30,70 50,70" strokeLinecap="square" />
  </svg>
);

const App = () => (
  <>
    <header className="hero">
      <div className="logo"><Logo /></div>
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

      <section aria-labelledby="apps">
        <h2 id="apps" className="section-title">Our apps and games</h2>
        <div className="apps">
          {APPS.map((a) => (
            <a key={a.name} href={a.url} className="app">
              <img src={a.icon} alt="" width="72" height="72" />
              <span className="app-name">{a.name}</span>
              <span className="app-kind">{a.kind}</span>
            </a>
          ))}
        </div>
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
  </>
);

createRoot(document.getElementById("root")!).render(<App />);
