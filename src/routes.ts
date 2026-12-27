// Every page has its own address, such as /dns-records/, so it can be found by
// search engines. dist/notebook.html is one file and uses #dns-records instead.
import type { MouseEvent } from "react";
import { pageIndex, pages } from "./pages";

const inBrowser = typeof window !== "undefined";
const singleFile =
  inBrowser &&
  (location.protocol === "file:" || location.pathname.endsWith("/notebook.html"));

// Page -1 is the cover.
export function pageAddress(n: number) {
  const id = pages[n]?.id;
  if (singleFile) return "#" + (id ?? "cover");
  return id ? "/" + id + "/" : "/";
}
export function currentPage() {
  if (!inBrowser) return -1;
  // Addresses used to be /#dns-records, and saved bookmarks still are.
  const hash = location.hash.slice(1);
  if (singleFile || hash === "cover" || pageIndex(hash) >= 0)
    return pageIndex(hash);
  return pageIndex(location.pathname.split("/")[1]);
}
// Turns the page for a plain click, and leaves "open in new tab" to the browser.
export const follow = (action: () => void) => (e: MouseEvent) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  action();
};
