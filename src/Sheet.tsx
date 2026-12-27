import {
  cloneElement,
  createContext,
  Fragment,
  isValidElement,
  useContext,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Icon } from "./Art";
import { book, contentsSplit } from "./config";
import { figures } from "./figures";
import type { Mark } from "./marks";
import { backMatter, chapters, frontMatter, pageIndex, pages } from "./pages";
import { follow, pageAddress } from "./routes";

// The marks on one page, already matched to its current text.
export const MarkContext = createContext<{
  marks: Mark[];
  select: (id: string, el: HTMLElement) => void;
}>({ marks: [], select: () => {} });

// Paints saved marks over a block's text, including text inside bold or code.
function Painted({ id, children }: { id: string; children: ReactNode }) {
  const { marks, select } = useContext(MarkContext);
  const runs = marks.flatMap((mark) =>
    mark.segments.filter((s) => s.block === id).map((s) => ({ ...s, mark })),
  );
  if (!runs.length) return children;
  let position = 0;
  function paint(node: ReactNode): ReactNode {
    if (Array.isArray(node))
      return node.map((child, i) => <Fragment key={i}>{paint(child)}</Fragment>);
    if (isValidElement<{ children?: ReactNode }>(node))
      return node.props.children === undefined
        ? node
        : cloneElement(node, undefined, paint(node.props.children));
    if (typeof node !== "string" && typeof node !== "number") return node;
    const text = String(node),
      from = position,
      to = (position += text.length);
    const cuts = [
      ...new Set([
        from,
        to,
        ...runs.flatMap((r) => [r.start, r.end]).filter((c) => c > from && c < to),
      ]),
    ].sort((a, b) => a - b);
    return cuts.slice(0, -1).map((start, i) => {
      const value = text.slice(start - from, cuts[i + 1] - from);
      const active = runs.filter((r) => r.start <= start && r.end > start);
      if (!active.length) return value;
      return (
        <span
          key={start}
          className={active.map((r) => "marked " + r.mark.kind).join(" ")}
          onClick={(e) => {
            if (!window.getSelection()?.toString())
              select(active[active.length - 1].mark.id, e.currentTarget);
          }}
        >
          {value}
        </span>
      );
    });
  }
  return paint(children);
}

type Tag = "p" | "h2" | "h3" | "li" | "td" | "th" | "pre";
function block(Element: Tag) {
  return function TextBlock({
    children,
    ...props
  }: ComponentProps<"p"> & { "data-block"?: string }) {
    const id = props["data-block"];
    const Any = Element as "p";
    return (
      <Any {...props}>
        {id ? <Painted id={id}>{children}</Painted> : children}
      </Any>
    );
  };
}
function box(label: string, kind: string) {
  return function LabelledBox({ children }: { children: ReactNode }) {
    return (
      <aside className={"takeaway " + kind}>
        <span>{label}</span>
        {children}
      </aside>
    );
  };
}
function Figure({ name, children }: { name: string; children: ReactNode }) {
  const figure = figures[name];
  if (!figure) throw new Error('There is no figure named "' + name + '"');
  return (
    <figure className="diagram">
      <svg
        viewBox={"0 0 440 " + figure.height}
        role="img"
        aria-label={figure.alt}
      >
        {figure.draw()}
      </svg>
      <figcaption>{children}</figcaption>
    </figure>
  );
}
// Everything a chapter can use besides plain Markdown.
const components = {
  p: block("p"),
  h2: block("h2"),
  h3: block("h3"),
  li: block("li"),
  td: block("td"),
  th: block("th"),
  pre: block("pre"),
  Figure,
  KeyIdea: box("Key idea", "key"),
  CommonMistakes: box("Common mistakes", "mistakes"),
  WorkedExample: box("Worked example", "worked"),
  Interview: box("In an interview", "interview"),
  TryIt: box("Try it", "try"),
};

function Row({
  label,
  title,
  note,
  page,
  go,
}: {
  label: string;
  title: string;
  note?: string;
  page: number;
  go: (i: number) => void;
}) {
  return (
    <a href={pageAddress(page)} onClick={follow(() => go(page))}>
      <em>{label}</em>
      <span>
        {title}
        {note && <small>{note}</small>}
      </span>
      <i />
      <b>{page + 1}</b>
    </a>
  );
}
export function Sheet({
  n,
  go,
  turnPage,
  atEnd,
}: {
  n: number;
  go: (i: number) => void;
  turnPage: () => void;
  atEnd: boolean;
}) {
  const { title, Body, chapter, concept, part } = pages[n];
  // The contents take two pages, and the back matter goes on the second.
  const listed =
    part === 1
      ? chapters.slice(0, contentsSplit)
      : chapters.slice(contentsSplit);
  const opener = chapter?.first === n;
  const startsConcept = concept?.first === n;
  return (
    <article
      className="sheet"
      data-page={n}
      aria-label={"Page " + (n + 1) + ", " + title}
    >
      <div className="folio-top">
        <span>
          {chapter ? (
            <a
              href={pageAddress(chapter.first)}
              onClick={follow(() => go(chapter.first))}
            >
              CHAPTER {chapter.number}
            </a>
          ) : (
            "FIELD NOTES"
          )}
        </span>
        <span>
          {concept ? (
            <a
              href={pageAddress(concept.first)}
              onClick={follow(() => go(concept.first))}
            >
              {concept.number +
                " " +
                concept.title +
                (concept.count > 1 ? " · " + part + " of " + concept.count : "")}
            </a>
          ) : chapter ? (
            "OPENER"
          ) : backMatter.includes(pages[n]) ? (
            "BACK MATTER"
          ) : (
            "FRONT MATTER"
          )}
        </span>
      </div>
      <div className="page-copy">
        {startsConcept && (
          <p className="eyebrow">
            {concept.number} · Depth {concept.depth}
          </p>
        )}
        <h1
          className={concept && !startsConcept ? "continued" : undefined}
          data-block="title"
        >
          <Painted id="title">{title}</Painted>
        </h1>
        {Body && <Body components={components} />}
        {!Body && (
          <div className="toc">
            {part === 1 &&
              frontMatter.map((p) => (
                <Row
                  key={p.id}
                  label=""
                  title={p.title}
                  page={pageIndex(p.id)}
                  go={go}
                />
              ))}
            {listed.map((c) => (
              <Row
                key={c.number}
                label={String(c.number)}
                title={c.title}
                note={c.question}
                page={c.first}
                go={go}
              />
            ))}
            {part === 2 &&
              backMatter.map((p) => (
                <Row
                  key={p.id}
                  label=""
                  title={p.title}
                  page={pageIndex(p.id)}
                  go={go}
                />
              ))}
          </div>
        )}
        {opener && (
          <div className="toc concepts">
            {chapter.concepts.map((c) => (
              <Row
                key={c.number}
                label={c.number}
                title={c.title}
                page={c.first}
                go={go}
              />
            ))}
          </div>
        )}
      </div>
      <div className="folio">
        <span>{chapter?.title ?? book.title}</span>
        <a
          href={pageAddress(atEnd ? 0 : n + 1)}
          title={atEnd ? "Return to contents" : "Turn the page"}
          aria-label={atEnd ? "Return to contents" : "Turn the page"}
          onClick={follow(turnPage)}
        >
          <Icon name="right" size={13} />
          {String(n + 1).padStart(2, "0")}
        </a>
      </div>
    </article>
  );
}
