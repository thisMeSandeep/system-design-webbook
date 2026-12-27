import type { CSSProperties } from "react";

const paths = {
  hideSides: "M3 4h18v16H3zM8 4v16m8-12-4 4 4 4",
  showSides: "M3 4h18v16H3zM8 4v16m4-12 4 4-4 4",
  volume: "M3 9h4l5-4v14l-5-4H3zM15.5 8.5a5 5 0 0 1 0 7M18 6a8 8 0 0 1 0 12",
  muted: "M3 9h4l5-4v14l-5-4H3zM16 9l5 6m0-6-5 6",
  menu: "M3 6h18M3 12h18M3 18h18",
  theme:
    "M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-3.7c-.9-.6-.5-2.3 1-2.3h2a4 4 0 0 0 4-4c0-4.3-4-8-9-8zM7 10h.01M10 7h.01M15 7.5h.01M18 11h.01",
  expand: "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",
  shrink: "M9 4v5H4m11-5v5h5m0 6h-5v5m-6 0v-5H4",
  eraser:
    "m3 14 10-10a2 2 0 0 1 3 0l5 5a2 2 0 0 1 0 3l-8 8H9l-6-6zm5-5 8 8m-5 3h10",
  check: "m5 12 4 4L19 6",
  book: "M3 4.5c3.3-.9 6.3-.4 9 1.5 2.7-1.9 5.7-2.4 9-1.5v14c-3.3-.9-6.3-.4-9 1.5-2.7-1.9-5.7-2.4-9-1.5zM12 6v14",
  pen: "m4 16-1 5 5-1L20 8l-4-4zM13.8 6.2l4 4",
  list: "M8 6h12M8 12h12M8 18h12M3 6h.5M3 12h.5M3 18h.5",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  left: "m14 6-6 6 6 6",
  right: "m9 6 6 6-6 6",
  close: "m6 6 12 12M18 6 6 18",
  cover: "M5 3h14v18H5zM9 3v18",
  key: "M3 6h18v12H3zM6 10h1m2 0h1m2 0h1m2 0h1m2 0h.5M8 14h8",
  marker: "m5 15 8-10 6 5-8 10-5-1zM5 19l-2 2h6",
  under: "M6 4v6a6 6 0 0 0 12 0V4M4 21h16",
  trash: "M4 7h16M8 7V4h8v3M6 7l1 13h10l1-13",
  info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5.5M12 7.5h.01",
  x: "M4 4h4l12 16h-4zM4.5 20l6-6.7M19.5 4l-6 6.7",
  ribbon: "M6 3h12v18l-6-4-6 4z",
};
export function Icon({
  name,
  size = 18,
  style,
}: {
  name: keyof typeof paths;
  size?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={style}
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function CoverDiagram() {
  return (
    <svg
      className="cover-diagram"
      viewBox="0 0 340 164"
      role="img"
      aria-label="Isometric sketch of a client connected to a service and database"
    >
      <defs>
        <pattern
          id="hatch"
          patternUnits="userSpaceOnUse"
          width="4"
          height="4"
          patternTransform="rotate(26)"
        >
          <path d="M0 0v4" stroke="#365985" opacity=".33" strokeWidth="1" />
        </pattern>
      </defs>
      <g
        fill="none"
        stroke="#5a7694"
        strokeWidth=".7"
        strokeDasharray="3 4"
        opacity=".58"
      >
        <path d="m7 102 113-62 121 64 83-46M21 128l78-42 131 71 96-53M65 150l98-54 85 45M101 26l219 119" />
      </g>
      <g
        stroke="#31577f"
        strokeWidth="1.8"
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path
          d="m63 102 37 20 52-28m39-4 27 15 39-21m-38 21 36 19"
          strokeWidth="2.1"
        />
        <path d="m146 94 7-1-3 6m99-15 8-1-3 6m-7 34 8 2-3-6" />
        <g fill="#e9ece9">
          <path d="m21 70 35-19 32 18-35 20z" />
          <path d="m21 70 32 19v34l-32-18z" fill="#d8e1e4" />
          <path d="m53 89 35-20v34l-35 20z" fill="url(#hatch)" />
          <path d="m26 77 21 12v17l-21-12z" fill="#7191ad" />
          <path d="m20 106 33 19 7-4 8 4-17 10-40-23z" />
          <path d="m11 112 40 23v4l-40-23zM51 135l17-10v4l-17 10z" />
        </g>
        {[0, 1, 2].map((i) => (
          <g transform={"translate(0 " + -i * 10 + ")"} key={i} fill="#e3e9e8">
            <path d="m128 89 35-19 37 20-35 20z" />
            <path d="m128 89 37 21v8l-37-21z" fill="#cedce1" />
            <path d="m165 110 35-20v8l-35 20z" fill="url(#hatch)" />
            <path d="m134 96 9 5m42 1 3-2" strokeWidth="1.3" />
          </g>
        ))}
        <path d="m148 69 14-8 15 8-14 8z" fill="#6f91af" />
        <g fill="#e4eaea">
          <path d="M247 42v28c0 15 50 15 50 0V42" />
          <ellipse cx="272" cy="42" rx="25" ry="10" />
          <path d="M247 51c0 14 50 14 50 0m-50 10c0 14 50 14 50 0" />
          <path d="m287 53 6-3m-6 13 6-3m-6 13 6-3" />
        </g>
        <path d="m250 121 23-13 23 13-23 13z" fill="#e8ece9" />
        <path d="m250 121 23 13v14l-23-13z" fill="#cedce1" />
        <path d="m273 134 23-13v14l-23 13z" fill="url(#hatch)" />
      </g>
      <g
        fill="#385880"
        fontFamily="monospace"
        fontSize="8.7"
        letterSpacing=".9"
      >
        <text x="13" y="151">
          CLIENT
        </text>
        <text x="132" y="34">
          SERVICE
        </text>
        <text x="253" y="17">
          STORAGE
        </text>
      </g>
      <g stroke="#536d8a" strokeWidth=".8" fill="none">
        <path d="m159 40 4 12m108-30v6M42 141l3-5" />
      </g>
    </svg>
  );
}
export function DeskSketch({ second = false }: { second?: boolean }) {
  return (
    <svg
      className={"desk-sketch " + (second ? "sketch-two" : "sketch-one")}
      viewBox="0 0 280 210"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      {second ? (
        <>
          <g transform="translate(64 40)">
            {[0, 16, 32].map((y) => (
              <path
                key={y}
                transform={"translate(0 " + y + ")"}
                d="m0 44 80-44 77 43-80 44z m0 0v9l77 43 80-44v-9m-80 44v9"
              />
            ))}
          </g>
          <path
            strokeDasharray="4 5"
            d="m15 110 45-24m150-44 45-24m-107 151 53 28"
          />
        </>
      ) : (
        <>
          <ellipse cx="75" cy="63" rx="40" ry="15" />
          <path d="M35 63v58c0 20 80 20 80 0V63m-80 18c0 20 80 20 80 0m-80 18c0 20 80 20 80 0m0-3h55v57h72m-8-6 8 6-8 6" />
          <path strokeDasharray="4 5" d="M75 23v128m-58-30h116" />
        </>
      )}
    </svg>
  );
}
