// The title, description and structured data that search engines read.
import { book } from "./config";
import { chapters, pages, type Page } from "./pages";
import { pageAddress } from "./routes";

export const pageUrl = (n: number) => book.site + pageAddress(n);

export function pageTitle(n: number) {
  const page = pages[n];
  if (!page) return book.title + ": " + book.subtitle + " | " + book.brand;
  const parts = [page.title];
  if (page.concept && page.concept.title !== page.title)
    parts.push(page.concept.title);
  return parts.join(" · ") + " | " + book.title;
}

function summary(page: Page) {
  const texts = page.blocks
    .slice(1) // The title
    .map(([, text]) => text.replace(/\s+/g, " ").trim())
    .filter((text) => text.length >= 40);
  const text = texts.join(" ");
  if (text.length <= 158) return text;
  return text.slice(0, 157).replace(/\s+\S*$/, "").replace(/[,;:.]$/, "") + "…";
}
export function pageDescription(n: number) {
  const page = pages[n];
  if (!page) return book.description;
  return (
    summary(page) || page.title + ", from " + book.title + ". " + book.description
  );
}

export function structuredData(n: number) {
  const publisher = { "@type": "Organization", name: book.brand, url: book.site + "/" };
  const whole = {
    "@type": "Book",
    "@id": book.site + "/#book",
    name: book.title + ": " + book.subtitle,
    url: book.site + "/",
  };
  const page = pages[n];
  if (!page)
    return {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "WebSite", name: book.brand, url: book.site + "/", inLanguage: "en" },
        {
          ...whole,
          description: book.description,
          inLanguage: "en",
          bookFormat: "https://schema.org/EBook",
          image: book.site + "/og.png",
          publisher,
          hasPart: chapters.map((c) => ({
            "@type": "Chapter",
            position: c.number,
            name: c.title,
            url: pageUrl(c.first),
          })),
        },
      ],
    };
  const trail = [{ name: book.title, at: -1 }];
  const add = (name: string, at: number) => {
    if (trail.at(-1)!.at !== at) trail.push({ name, at });
  };
  if (page.chapter) add(page.chapter.title, page.chapter.first);
  if (page.concept) add(page.concept.title, page.concept.first);
  add(page.title, n);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: page.title,
        description: pageDescription(n),
        url: pageUrl(n),
        mainEntityOfPage: pageUrl(n),
        image: book.site + "/og.png",
        inLanguage: "en",
        isPartOf: whole,
        publisher,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: trail.map(({ name, at }, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: pageUrl(at),
        })),
      },
    ],
  };
}
