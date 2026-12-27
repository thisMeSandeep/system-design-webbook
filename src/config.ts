// Every setting you might want to change lives here.
// Colors, durations, and the print width reach the stylesheets as CSS variables.

export const book = {
  title: "System Design",
  titleLines: ["System", "Design"],
  subtitle: "An illustrated field guide",
  series: "ENGINEERING FIELD NOTES",
  volume: "VOL. 01",
  edition: "FIRST EDITION",
  site: "https://systemdesign.visualdsa.site", // No slash at the end
  description:
    "Learn system design with an illustrated guide for backend engineers, from estimates, APIs and databases to caching, scaling and full design walkthroughs.",
};

export const contentsSplit = 8; // Chapters on the first contents page

// Listed in the About panel.
export const links = [
  {
    icon: "x",
    title: "@DevSandeepSingh",
    note: "Follow me on X",
    url: "https://x.com/DevSandeepSingh",
  },
  {
    icon: "book",
    title: "Learn DSA visually",
    note: "visualdsa.site",
    url: "https://visualdsa.site",
  },
] as const;

type Palette = {
  paper: string;
  desk: string;
  bar: string;
  ink: string;
  muted: string;
  accent: string;
  line: string;
  wash: string;
  nib: string; // Pen ink
  ruled: string; // Horizontal paper lines
  "margin-rule": string; // Vertical line beside the text
};
const cream: Palette = {
  paper: "#faf7eb",
  desk: "#eeeee5",
  bar: "#faf9f3",
  ink: "#233858",
  muted: "#586570",
  accent: "#99503e",
  line: "#c8c9bd",
  wash: "#e8e9dc",
  nib: "#274e86",
  ruled: "#9692a220",
  "margin-rule": "#bd746d66",
};
// The names appear in the theme panel and are saved as the reader's choice.
// Set dark for a theme with light text on dark paper.
export const themes = {
  Cream: { dark: false, colors: cream },
  White: {
    dark: false,
    colors: {
      ...cream,
      paper: "#fff",
      desk: "#e9eced",
      bar: "#fafbfc",
      ink: "#202c39",
      muted: "#55626c",
      line: "#c7cdd0",
      wash: "#e9edf1",
    },
  },
  Midnight: {
    dark: true,
    colors: {
      ...cream,
      paper: "#242a32",
      desk: "#191e24",
      bar: "#20262d",
      ink: "#e4eaf2",
      muted: "#b0bfcc",
      accent: "#eca998",
      line: "#505e69",
      wash: "#303c48",
      nib: "#a8c9ff",
      ruled: "#d9e5fa12",
      "margin-rule": "#e68f8560",
    },
  },
  Sage: {
    dark: false,
    colors: {
      ...cream,
      paper: "#e9efdf",
      desk: "#d7dfd0",
      bar: "#f0f4e9",
      ink: "#293e32",
      muted: "#4d6354",
      line: "#b4c3ad",
      wash: "#dce6d2",
      nib: "#305c51",
    },
  },
  "Blue mist": {
    dark: false,
    colors: {
      ...cream,
      paper: "#eaf2f9",
      desk: "#d3e0eb",
      bar: "#f2f7fb",
      ink: "#223951",
      muted: "#4b6175",
      line: "#b4c7d7",
      wash: "#dce8f2",
      nib: "#254d91",
    },
  },
} satisfies Record<string, { dark: boolean; colors: Palette }>;
export type Theme = keyof typeof themes;

// What a reader gets before choosing anything.
export const defaults: { theme: Theme; textSize: number } = {
  theme: "Cream",
  textSize: 15, // Must be one of textSizes
};
export const textSizes = [12, 13, 14, 15, 16, 18, 20, 22]; // px, smallest first
export const facingPagesMinWidth = 850; // px; wider windows start with two pages

// Phones, upright or sideways: one page and a bottom toolbar.
// Keep this the same as the last media query in reader.css.
export const compactScreen =
  "(max-width: 680px), (max-width: 950px) and (max-height: 500px)";

export const animation = {
  openCover: 620, // ms
  turnPage: 900, // ms
};

export const swipe = {
  maxDuration: 420, // ms
  minDistance: 70, // px
  horizontalRatio: 2, // Sideways travel must exceed vertical travel by this much
};

// Placement of the Highlight / Underline popup, in px.
export const selectionPopup = {
  sideInset: 105, // Its center stays this far from the window's sides
  topInset: 8,
  offsetAbove: 47,
  offsetBelow: 28, // On touch screens, clear of the phone's own menu and handles
  bottomInset: 140, // Clear of the floating toolbar
};

export const pen = {
  width: 1.9,
  eraserRadius: 9, // px
};
export const paper = {
  maxScale: 1.3,
  widthRatio: 0.91, // Share of the sheet used by the text column
};

// Changing anything below affects data that readers have already saved.

// Saved handwriting is positioned against this width. Changing it moves old ink.
export const printWidth = 440; // px

// Renaming a key or database makes the old saved data unreachable.
export const storageKeys = {
  lastPage: "margin-ribbon",
  theme: "margin-theme",
  view: "margin-view",
  textSize: "margin-type-size",
  focus: "margin-focus",
  sound: "margin-sound",
};
export const databases = {
  marks: { name: "margin-notes", store: "marks" },
  ink: { name: "margin-notes-ink", store: "strokes" },
};
