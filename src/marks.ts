// Highlights and underlines a reader has saved.
export type Segment = {
  block: string;
  start: number;
  end: number;
  quote: string;
};
export type Mark = {
  id: string;
  page: string; // Page id, so marks stay put when pages are added or moved
  kind: "highlight" | "underline";
  quote: string;
  segments: Segment[];
};
export type Block = [id: string, text: string];

const order = (id: string) => Number(id.slice(1));

// Page text can be edited after a mark is saved. Keep the mark where its words
// still match, follow them when they moved, and drop it from the page otherwise.
export function locate(segments: Segment[], blocks: Block[]): Segment[] {
  return segments.flatMap((segment) => {
    const { block, start, end, quote } = segment;
    const home = blocks.find(([id]) => id === block);
    if (home?.[1].slice(start, end) === quote) return [segment];
    const found = blocks.flatMap(([id, text]) => {
      const hits: Segment[] = [];
      for (let at = text.indexOf(quote); at >= 0; at = text.indexOf(quote, at + 1))
        hits.push({ block: id, start: at, end: at + quote.length, quote });
      return hits;
    });
    if (found.length === 1) return found;
    // Repeated words are only safe to follow inside the same paragraph.
    return found
      .filter((hit) => order(hit.block) === order(block))
      .sort((a, b) => Math.abs(a.start - start) - Math.abs(b.start - start))
      .slice(0, 1);
  });
}
