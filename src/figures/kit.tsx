// Shapes shared by every diagram. Drawings are 440 units wide, like the page.
import { Fragment, type ReactNode } from "react";

export type Figure = {
  height: number;
  alt: string; // Read aloud in place of the drawing
  draw: () => ReactNode;
};
type Point = [x: number, y: number];

export function Label({
  at: [x, y],
  children,
  size = 13,
  anchor = "middle",
  soft = false,
}: {
  at: Point;
  children: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
  soft?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      textAnchor={anchor}
      className={soft ? "soft" : undefined}
    >
      {children}
    </text>
  );
}
type Shape = {
  at: Point; // Top left corner
  size: Point;
  label: string;
  sub?: string;
};
function Caption({ at: [x, y], size: [w, h], label, sub }: Shape) {
  const middle = y + h / 2 + 4.5;
  return (
    <>
      <Label at={[x + w / 2, sub ? middle - 7 : middle]}>{label}</Label>
      {sub && (
        <Label at={[x + w / 2, middle + 8]} size={10.5} soft>
          {sub}
        </Label>
      )}
    </>
  );
}
export function Box({
  dashed,
  filled,
  ...shape
}: Shape & { dashed?: boolean; filled?: boolean }) {
  const [x, y] = shape.at,
    [w, h] = shape.size;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="4"
        className={filled ? "filled" : undefined}
        strokeDasharray={dashed ? "5 4" : undefined}
      />
      <Caption {...shape} />
    </g>
  );
}
export function Store(shape: Shape) {
  const [x, y] = shape.at,
    [w, h] = shape.size;
  return (
    <g>
      <path
        d={`M${x} ${y + 6}v${h - 12}c0 8 ${w} 8 ${w} 0V${y + 6}`}
      />
      <ellipse cx={x + w / 2} cy={y + 6} rx={w / 2} ry="6" />
      <Caption {...shape} at={[x, y + 5]} />
    </g>
  );
}
// One table row or index entry, drawn as a strip of cells.
export function Strip({
  at: [x, y],
  cells,
  widths,
  filled,
  height = 20,
}: {
  at: [number, number];
  cells: string[];
  widths: number[];
  filled?: boolean;
  height?: number;
}) {
  const total = widths.reduce((sum, w) => sum + w, 0);
  let left = x;
  return (
    <g>
      <rect x={x} y={y} width={total} height={height} className={filled ? "filled" : undefined} />
      {cells.map((cell, i) => {
        const start = left;
        left += widths[i];
        return (
          <g key={i}>
            {i > 0 && <path d={`M${start} ${y}v${height}`} />}
            <Label at={[start + widths[i] / 2, y + height / 2 + 4]} size={11.5}>
              {cell}
            </Label>
          </g>
        );
      })}
    </g>
  );
}

export function Arrow({
  path,
  dashed,
}: {
  path: Point[];
  dashed?: boolean;
}) {
  function head([x, y]: Point, [fx, fy]: Point) {
    const angle = Math.atan2(y - fy, x - fx);
    const side = (turn: number) =>
      `${x - 7 * Math.cos(angle + turn)} ${y - 7 * Math.sin(angle + turn)}`;
    return <path d={`M${side(0.45)}L${x} ${y}L${side(-0.45)}`} />;
  }
  return (
    <g>
      <path
        d={"M" + path.map((p) => p.join(" ")).join("L")}
        strokeDasharray={dashed ? "5 4" : undefined}
      />
      {head(path[path.length - 1], path[path.length - 2])}
    </g>
  );
}

type Message = [from: number, to: number, text: string, dashed?: boolean];
const lane = { top: 40, gap: 28 };
// People or machines across the top, messages down the page in order.
export function sequence(
  alt: string,
  actors: string[],
  messages: Message[],
): Figure {
  const height = lane.top + messages.length * lane.gap + 12;
  const width = Math.min(110, 420 / actors.length - 14);
  const x = (i: number) =>
    actors.length === 1
      ? 220
      : 10 + width / 2 + (i * (420 - width)) / (actors.length - 1);
  return {
    height,
    alt,
    draw: () => (
      <>
        {actors.map((actor, i) => (
          <Fragment key={actor}>
            <Box at={[x(i) - width / 2, 4]} size={[width, 26]} label={actor} />
            <path
              d={`M${x(i)} 30V${height - 2}`}
              strokeDasharray="2 4"
              className="soft"
            />
          </Fragment>
        ))}
        {messages.map(([from, to, text, dashed], i) => {
          const y = lane.top + i * lane.gap + 18;
          // A message to itself is work done on that machine.
          if (from === to)
            return (
              <Fragment key={i}>
                <circle cx={x(from)} cy={y - 4} r="3" className="dot" />
                <Label
                  at={[x(from) + (from === actors.length - 1 ? -9 : 9), y]}
                  anchor={from === actors.length - 1 ? "end" : "start"}
                  size={12}
                >
                  {text}
                </Label>
              </Fragment>
            );
          const inset = to > from ? 3 : -3;
          return (
            <Fragment key={i}>
              <Label at={[(x(from) + x(to)) / 2, y - 6]} size={12}>
                {text}
              </Label>
              <Arrow
                path={[
                  [x(from) + inset, y],
                  [x(to) - inset, y],
                ]}
                dashed={dashed}
              />
            </Fragment>
          );
        })}
      </>
    ),
  };
}

type Span = [label: string, start: number, length: number, note?: string];
// Horizontal bars on a shared time scale.
export function timeline(alt: string, spans: Span[], unit: string): Figure {
  const total = Math.max(...spans.map(([, start, length]) => start + length));
  const scale = 255 / total;
  return {
    height: spans.length * 25 + 26,
    alt,
    draw: () => (
      <>
        {spans.map(([label, start, length, note], i) => {
          const y = 6 + i * 25;
          return (
            <Fragment key={i}>
              <Label at={[118, y + 13]} anchor="end" size={12}>
                {label}
              </Label>
              <rect
                x={126 + start * scale}
                y={y}
                width={Math.max(2, length * scale)}
                height="17"
                rx="2"
                className="filled"
              />
              <Label
                at={[131 + (start + length) * scale, y + 13]}
                anchor="start"
                size={11}
                soft
              >
                {note ?? length + " " + unit}
              </Label>
            </Fragment>
          );
        })}
        <path d={`M126 ${spans.length * 25 + 6}h255`} className="soft" />
        <Label at={[126, spans.length * 25 + 20]} anchor="start" size={11} soft>
          0
        </Label>
        <Label at={[381, spans.length * 25 + 20]} size={11} soft>
          {total + " " + unit}
        </Label>
      </>
    ),
  };
}
