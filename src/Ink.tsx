import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import { paper, pen, printWidth } from "./config";

export type Tool = "read" | "pen" | "eraser";
type Point = [number, number];
export type Stroke = { id: string; page: string; points: Point[] };
export type InkChange = (add: Stroke[], remove: Stroke[]) => void;

function layout(width: number, heights: Point[]) {
  const scale = Math.min(
    paper.maxScale,
    (width * paper.widthRatio) / printWidth,
  );
  const margin = (width - printWidth * scale) / 2;
  return { width, scale, margin, heights };
}
type Layout = ReturnType<typeof layout>;

// Stored heights use the original print layout. Map between corresponding
// sections when type reflows, including strokes saved by the earlier reader.
function mapHeight(y: number, heights: Point[], inverse = false) {
  const from = inverse ? 1 : 0,
    to = inverse ? 0 : 1;
  let previous: Point = [0, 0];
  for (const point of heights) {
    if (y <= point[from])
      return (
        previous[to] +
        ((y - previous[from]) * (point[to] - previous[to])) /
          (point[from] - previous[from])
      );
    previous = point;
  }
  return previous[to] + y - previous[from];
}
function sectionHeights(frame: HTMLElement) {
  const article = frame.querySelector<HTMLElement>(".sheet")!;
  const rect = article.getBoundingClientRect();
  const scale = rect.width / printWidth;
  if (!scale) return [];
  const blocks = article.querySelectorAll(".folio-top,.page-copy > *");
  return Array.from(blocks).flatMap((block) => {
    const b = block.getBoundingClientRect();
    return [(b.top - rect.top) / scale, (b.top + b.height - rect.top) / scale];
  });
}
// Keep the printed column in page units, and map each outer margin separately.
// This keeps writing over a diagram registered to the diagram as the window resizes.
function project(
  [x, y]: Point,
  { width, scale, margin, heights }: Layout,
): Point {
  const left =
    x < 0
      ? (1 + x) * margin
      : x > printWidth
        ? width - margin + (x - printWidth) * margin
        : margin + x * scale;
  return [left, mapHeight(y, heights) * scale];
}
function unproject(
  [x, y]: Point,
  { width, scale, margin, heights }: Layout,
): Point {
  const left =
    x < margin
      ? x / margin - 1
      : x > width - margin
        ? printWidth + (x - width + margin) / margin
        : (x - margin) / scale;
  return [left, mapHeight(y / scale, heights, true)];
}
function distance(point: Point, a: Point, b: Point) {
  const dx = b[0] - a[0],
    dy = b[1] - a[1];
  const t = Math.max(
    0,
    Math.min(
      1,
      ((point[0] - a[0]) * dx + (point[1] - a[1]) * dy) /
        (dx * dx + dy * dy || 1),
    ),
  );
  return Math.hypot(point[0] - a[0] - t * dx, point[1] - a[1] - t * dy);
}
function hits(points: Point[], current: Point, previous: Point, size: Layout) {
  let a = project(points[0], size);
  for (const p of points) {
    const b = project(p, size);
    if (
      distance(a, previous, current) <= pen.eraserRadius ||
      distance(current, a, b) <= pen.eraserRadius ||
      distance(previous, a, b) <= pen.eraserRadius
    )
      return true;
    // A fast eraser can cross the middle of a long straight pen segment.
    const cross = (p: Point, q: Point, r: Point) =>
      (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
    if (
      cross(a, b, previous) * cross(a, b, current) < 0 &&
      cross(previous, current, a) * cross(previous, current, b) < 0
    )
      return true;
    a = b;
  }
  return false;
}
function path(points: Point[], size: Layout) {
  const positions = points.map((p) =>
    project(p, size)
      .map((v) => v.toFixed(2))
      .join(" "),
  );
  return (
    "M" + positions.join(" L") + (positions.length === 1 ? " l0.01 0" : "")
  );
}
type Gesture = {
  id: number;
  tool: "pen" | "eraser";
  points: Point[];
  erased: Set<string>;
  last: Point | null;
};
export function Paper({
  page,
  side,
  children,
  tool,
  strokes,
  textSize,
  change,
}: {
  page: string;
  side: "left" | "right" | "only"; // Decides which edge meets the spine
  children: ReactNode;
  tool: Tool;
  strokes: Stroke[];
  textSize: number;
  change: InkChange;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(() =>
    typeof window === "undefined" ? 390 : Math.max(1, window.innerWidth),
  );
  const [heights, setHeights] = useState<Point[]>([]);
  const gesture = useRef<Gesture | null>(null);
  const [, paint] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current!;
    function resize() {
      const w = el.clientWidth || el.getBoundingClientRect().width;
      if (w > 0) setWidth(w);
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    gesture.current = null;
    paint((v) => v + 1);
  }, [tool, width, textSize]);
  useLayoutEffect(() => {
    const frame = ref.current!;
    const current = sectionHeights(frame);
    frame.classList.add("original-type");
    const original = sectionHeights(frame);
    frame.classList.remove("original-type");
    const anchors: Point[] = [];
    original.forEach((y, i) => {
      const last = anchors.at(-1) ?? [0, 0];
      if (y > last[0] && current[i] > last[1]) anchors.push([y, current[i]]);
    });
    setHeights(anchors);
    for (const table of frame.querySelectorAll("table"))
      table.toggleAttribute(
        "data-wide",
        table.scrollWidth > table.clientWidth + 1,
      );
  }, [width, textSize, page]);
  const size = layout(width, heights);
  function sample(e: PointerEvent<SVGSVGElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const samples = e.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const s of [...samples, e.nativeEvent]) {
      const p: Point = [
        Math.max(0, Math.min(rect.width, s.clientX - rect.left)),
        Math.max(0, Math.min(rect.height, s.clientY - rect.top)),
      ];
      if (g.last && p[0] === g.last[0] && p[1] === g.last[1]) continue;
      if (g.tool === "pen") g.points.push(unproject(p, size));
      else
        for (const stroke of strokes) {
          if (
            !g.erased.has(stroke.id) &&
            hits(stroke.points, p, g.last ?? p, size)
          )
            g.erased.add(stroke.id);
        }
      g.last = p;
    }
    paint((v) => v + 1);
  }
  function begin(e: PointerEvent<SVGSVGElement>) {
    if (tool === "read" || e.button !== 0 || gesture.current) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    gesture.current = {
      id: e.pointerId,
      tool,
      points: [],
      erased: new Set(),
      last: null,
    };
    sample(e);
  }
  function finish(e: PointerEvent<SVGSVGElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    sample(e);
    gesture.current = null;
    if (g.tool === "pen" && g.points.length)
      change(
        [
          {
            id: crypto.getRandomValues(new Uint32Array(4)).join("-"),
            page,
            points: g.points,
          },
        ],
        [],
      );
    if (g.erased.size)
      change(
        [],
        strokes.filter((s) => g.erased.has(s.id)),
      );
    paint((v) => v + 1);
  }
  function cancel(e: PointerEvent<SVGSVGElement>) {
    if (gesture.current?.id === e.pointerId) {
      gesture.current = null;
      paint((v) => v + 1);
    }
  }
  const g = gesture.current;
  // Ink written near the bottom of a tall window remains reachable in a shorter one.
  const bottom = strokes.reduce(
    (max, s) => s.points.reduce((y, p) => Math.max(y, p[1]), max),
    0,
  );
  const style = {
    "--print-scale": size.scale,
    "--body-type": textSize / size.scale + "px",
    "--print-margin": size.margin + "px",
    minHeight: bottom ? mapHeight(bottom, heights) * size.scale + 2 : undefined,
  } as CSSProperties;
  return (
    <div
      ref={ref}
      className="paper-frame"
      data-page-id={page}
      data-side={side}
      style={style}
      data-tool={tool}
    >
      {children}
      <svg
        className="ink-layer"
        aria-hidden="true"
        onPointerDown={begin}
        onPointerMove={sample}
        onPointerUp={finish}
        onPointerCancel={cancel}
        onLostPointerCapture={cancel}
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth={pen.width * size.scale}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {strokes
            .filter((s) => !g?.erased.has(s.id))
            .map((s) => (
              <path key={s.id} data-stroke={s.id} d={path(s.points, size)} />
            ))}
          {g?.points.length ? <path d={path(g.points, size)} /> : null}
        </g>
      </svg>
    </div>
  );
}
