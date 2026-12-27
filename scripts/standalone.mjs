// A self-contained build lets the prototype open directly from the filesystem.
import { readFile, writeFile } from "node:fs/promises";
const html = await readFile("dist/index.html", "utf8");
const script = html.match(/<script\b[^>]*src="([^"]+)"[^>]*><\/script>/);
const style = html.match(/<link\b[^>]*href="([^"]+\.css)"[^>]*>/);
if (!script || !style)
  throw new Error("Vite output is missing the reader script or stylesheet.");
const [js, css, icon] = await Promise.all([
  readFile("dist" + script[1], "utf8"),
  readFile("dist" + style[1], "utf8"),
  readFile("public/notebook.svg", "utf8"),
]);
const standalone = html
  .replace(
    script[0],
    () =>
      '<script type="module">' +
      js.replace(/<\/script/gi, "<\\/script") +
      "</script>",
  )
  .replace(style[0], () => "<style>" + css + "</style>")
  // The website has the same text, so search engines should skip this copy.
  .replace("<title>", '<meta name="robots" content="noindex" />\n    <title>')
  .replace(
    'href="/notebook.svg"',
    () => 'href="data:image/svg+xml,' + encodeURIComponent(icon) + '"',
  );
await writeFile("dist/notebook.html", standalone);
