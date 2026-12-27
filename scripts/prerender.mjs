// Writes every page of the book as its own HTML file, with the text and the
// metadata already in it, plus sitemap.xml, robots.txt and 404.html.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { build } from "vite";

const outDir = "node_modules/.prerender";
await build({
  logLevel: "warn",
  build: { ssr: "src/prerender.tsx", outDir, emptyOutDir: true, copyPublicDir: false },
});
const { book, documents } = await import(
  pathToFileURL(resolve(outDir, "prerender.js")).href
);

const template = await readFile("dist/index.html", "utf8");
const escape = (text) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
function replaceOnce(html, from, to) {
  if (html.split(from).length !== 2)
    throw new Error("index.html must contain this exactly once: " + from);
  return html.replace(from, () => to);
}
const rootTag = '<div id="root"></div>';
const titleTag = template.match(/<title>.*?<\/title>/)[0];

const all = documents();
for (const page of all) {
  const title = escape(page.title),
    description = escape(page.description);
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${page.url}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta property="og:type" content="${page.id ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="${escape(book.brand)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${page.url}" />`,
    `<meta property="og:image" content="${book.site}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(book.title + ": " + book.subtitle)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(page.data).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
  const html = replaceOnce(
    replaceOnce(template, titleTag, head),
    rootTag,
    `<div id="root">${page.body()}</div>`,
  );
  const folder = page.id ? "dist/" + page.id : "dist";
  await mkdir(folder, { recursive: true });
  await writeFile(folder + "/index.html", html);
}

await writeFile(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    all.map((page) => `  <url><loc>${page.url}</loc></url>\n`).join("") +
    "</urlset>\n",
);
await writeFile(
  "dist/robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${book.site}/sitemap.xml\n`,
);
await writeFile(
  "dist/404.html",
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>Page not found | ${escape(book.title)}</title>
  </head>
  <body style="font: 18px/1.5 Georgia, serif; color: #233858; background: #faf7eb; padding: 15vh 24px; text-align: center">
    <h1>Page not found</h1>
    <p><a href="/contents/" style="color: #99503e">Go to the contents</a></p>
  </body>
</html>
`,
);
await rm(outDir, { recursive: true });

const titles = new Map();
for (const { title, url } of all) titles.set(title, [...(titles.get(title) ?? []), url]);
for (const [title, urls] of titles)
  if (urls.length > 1) console.warn(`Same title "${title}": ${urls.join(" ")}`);
console.log(`Prerendered ${all.length} pages.`);
