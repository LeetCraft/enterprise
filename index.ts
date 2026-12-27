import index from "./index.html";

Bun.serve({
  port: 3000,
  routes: {
    "/": index,
  },
  // Everything else (legal pages, fonts, icons, app-ads.txt) is served from docs/, as on GitHub Pages.
  async fetch(req) {
    const path = new URL(req.url).pathname;
    for (const p of [path, path + ".html"]) {
      const file = Bun.file("./docs" + p);
      if (await file.exists()) return new Response(file);
    }
    return new Response("Not found", { status: 404 });
  },
  development: {
    hmr: true,
    console: true,
  },
});

console.log("LeetCraft running at http://localhost:3000");
