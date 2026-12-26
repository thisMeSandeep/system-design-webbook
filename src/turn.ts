// Turns a sheet of paper: it has a page on each side, bends as it moves, and
// lands on the other half of the book.
//
// The sheet is cut into upright strips, each attached to the one nearer the
// spine. Turning every strip a little further than its neighbour bends the paper.
import { animation } from "./config";

const strips = 12;
const steps = 30; // Keyframes; the browser fills in between them
const bend = 0.2; // How far the outer edge runs ahead, then lags; 0 is a stiff board

const smooth = (t: number) => t * t * (3 - 2 * t);
// Angle of the paper at a distance from the spine (0 to 1), from 0 to 180 degrees.
// The reader lifts the outer edge first. On the way down, air holds it back.
function angle(t: number, distance: number) {
  const curl = 0.8 * Math.sin(2 * Math.PI * t) + 0.35 * Math.sin(Math.PI * t);
  return 180 * (smooth(t) + bend * distance * curl);
}
const radians = (degrees: number) => (degrees * Math.PI) / 180;
// Where the outer edge is, seen from above: 1 at its starting side, -1 at the other.
function reach(t: number) {
  let sum = 0;
  for (let i = 1; i <= strips; i++) sum += Math.cos(radians(angle(t, i / strips)));
  return sum / strips;
}

export type Turn = {
  host: HTMLElement; // Empty layer over the spread, filled only during a turn
  before: HTMLElement[]; // copyPages() from just before the page changed
  forward: boolean;
};

export function copyPages(host: HTMLElement) {
  const scrolled = host.closest("main")!.scrollTop;
  return [...host.parentElement!.children]
    .filter((el) => el.classList.contains("paper-frame"))
    .map((el) => {
      const copy = el.cloneNode(true) as HTMLElement;
      copy.querySelector("article")?.removeAttribute("data-page");
      // The desk returns to the top of the new page. Keep the old one in place.
      copy.style.top = -scrolled + "px";
      return copy;
    });
}

// Returns a function that ends the turn early.
export function turnPage({ host, before, forward }: Turn) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const after = copyPages(host);
  const facing = host.parentElement!.dataset.view === "double";
  const width = host.getBoundingClientRect().width / (facing ? 2 : 1);
  // Browsers round the position of each nested strip. Whole pixels keep those
  // roundings from adding up; the last strip takes what is left.
  const strip = Math.ceil(width / strips);
  const running: Animation[] = [];
  // With one page showing, going back lays the earlier page down from the left.
  const reverse = !facing && !forward;
  const hingeLeft = forward || !facing;

  function add(parent: HTMLElement, className: string, style: object = {}) {
    const el = document.createElement("div");
    el.className = className;
    Object.assign(el.style, style);
    parent.append(el);
    return el;
  }
  function animate(el: HTMLElement, frame: (t: number) => Keyframe) {
    running.push(
      el.animate(
        Array.from({ length: steps + 1 }, (_, i) =>
          frame(reverse ? 1 - i / steps : i / steps),
        ),
        { duration: animation.turnPage, fill: "both" },
      ),
    );
  }
  function print(parent: HTMLElement, page: HTMLElement | undefined, x: number) {
    const sheet = add(parent, "turn-print", {
      left: -x + "px",
      width: width + "px",
    });
    if (page) sheet.append(page.cloneNode(true));
  }

  const [oldLeft, oldRight] = before,
    [newLeft, newRight] = after;
  // The page that stays in view until the sheet covers it.
  const covered = facing ? (forward ? oldLeft : oldRight) : oldLeft;
  if (facing || reverse)
    print(
      add(host, "turn-still", {
        left: facing && !forward ? width + "px" : "0",
        width: width + "px",
      }),
      covered,
      0,
    );

  // The sheet's shadow falls on whichever half it is leaning over.
  for (const right of facing ? [false, true] : [true]) {
    const shadow = add(host, "turn-shadow " + (right ? "right" : "left"), {
      left: facing && right ? width + "px" : "0",
      width: width + "px",
    });
    animate(add(shadow, "turn-cast"), (t) => {
      const lean = reach(t) * (right === hingeLeft ? 1 : -1);
      return {
        // Widest and faintest when the sheet is high above the page.
        opacity: Math.min(1, Math.sin(Math.PI * t) * 1.6) * (lean > 0 ? 1 : Math.max(0, 1 + lean * 4)),
        transform: `scaleX(${Math.max(0, lean) * 1.12 + 0.24 * Math.sin(Math.PI * t)})`,
      };
    });
  }

  const leaf = add(host, "turn-leaf");
  // Look from the reader's end of the book, so the sheet rises away from them.
  const eye = Math.min(host.clientHeight, window.innerHeight);
  leaf.style.perspectiveOrigin = "50% " + eye + "px";
  if (!facing)
    // There is no left page to land on, so the sheet leaves the desk instead.
    animate(leaf, (t) => ({ opacity: Math.min(1, Math.max(0, (0.9 - t) / 0.3)) }));

  const front = facing ? (forward ? oldRight : oldLeft) : forward ? oldLeft : newLeft;
  const back = facing ? (forward ? newLeft : newRight) : undefined;
  let parent = leaf;
  for (let i = 0; i < strips; i++) {
    const own = i < strips - 1 ? strip : width - strip * i;
    const piece = add(parent, "turn-strip", {
      width: own + "px",
      left:
        (hingeLeft ? (i ? strip : facing ? width : 0) : i ? -own : width - own) +
        "px",
      transformOrigin: hingeLeft ? "0 50%" : "100% 50%",
    });
    animate(piece, (t) => {
      const change = angle(t, (i + 1) / strips) - (i ? angle(t, i / strips) : 0);
      return { transform: `rotateY(${hingeLeft ? -change : change}deg)` };
    });
    const fromSpine = i * strip,
      toSpine = width - fromSpine - own;
    for (const [page, side, x] of [
      [front, "front", hingeLeft ? fromSpine : toSpine],
      [back, "back", hingeLeft ? toSpine : fromSpine],
    ] as const) {
      // Neighbours overlap a little so no gap shows between them.
      const face = add(piece, "turn-face " + side);
      print(face, page, x - 1);
      // Each edge gets the shade of the paper there and fades towards the other
      // edge, so the strips look like one smooth curve.
      for (const edge of [i, i + 1]) {
        const onRight = (edge > i) === (hingeLeft === (side === "front"));
        animate(add(face, "turn-shade " + (onRight ? "right" : "left")), (t) => ({
          opacity:
            (side === "front" ? 0.27 : 0.17) *
            Math.sin(radians(angle(t, edge / strips))),
        }));
      }
    }
    parent = piece;
  }

  function stop() {
    running.forEach((a) => a.cancel());
    host.replaceChildren();
  }
  Promise.all(running.map((a) => a.finished)).then(stop, () => {});
  return stop;
}
