// Builds docs/: bundles the page, writes its HTML into index.html so that search engines and AI
// crawlers can read it without running JavaScript, then generates robots.txt, sitemap.xml and llms.txt.
import React from "react";
import { $ } from "bun";
import { renderToString } from "react-dom/server";
import { App, INTRO, PRODUCTS, SERVICES } from "./app";

const SITE = "https://leetcraft.net";
const EMAIL = "hello@leetcraft.net";

await $`rm -f docs/index-*`.nothrow();
await $`bun build ./index.html --outdir ./docs --minify --define ${'process.env.NODE_ENV="production"'} --external ${"/fonts/*"}`;

const links = (p: (typeof PRODUCTS)[number]) =>
  [["Website", p.web], ["App Store", p.ios], ["Google Play", p.android]].filter((l): l is [string, string] => !!l[1]);

const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": `${SITE}/#organization`, name: "LeetCraft", url: `${SITE}/`,
      logo: `${SITE}/logo.png`, email: EMAIL, description: INTRO,
      address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
      knowsAbout: SERVICES.map((s) => s.title),
    },
    { "@type": "WebSite", "@id": `${SITE}/#website`, name: "LeetCraft", url: `${SITE}/`, inLanguage: "en", publisher: { "@id": `${SITE}/#organization` } },
    {
      "@type": "ItemList", name: "LeetCraft public portfolio",
      itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, description: p.text, url: links(p)[0]![1] })),
    },
  ],
};

const page = Bun.file("docs/index.html");
let html = await page.text();
const put = (from: string, to: string) => {
  if (html.split(from).length !== 2) throw new Error(`index.html: expected one "${from}"`);
  html = html.replace(from, () => to);
};
put('<div id="root"></div>', `<div id="root">${renderToString(<App />)}</div>`);
put("</head>", `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script></head>`);
await Bun.write(page, html);

await Bun.write("docs/robots.txt", `# Search engines and AI assistants are welcome.
# Summary for language models: ${SITE}/llms.txt
User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);

/** Day of the last change: today when the file has uncommitted changes, otherwise its last commit. */
const changed = async (file: string) => {
  const dirty = (await $`git status --porcelain -- ${file}`.text()).trim();
  const day = dirty ? "" : (await $`git log -1 --format=%cs -- ${file}`.text()).trim();
  return day || new Date().toISOString().slice(0, 10);
};
const pages = [["/", "docs/index.html"], ["/privacy", "docs/privacy.html"], ["/legal", "docs/legal.html"]] as const;
const urls = await Promise.all(pages.map(async ([path, file]) => `  <url><loc>${SITE}${path}</loc><lastmod>${await changed(file)}</lastmod></url>`));
await Bun.write("docs/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`);

await Bun.write("docs/llms.txt", `# LeetCraft

> ${INTRO}

This is the public portfolio only: LeetCraft has other projects, and more are coming.

## What we do

${SERVICES.map((s) => `- ${s.title}: ${s.text}`).join("\n")}

## Public portfolio

${PRODUCTS.map((p) => {
  const [first, ...rest] = links(p);
  const more = rest.map(([label, url]) => ` [${label}](${url})`).join(",");
  return `- [${p.name}](${first![1]}): ${p.kind}. ${p.text}${more && ` Also:${more}`}`;
}).join("\n")}

## Company

- [Home page](${SITE}/): services, portfolio and contact
- [Legal notice](${SITE}/legal): publisher, company registration and host
- [Privacy policies](${SITE}/privacy): website, Top Z, Dogodoku and Klik AI, with links to the others
- Contact: ${EMAIL}
`);
console.log("docs/ is ready");
