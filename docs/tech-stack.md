# Tech stack

- **App:** React, TypeScript and Vite. `npm run dev` to write, `npm run build` to publish. The build also makes `dist/notebook.html`, a single file that opens without a server.
- **Chapters:** MDX (Markdown that can use React components), in `content/`.
- **Diagrams:** SVG drawn with the shared shapes in `src/figures/kit.tsx`, so they follow the paper theme.
- **Phones:** one page at a time with a floating toolbar. The styles are in the last media query of `src/reader.css`, which must match `compactScreen` in `src/config.ts`.
- **Saved notes:** highlights and pen strokes are stored in the reader's browser, by page id.

## How pages are organised

One file is one page. Folder and file numbers set the order and the numbering.

```
content/02-request-path/00-opener.mdx            chapter 2 opener
content/02-request-path/03-dns/01-overview.mdx   2.3, first page
content/02-request-path/03-dns/02-records.mdx    2.3, second page
```

Every page exports an id. The opener also exports `chapter`, and the first page of a concept exports `concept`:

```js
export const page = { id: "dns" };
export const concept = { title: "DNS", depth: "D1" };
```

Never change a page id after publishing. Bookmarks, highlights and handwriting depend on it. Files can be renumbered freely.

## Search engines and hosting

The build writes every page as its own HTML file at `/<page id>/`, with its text, title, description and structured data already in it. It also writes `sitemap.xml`, `robots.txt` and `404.html`. The site address and description are in `src/config.ts`, titles and page descriptions come from `src/meta.ts`, and `scripts/prerender.mjs` writes the files. Old `/#<page id>` links still work.

Serve `dist/` as plain files. Do not send unknown addresses to `index.html`, because search engines would then index the cover under them. For nginx:

```nginx
server {
    server_name systemdesign.visualdsa.site;
    root /var/www/system-design/dist;
    error_page 404 /404.html;

    gzip on;
    gzip_types text/css application/javascript text/javascript application/xml image/svg+xml;

    location / {
        try_files $uri $uri/ =404;
    }
    location /assets/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
}
```

## What a page can use

- Markdown, including tables and code blocks
- `<Figure name="dns-lookup">Caption.</Figure>`, with the drawing defined in `src/figures/`
- `<KeyIdea>`, `<CommonMistakes>`, `<WorkedExample>`, `<Interview>`, `<TryIt>`

Each page should fit without scrolling in a 1440 × 900 window at the default text size. Split it if it does not.

Follow `technical-writing-guidelines.md` for the tone of all chapters.
