// Used by scripts/prerender.mjs at build time. It never reaches the browser.
import { renderToString } from "react-dom/server";
import { App } from "./App";
import { book } from "./config";
import { pageDescription, pageTitle, pageUrl, structuredData } from "./meta";
import { pages } from "./pages";

export { book };
export const documents = () =>
  [-1, ...pages.keys()].map((n) => ({
    id: pages[n]?.id,
    url: pageUrl(n),
    title: pageTitle(n),
    description: pageDescription(n),
    data: structuredData(n),
    body: () => renderToString(<App start={n} />),
  }));
