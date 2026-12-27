// Builds the book from content/. Folder numbers set the order and the numbering:
//   content/02-request-path/00-opener.mdx            opens chapter 2
//   content/02-request-path/03-dns/01-overview.mdx   first page of concept 2.3
// Pages in 00-front-matter and 99-back-matter belong to no chapter.
import type { MDXContent } from "mdx/types";
import type { Block } from "./marks";

type Module = {
  default: MDXContent;
  blocks: Block[];
  page: { id: string; title?: string };
  chapter?: { title: string; question: string };
  concept?: { title: string; depth: "D1" | "D2" | "D3" };
};
export type Concept = {
  number: string;
  title: string;
  depth: string;
  first: number; // Index of its first page
  count: number;
};
export type Chapter = {
  number: number;
  title: string;
  question: string;
  first: number;
  concepts: Concept[];
};
export type Page = {
  id: string;
  title: string;
  Body?: MDXContent; // The contents pages have none
  blocks: Block[];
  chapter?: Chapter;
  concept?: Concept;
  part: number; // Position within the concept, from 1
};

const files = import.meta.glob<Module>("../content/**/*.mdx", { eager: true });

export const pages: Page[] = [
  { id: "contents", title: "Contents", blocks: [["title", "Contents"]], part: 1 },
  {
    id: "contents-continued",
    title: "Contents, continued",
    blocks: [["title", "Contents, continued"]],
    part: 2,
  },
];
export const chapters: Chapter[] = [];

for (const path of Object.keys(files).sort()) {
  const { default: Body, blocks, page, chapter, concept } = files[path];
  const fail = (problem: string): never => {
    throw new Error(path + ": " + problem);
  };
  if (!page?.id) fail("export a page with an id");
  if (pages.some((p) => p.id === page.id)) fail("page id is already used");

  const [folder, inner] = path.replace("../content/", "").split("/");
  const number = parseInt(folder);
  const first = pages.length;
  let current: Chapter | undefined, topic: Concept | undefined;
  if (number > 0 && number < 99) {
    if (chapter) chapters.push({ number, ...chapter, first, concepts: [] });
    current = chapters.at(-1);
    if (current?.number !== number) fail("the chapter has no opener page");
    if (!inner.endsWith(".mdx")) {
      const label = number + "." + parseInt(inner);
      if (concept)
        current!.concepts.push({ number: label, ...concept, first, count: 0 });
      topic = current!.concepts.at(-1);
      if (topic?.number !== label) fail("the first page must export a concept");
      topic!.count++;
    }
  }
  const title =
    page.title ?? concept?.title ?? chapter?.title ?? fail("add a title");
  pages.push({
    id: page.id,
    title,
    Body,
    blocks: [["title", title], ...blocks],
    chapter: current,
    concept: topic,
    part: topic?.count ?? 1,
  });
}
export const frontMatter = pages.filter(
  (p, i) => p.Body && i < (chapters[0]?.first ?? pages.length),
);
export const backMatter = pages.filter(
  (p, i) => !p.chapter && i > (chapters[0]?.first ?? pages.length),
);
export const pageIndex = (id: string) => pages.findIndex((p) => p.id === id);
