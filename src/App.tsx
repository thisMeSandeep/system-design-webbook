import {
  Fragment,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  animation,
  book,
  compactScreen,
  defaults,
  facingPagesMinWidth,
  links,
  printWidth,
  selectionPopup,
  storageKeys,
  swipe,
  textSizes,
  themes,
  type Theme,
} from "./config";
import { Icon, CoverDiagram, DeskSketch } from "./Art";
import { Sheet, MarkContext } from "./Sheet";
import { locate, type Mark, type Segment } from "./marks";
import { backMatter, chapters, frontMatter, pageIndex, pages } from "./pages";
import { Paper, type Stroke, type Tool } from "./Ink";
import { ink, readMarks, writeMark } from "./storage";
import { playSound, stopSound } from "./sounds";
import { copyPages, turnPage } from "./turn";
import { pageDescription, pageTitle, pageUrl } from "./meta";
import { currentPage, follow, pageAddress } from "./routes";

const twoDigits = (n: number) => String(n).padStart(2, "0");
const inBrowser = typeof window !== "undefined"; // False while prerendering
function lastPage() {
  try {
    return pageIndex(localStorage.getItem(storageKeys.lastPage) ?? "");
  } catch {
    return -1;
  }
}
const themeNames = Object.keys(themes) as Theme[];
function themeStyle(theme: Theme) {
  return {
    colorScheme: themes[theme].dark ? "dark" : undefined,
    ...Object.fromEntries(
      Object.entries(themes[theme].colors).map(([k, v]) => ["--" + k, v]),
    ),
  } as CSSProperties;
}
const settingsStyle = {
  "--open-cover-time": animation.openCover + "ms",
  "--print-width": printWidth + "px",
} as CSSProperties;
function savedTheme(): Theme {
  try {
    return (
      themeNames.find((t) => t === localStorage.getItem(storageKeys.theme)) ??
      defaults.theme
    );
  } catch {
    return defaults.theme;
  }
}
type View = "single" | "double";
function preference(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function initialView(): View {
  const saved = preference(storageKeys.view);
  return saved === "double" || saved === "single"
    ? saved
    : inBrowser && window.innerWidth >= facingPagesMinWidth
      ? "double"
      : "single";
}
const compactQuery = inBrowser ? window.matchMedia(compactScreen) : null;
function watchCompact(changed: () => void) {
  compactQuery?.addEventListener("change", changed);
  return () => compactQuery?.removeEventListener("change", changed);
}
type Panel =
  | "Page setup"
  | "Notebook tools"
  | "Paper theme"
  | "Contents"
  | "Annotations"
  | "Reader guide"
  | "About"
  | null;
type SelectionInfo = {
  page: string;
  segments: Segment[];
  quote: string;
  x: number;
  y: number;
  bottom: number;
};
function Cover({ open, leaving }: { open: () => void; leaving: boolean }) {
  return (
    <div className={"cover-stage" + (leaving ? " leaving" : "")}>
      <div className="book-model">
        <div className="back-board" />
        <div className="page-edges" />
        <div className="cloth-ribbon" />
        <button
          className="front-board"
          onClick={open}
          aria-label={"Open " + book.title + " notebook"}
        >
          <span className="cloth-spine" />
          <span className="cover-print">
            <span className="cover-meta">
              <span>{book.series}</span>
              <span>{book.volume}</span>
            </span>
            <span className="cover-title">
              {book.titleLines.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </span>
            <span className="cover-subtitle">{book.subtitle}</span>
            <CoverDiagram />
            <span className="cover-imprint">
              <span className="imprint-symbol">✳</span>{" "}
              <span className="edition">{book.edition}</span>
            </span>
          </span>
        </button>
      </div>
      <div className="pencil-note" aria-hidden="true">
        Click to open
        <svg viewBox="0 0 88 55" fill="none">
          <path
            d="M78 5C76 34 45 43 10 33m0 0 9-4m-9 4 6 8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
export function App({ start }: { start: number }) {
  const [page, setPage] = useState(start),
    [last, setLast] = useState(lastPage);
  const [chosenView, setView] = useState<View>(initialView);
  const compact = useSyncExternalStore(
    watchCompact,
    () => !!compactQuery?.matches,
    () => true,
  );
  const view = compact ? "single" : chosenView;
  const [textSize, setTextSize] = useState(() => {
    const size = Number(preference(storageKeys.textSize));
    return textSizes.includes(size) ? size : defaults.textSize;
  });
  const count = view === "double" ? 2 : 1;
  const first = page < 0 ? -1 : page - (page % count);
  const lastVisible = Math.min(pages.length - 1, first + count - 1);
  const visible =
    page < 0
      ? []
      : Array.from({ length: lastVisible - first + 1 }, (_, i) => first + i);
  const range =
    first === lastVisible
      ? twoDigits(first + 1)
      : twoDigits(first + 1) + "–" + twoDigits(lastVisible + 1);
  const [theme, setTheme] = useState<Theme>(savedTheme);
  const [tool, setTool] = useState<Tool>("read");
  const [strokes, setStrokes] = useState<Stroke[]>([]),
    [inkReady, setInkReady] = useState(false);
  const [focusMode, setFocusMode] = useState(
    () => preference(storageKeys.focus) === "on",
  );
  const [soundOn, setSoundOn] = useState(
    () => preference(storageKeys.sound) !== "off",
  );
  const focusToggle = useRef<HTMLButtonElement>(null);
  function toggleFocus() {
    const next = !focusMode;
    setFocusMode(next);
    try {
      localStorage.setItem(storageKeys.focus, next ? "on" : "off");
    } catch {
      /* Keep the preference for this session. */
    }
    focusToggle.current?.focus({ preventScroll: true });
  }
  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    if (!next) stopSound();
    try {
      localStorage.setItem(storageKeys.sound, next ? "on" : "off");
    } catch {
      /* Keep the preference for this session. */
    }
  }
  const [fullscreen, setFullscreen] = useState(false);
  const [panel, setPanel] = useState<Panel>(null),
    [marks, setMarks] = useState<Mark[]>([]);
  const [picked, setPicked] = useState<SelectionInfo | null>(null),
    [active, setActive] = useState<{ id: string; x: number; y: number } | null>(
      null,
    );
  const [opening, setOpening] = useState(false);
  const turning = useRef<HTMLDivElement>(null),
    stopTurn = useRef(() => {});
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null),
    timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const stage = useRef<HTMLDivElement>(null),
    touch = useRef<{ x: number; y: number; t: number } | null>(null);
  const clear = () => {
    setPicked(null);
    setActive(null);
    window.getSelection()?.removeAllRanges();
  };
  function remember(next: number) {
    setPage(next);
    if (next >= 0) {
      setLast(next);
      try {
        localStorage.setItem(storageKeys.lastPage, pages[next].id);
      } catch {
        /* Browser storage is unavailable. */
      }
    }
  }
  function go(next: number, animate = true) {
    clear();
    setPanel(null);
    clearTimeout(timer.current);
    stopTurn.current();
    setOpening(false);
    if (next < -1 || next >= pages.length) return;

    if (soundOn && animate && next >= 0 && next - (next % count) !== first)
      playSound("pageTurn");
    if (animate && page < 0 && next >= 0) {
      setOpening(true);
      timer.current = setTimeout(
        () => setOpening(false),
        animation.openCover,
      );
    } else if (
      animate &&
      page >= 0 &&
      next >= 0 &&
      next - (next % count) !== first
    ) {
      const host = turning.current!,
        before = copyPages(host),
        forward = next > page;
      // The new pages are on the desk, but not yet painted, by the next frame.
      const frame = requestAnimationFrame(() => {
        stopTurn.current = turnPage({ host, before, forward });
      });
      stopTurn.current = () => cancelAnimationFrame(frame);
    }
    remember(next);
    if (currentPage() !== next)
      history.pushState(null, "", pageAddress(next));
    stage.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
  }
  const open = () => go(last >= 0 ? last : 0);
  function move(dir: number, animate = true) {
    if (page < 0) {
      if (dir > 0) open();
      return;
    }
    const next = first + dir * count;
    if (next < pages.length) go(Math.max(-1, next), animate);
  }
  useEffect(() => {
    const syncFullscreen = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", syncFullscreen);
    ink
      .all()
      .then((data) => {
        setStrokes(data);
        setInkReady(true);
      })
      .catch(() =>
        setError("Handwriting storage is unavailable in this browser."),
      );
    const travel = () => {
      stopTurn.current();
      setPage(currentPage());
      setOpening(false);
      setPanel(null);
      clear();
    };
    window.addEventListener("popstate", travel);
    readMarks()
      .then(setMarks)
      .catch(() =>
        setError("Saved annotations are unavailable in this browser."),
      );
    return () => {
      stopSound();
      stopTurn.current();
      document.removeEventListener("fullscreenchange", syncFullscreen);
      window.removeEventListener("popstate", travel);
      clearTimeout(timer.current);
    };
  }, []);
  // Bookmarks and share menus use these.
  useEffect(() => {
    document.title = pageTitle(page);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", pageUrl(page));
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", pageDescription(page));
  }, [page]);
  // A zoomed page can be dragged in any direction. See .spread in reader.css.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const zoom = () =>
      stage.current?.toggleAttribute("data-zoomed", viewport.scale > 1.01);
    viewport.addEventListener("resize", zoom);
    return () => viewport.removeEventListener("resize", zoom);
  }, []);
  useEffect(() => {
    const el = dialog.current;
    if (panel && !el?.open) el?.showModal();
    if (!panel && el?.open) el.close();
  }, [panel]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (panel || e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return;
      if (
        e.defaultPrevented ||
        e.isComposing ||
        (e.target instanceof Element &&
          e.target.closest(
            "input,textarea,select,[contenteditable]:not([contenteditable=false])",
          ))
      )
        return;
      if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        if (!e.repeat) toggleFocus();
        return;
      }
      if (e.key === "Escape") {
        if (focusMode) toggleFocus();
        clear();
        return;
      }
      if (window.getSelection()?.toString()) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        move(e.key === "ArrowRight" ? 1 : -1, !e.repeat);
      }
      if (
        page < 0 &&
        e.key === "Enter" &&
        !(e.target as Element)?.closest("button,a")
      )
        open();
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  useEffect(() => {
    function collect() {
      const sel = window.getSelection();
      if (!sel?.rangeCount || sel.isCollapsed) {
        setPicked(null);
        return;
      }
      const range = sel.getRangeAt(0);
      const el = (node: Node) =>
        node.nodeType === 1 ? (node as Element) : node.parentElement;
      const sheet = el(range.startContainer)?.closest<HTMLElement>(
        "article[data-page]",
      );
      if (
        !sheet ||
        !stage.current?.contains(sheet) ||
        !sheet.contains(range.endContainer)
      ) {
        setPicked(null);
        return;
      }
      const segments: Segment[] = [],
        parts: string[] = [];
      sheet.querySelectorAll<HTMLElement>("[data-block]").forEach((block) => {
        if (!range.intersectsNode(block)) return;
        const portion = document.createRange();
        portion.selectNodeContents(block);
        function offset(node: Node, pos: number) {
          const r = portion.cloneRange();
          r.setEnd(node, pos);
          return r.toString().length;
        }
        const start = block.contains(range.startContainer)
          ? offset(range.startContainer, range.startOffset)
          : 0;
        const end = block.contains(range.endContainer)
          ? offset(range.endContainer, range.endOffset)
          : portion.toString().length;
        if (end > start) {
          const quote = block.textContent!.slice(start, end);
          segments.push({ block: block.dataset.block!, start, end, quote });
          parts.push(quote);
        }
      });
      if (!segments.length) {
        setPicked(null);
        return;
      }
      const box = range.getBoundingClientRect();
      setActive(null);
      setPicked({
        page: pages[Number(sheet.dataset.page)].id,
        segments,
        quote: parts.join(" "),
        x: box.left + box.width / 2,
        y: box.top,
        bottom: box.bottom,
      });
    }
    document.addEventListener("selectionchange", collect);
    window.addEventListener("scroll", collect, true);
    return () => {
      document.removeEventListener("selectionchange", collect);
      window.removeEventListener("scroll", collect, true);
    };
  }, []);
  async function add(kind: Mark["kind"]) {
    if (!picked) return;
    const { segments, quote, page } = picked;
    if (soundOn) playSound(kind);
    const mark = {
      id: Array.from(crypto.getRandomValues(new Uint32Array(4)), (n) =>
        n.toString(16).padStart(8, "0"),
      ).join(""),
      page,
      segments,
      quote,
      kind,
    };
    clear();
    try {
      await writeMark(mark);
      setMarks((prev) => [...prev, mark]);
    } catch {
      setError("This mark could not be saved. Please try again.");
    }
  }
  async function remove(id: string) {
    const m = marks.find((m) => m.id === id);
    if (!m) return;
    try {
      await writeMark(m, true);
      setMarks((prev) => prev.filter((m) => m.id !== id));
      clear();
    } catch {
      setError("This mark could not be removed. Please try again.");
    }
  }
  async function changeInk(add: Stroke[], remove: Stroke[]) {
    const ids = new Set(remove.map((s) => s.id));
    setStrokes((prev) => [...prev.filter((s) => !ids.has(s.id)), ...add]);
    try {
      await ink.update(add, [...ids]);
    } catch {
      setError("The ink change could not be saved. Please try again.");
      const added = new Set(add.map((s) => s.id));
      setStrokes((prev) => [
        ...prev.filter((s) => !added.has(s.id)),
        ...remove.filter((s) => !prev.some((old) => old.id === s.id)),
      ]);
    }
  }
  function chooseTheme(t: Theme) {
    setTheme(t);
    try {
      localStorage.setItem(storageKeys.theme, t);
    } catch {
      setError("This theme is available for the current session.");
    }
  }
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setError("The browser could not enter or exit fullscreen.");
    }
  }
  function chooseView(value: View) {
    clear();
    stopTurn.current();
    setOpening(false);
    setView(value);
    try {
      localStorage.setItem(storageKeys.view, value);
    } catch {
      setError("The page layout is set for this session.");
    }
  }
  function sizeType(step: number) {
    const value = textSizes[textSizes.indexOf(textSize) + step];
    if (value === undefined) return;
    clear();
    setTextSize(value);
    try {
      localStorage.setItem(storageKeys.textSize, String(value));
    } catch {
      setError("The text size is set for this session.");
    }
  }
  function sheet(n: number) {
    return (
      <MarkContext.Provider
        key={n}
        value={{
          marks: placed
            .filter((m) => m.page === pages[n].id)
            .map((m) => ({ ...m, segments: m.found })),
          select: (id, el) => {
            const r = el.getBoundingClientRect();
            setActive({ id, x: r.left + r.width / 2, y: r.top });
          },
        }}
      >
        <Paper
          page={pages[n].id}
          tool={tool}
          side={view === "single" ? "only" : n % 2 ? "right" : "left"}
          textSize={textSize}
          strokes={strokes.filter((s) => s.page === pages[n].id)}
          change={changeInk}
        >
          <Sheet
            n={n}
            go={go}
            turnPage={() =>
              lastVisible === pages.length - 1 ? go(0) : move(1)
            }
            atEnd={lastVisible === pages.length - 1}
          />
        </Paper>
      </MarkContext.Provider>
    );
  }
  function down(e: ReactPointerEvent) {
    const frame = (e.target as Element).closest<HTMLElement>(".paper-frame");
    const selected = pages.findIndex((p) => p.id === frame?.dataset.pageId);
    if (selected !== page && visible.includes(selected)) {
      remember(selected);
      history.replaceState(null, "", pageAddress(selected));
    }
    if (tool === "read" && e.pointerType === "touch")
      touch.current = { x: e.clientX, y: e.clientY, t: Date.now() };
  }
  function up(e: ReactPointerEvent) {
    const s = touch.current;
    touch.current = null;
    if (
      !s ||
      (window.visualViewport?.scale ?? 1) > 1.01 || // Panning a zoomed page
      Date.now() - s.t > swipe.maxDuration ||
      window.getSelection()?.toString() ||
      picked
    )
      return;
    const dx = e.clientX - s.x,
      dy = e.clientY - s.y;
    if (
      Math.abs(dx) > swipe.minDistance &&
      Math.abs(dx) > swipe.horizontalRatio * Math.abs(dy)
    )
      move(dx < 0 ? 1 : -1);
  }
  // Marks on pages that no longer exist stay in storage but are not listed.
  const placed = marks
    .map((m) => ({ ...m, index: pageIndex(m.page) }))
    .filter((m) => m.index >= 0)
    .map((m) => ({ ...m, found: locate(m.segments, pages[m.index].blocks) }))
    .sort((a, b) => a.index - b.index);
  const pop = picked ?? active;
  const popTop =
    picked && window.matchMedia("(pointer: coarse)").matches
      ? Math.min(
          innerHeight - selectionPopup.bottomInset,
          picked.bottom + selectionPopup.offsetBelow,
        )
      : (pop?.y ?? 0) - selectionPopup.offsetAbove;
  const showPanel = (p: Panel) => {
    clear();
    setPanel(p);
  };
  const libraryActions = (
    <>
      <button
        title="Contents"
        aria-label="Contents"
        onClick={() => showPanel("Contents")}
      >
        <Icon name="list" />
        <span>Contents</span>
      </button>
      <button
        title="Annotations"
        aria-label="Annotations"
        onClick={() => showPanel("Annotations")}
      >
        <Icon name="marker" />
        <span>Annotations</span>
      </button>
      <button
        title="Page setup"
        aria-label="Page setup"
        onClick={() => showPanel("Page setup")}
      >
        <span className="type-icon" aria-hidden="true">
          Aa
        </span>
        <span>Page setup</span>
      </button>
      <button
        title="Paper theme"
        aria-label="Paper theme"
        onClick={() => showPanel("Paper theme")}
      >
        <Icon name="theme" />
        <span>Theme</span>
      </button>
      <button
        title={soundOn ? "Mute notebook sounds" : "Enable notebook sounds"}
        aria-label="Notebook sounds"
        aria-pressed={soundOn}
        onClick={toggleSound}
      >
        <Icon name={soundOn ? "volume" : "muted"} />
        <span>Sound {soundOn ? "on" : "off"}</span>
      </button>
      <button
        title="Reader guide"
        aria-label="Reader guide"
        onClick={() => showPanel("Reader guide")}
      >
        <Icon name="key" />
        <span>Guide</span>
      </button>
      <button
        title="About"
        aria-label="About"
        onClick={() => showPanel("About")}
      >
        <Icon name="info" />
        <span>About</span>
      </button>
      {page >= 0 && inBrowser && document.fullscreenEnabled && (
        <button
          title={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          onClick={() => {
            setPanel(null);
            toggleFullscreen();
          }}
        >
          <Icon name={fullscreen ? "shrink" : "expand"} />
          <span>{fullscreen ? "Exit fullscreen" : "Fullscreen"}</span>
        </button>
      )}
      {page >= 0 && (
        <button
          title="Close notebook"
          aria-label="Close notebook"
          onClick={() => go(-1)}
        >
          <Icon name="cover" />
          <span>Close book</span>
        </button>
      )}
    </>
  );
  return (
    <div
      className={"app" + (page >= 0 ? " reading" : "")}
      data-theme={theme}
      data-dark={themes[theme].dark}
      style={{ ...settingsStyle, ...themeStyle(theme) }}
      data-focus={focusMode}
    >
      <button
        className="focus-toggle"
        ref={focusToggle}
        aria-label="Focus mode"
        aria-keyshortcuts="F"
        aria-pressed={focusMode}
        title={focusMode ? "Show sidebars (F)" : "Hide sidebars (F)"}
        onClick={toggleFocus}
      >
        <Icon name={focusMode ? "showSides" : "hideSides"} size={17} />
      </button>
      <aside className="library-side" aria-label="Notebook">
        <nav className="side-actions" aria-label="Notebook controls">
          {libraryActions}
        </nav>
      </aside>
      <button
        className="compact-menu"
        aria-label="Notebook tools"
        title="Notebook tools"
        onClick={() => showPanel("Notebook tools")}
      >
        <Icon name="menu" />
      </button>
      <main
        className={"desk " + (page < 0 ? "closed" : "opened")}
        ref={stage}
        onPointerDown={(e) => {
          if (!(e.target as Element).closest(".marked,.selection-tools"))
            setActive(null);
        }}
      >
        {page < 0 && (
          <>
            <h1 className="visually-hidden">
              {book.title}: {book.subtitle}
            </h1>
            <DeskSketch />
            <DeskSketch second />
          </>
        )}
        <div className="workspace">
          {(page < 0 || opening) && <Cover open={open} leaving={opening} />}
          {page >= 0 && (
            <div
              className={"spread " + (opening ? "appear" : "")}
              data-view={view}
              onPointerDown={down}
              onPointerUp={up}
              onPointerCancel={() => (touch.current = null)}
            >
              <i className="reading-ribbon" aria-hidden="true" />
              {visible.map((n) => sheet(n))}
              <div className="turning" ref={turning} inert aria-hidden="true" />
            </div>
          )}
        </div>
        {page < 0 && (
          <div className="desk-controls">
            <a className="open-btn" href={pageAddress(0)} onClick={follow(open)}>
              <Icon name={last < 0 ? "book" : "ribbon"} />
              {last < 0 ? "Open notebook" : "Resume reading"}
              <Icon name="arrow" size={17} />
            </a>
          </div>
        )}
      </main>
      {page >= 0 && (
        <aside className="writing-side" aria-label="Page tools">
          <div className="tools" role="group" aria-label="Writing tools">
            {(["read", "pen", "eraser"] as const).map((t) => (
              <button
                key={t}
                title={t === "read" ? "Read" : t === "pen" ? "Pen" : "Eraser"}
                aria-label={
                  t === "read" ? "Read" : t === "pen" ? "Pen" : "Eraser"
                }
                disabled={t !== "read" && !inkReady}
                aria-pressed={tool === t}
                onClick={() => {
                  clear();
                  touch.current = null;
                  setTool(t);
                }}
              >
                <Icon name={t === "read" ? "book" : t} />
                <span>
                  {t === "read" ? "Read" : t === "pen" ? "Pen" : "Eraser"}
                </span>
              </button>
            ))}
          </div>
          <div className="side-paging">
            <button
              className="page-select"
              aria-live="polite"
              aria-label={range + " of " + pages.length + ". Open contents"}
              onClick={() => showPanel("Contents")}
            >
              <strong>{range}</strong>
              <small>of {twoDigits(pages.length)}</small>
            </button>
            <div className="turn-buttons">
              <button
                title="Previous page"
                aria-label="Previous page"
                onClick={() => move(-1)}
              >
                <Icon name="left" />
              </button>
              <button
                title="Next page"
                aria-label="Next page"
                disabled={lastVisible === pages.length - 1}
                onClick={() => move(1)}
              >
                <Icon name="right" />
              </button>
            </div>
          </div>
        </aside>
      )}
      <dialog
        aria-labelledby="panel-title"
        ref={dialog}
        onCancel={() => setPanel(null)}
        onClose={() => setPanel(null)}
        onClick={(e) => {
          if (e.target === dialog.current) setPanel(null);
        }}
      >
        <div className="panel-body">
          <div className="panel-head">
            <h2 id="panel-title">{panel}</h2>
            <button aria-label="Close panel" onClick={() => setPanel(null)}>
              <Icon name="close" />
            </button>
          </div>
          {panel === "Notebook tools" && (
            <nav className="menu-actions" aria-label="Notebook controls">
              {libraryActions}
              {page >= 0 && (
                <button
                  aria-pressed={focusMode}
                  onClick={() => {
                    setPanel(null);
                    toggleFocus();
                  }}
                >
                  <Icon name="hideSides" />
                  <span>Focus mode</span>
                </button>
              )}
            </nav>
          )}
          {panel === "Page setup" && (
            <div className="page-setup">
              {/* Phones always show one page. */}
              <fieldset hidden={compact}>
                <legend>Page layout</legend>
                <div className="layout-options">
                  {(["single", "double"] as const).map((v) => (
                    <button
                      key={v}
                      aria-pressed={view === v}
                      onClick={() => chooseView(v)}
                    >
                      <span
                        className={"layout-preview " + v}
                        aria-hidden="true"
                      >
                        <i />
                        {v === "double" && <i />}
                      </span>
                      {v === "single" ? "Single page" : "Facing pages"}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>Text size</legend>
                <div className="font-stepper">
                  <button
                    aria-label="Decrease text size"
                    disabled={textSize === textSizes[0]}
                    onClick={() => sizeType(-1)}
                  >
                    A−
                  </button>
                  <output aria-live="polite">{textSize} px</output>
                  <button
                    aria-label="Increase text size"
                    disabled={textSize === textSizes[textSizes.length - 1]}
                    onClick={() => sizeType(1)}
                  >
                    A+
                  </button>
                </div>
              </fieldset>
              <p className="type-sample" style={{ fontSize: textSize }}>
                Trace the path of a request.
              </p>
            </div>
          )}
          {panel === "Paper theme" && (
            <div className="theme-options">
              {themeNames.map((t) => (
                <button
                  key={t}
                  data-theme={t}
                  style={themeStyle(t)}
                  aria-pressed={theme === t}
                  onClick={() => chooseTheme(t)}
                >
                  <span className="theme-paper" aria-hidden="true">
                    Aa
                  </span>
                  <span>{t}</span>
                  {theme === t && <Icon name="check" size={17} />}
                </button>
              ))}
            </div>
          )}
          {panel === "Contents" && (
            <div className="panel-list">
              {[pages[0], ...frontMatter].map((p) => (
                <button key={p.id} onClick={() => go(pageIndex(p.id))}>
                  <span>{twoDigits(pageIndex(p.id) + 1)}</span>
                  {p.title}
                </button>
              ))}
              {chapters.map((c) => (
                <details
                  key={c.number}
                  open={c === (pages[page]?.chapter ?? chapters[0])}
                >
                  <summary>
                    <span>{c.number}</span>
                    {c.title}
                  </summary>
                  <button onClick={() => go(c.first)}>
                    <span>{c.number}.0</span>
                    Chapter opener
                    <small>{c.first + 1}</small>
                  </button>
                  {c.concepts.map((t) => (
                    <button
                      key={t.number}
                      aria-current={t === pages[page]?.concept}
                      onClick={() => go(t.first)}
                    >
                      <span>{t.number}</span>
                      {t.title}
                      <small>{t.first + 1}</small>
                    </button>
                  ))}
                </details>
              ))}
              {backMatter.map((p) => (
                <button key={p.id} onClick={() => go(pageIndex(p.id))}>
                  <span>{pageIndex(p.id) + 1}</span>
                  {p.title}
                </button>
              ))}
            </div>
          )}
          {panel === "Annotations" &&
            (placed.length ? (
              <div className="mark-list">
                {placed.map((m) => (
                  <div key={m.id}>
                    <button
                      onClick={() => {
                        go(m.index);
                        const [spot] = m.found;
                        if (!spot) return;
                        requestAnimationFrame(() =>
                          document
                            .querySelector(
                              'article[data-page="' +
                                m.index +
                                '"] [data-block="' +
                                spot.block +
                                '"]',
                            )
                            ?.scrollIntoView({ block: "nearest" }),
                        );
                      }}
                    >
                      <small>
                        {m.kind} · p. {twoDigits(m.index + 1)}
                        {!m.found.length && " · this text has changed"}
                      </small>
                      <span>{m.quote}</span>
                    </button>
                    <button
                      aria-label="Remove annotation"
                      onClick={() => remove(m.id)}
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p>
                Select a passage on a page and choose Highlight or Underline.
                Your saved passages will appear here.
              </p>
            ))}
          {panel === "About" && (
            <div className="about">
              <p>
                {book.title} is an illustrated guide for backend engineers,
                written by Sandeep Singh.
              </p>
              {links.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noopener">
                  <Icon name={link.icon} />
                  <span>
                    {link.title}
                    <small>{link.note}</small>
                  </span>
                  <Icon name="arrow" size={16} />
                </a>
              ))}
            </div>
          )}
          {panel === "Reader guide" && (
            <div className="guide">
              <p>
                <b>Focus mode</b>
                {compact
                  ? "Choose Focus mode in Notebook tools to hide the toolbar. The corner button brings it back."
                  : "Press F or use the corner button to hide or show the sidebars. Esc also brings them back."}
              </p>
              <p>
                <b>Notebook sounds</b>Use the speaker in Notebook tools to mute
                or enable the page and marking sounds.
              </p>
              <p>
                <b>Turn a page</b>Use the arrow buttons, your left and right
                arrow keys, or a horizontal swipe on a touch screen.
              </p>
              <p>
                <b>Mark a passage</b>Drag across text, or press and hold on a
                touch screen. Choose Highlight or Underline. Tap a mark to
                remove it.
              </p>
              <p>
                <b>Write on the page</b>Choose Pen to write or sketch with a
                mouse, stylus, or finger. Drag Eraser through a stroke to remove
                it. Choose Read to scroll, select text, or follow a link.
              </p>
              <p>
                <b>Pick up where you left off</b>Use Resume reading on the
                cover. Your marks and place are saved on this device.
              </p>
            </div>
          )}
        </div>
      </dialog>
      {pop && (
        <div
          className="selection-tools"
          style={{
            left: Math.max(
              selectionPopup.sideInset,
              Math.min(innerWidth - selectionPopup.sideInset, pop.x),
            ),
            top: Math.max(selectionPopup.topInset, popTop),
          }}
          onPointerDown={(e) => e.preventDefault()}
        >
          {picked ? (
            <>
              <button onClick={() => add("highlight")}>
                <Icon name="marker" size={15} />
                Highlight
              </button>
              <button onClick={() => add("underline")}>
                <Icon name="under" size={15} />
                Underline
              </button>
            </>
          ) : (
            active && (
              <button onClick={() => remove(active.id)}>
                <Icon name="trash" size={15} />
                Remove mark
              </button>
            )
          )}
        </div>
      )}
      {error && (
        <div className="error" role="status">
          {error}
          <button onClick={() => setError("")} aria-label="Dismiss">
            <Icon name="close" size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
