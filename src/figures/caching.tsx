// Diagrams for chapter 6.
import { Arrow, Box, Label, sequence, Store, Strip, type Figure } from "./kit";

export const caching: Record<string, Figure> = {
  "cache-locations": {
    height: 108,
    alt: "A request passes from the browser to the CDN, the service, the shared cache and the database. Each of them can hold a copy.",
    draw: () => (
      <>
        {[
          ["Browser", "one customer"],
          ["CDN", "one region"],
          ["Service", "local memory"],
          ["Redis", "all instances"],
        ].map(([label, sub], i) => (
          <g key={label}>
            <Box at={[4 + i * 90, 24]} size={[74, 50]} label={label} sub={sub} filled />
            <Arrow path={[[80 + i * 90, 49], [92 + i * 90, 49]]} />
          </g>
        ))}
        <Store at={[364, 18]} size={[72, 62]} label="Database" sub="source" />
        <Label at={[4, 100]} anchor="start" size={11.5} soft>less work, less control</Label>
        <Label at={[436, 100]} anchor="end" size={11.5} soft>more work, current data</Label>
      </>
    ),
  },
  "cache-aside": sequence(
    "The service reads pan-28 from the cache and finds nothing. It reads the product from the database and stores it in the cache. The next read of pan-28 is answered by the cache.",
    ["Cache", "Service", "Database"],
    [
      [1, 0, "get pan-28"],
      [0, 1, "nothing", true],
      [1, 2, "select pan-28"],
      [2, 1, "product", true],
      [1, 0, "store for 5 minutes"],
      [1, 0, "get pan-28 (later)"],
      [0, 1, "product", true],
    ],
  ),
  "write-patterns": sequence(
    "With write-through, the cache stores the value in the database before the write is confirmed. With write-behind, the write is confirmed first and the database is updated later.",
    ["Service", "Cache", "Database"],
    [
      [0, 1, "write-through"],
      [1, 2, "store"],
      [2, 1, "stored", true],
      [1, 0, "confirmed", true],
      [0, 1, "write-behind"],
      [1, 0, "confirmed", true],
      [1, 2, "store later"],
    ],
  ),
  "invalidation-race": sequence(
    "The reader finds no cached value and reads the price 40 from the database. The writer changes the price to 45 and deletes the cached value. The reader then stores the price 40 in the cache.",
    ["Reader", "Cache", "Database", "Writer"],
    [
      [0, 1, "get: nothing"],
      [0, 2, "read price: 40"],
      [3, 2, "set price 45"],
      [3, 1, "delete"],
      [0, 1, "store 40"],
    ],
  ),
  stampede: {
    height: 164,
    alt: "Four requests find that the home page entry has expired. Each of them sends the same query to the database.",
    draw: () => (
      <>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Box at={[4, 4 + i * 40]} size={[92, 30]} label="Request" />
            <Arrow path={[[98, 19 + i * 40], [170, 19 + i * 40]]} />
            <Label at={[134, 13 + i * 40]} size={11.5}>miss</Label>
            <Arrow path={[[250, 19 + i * 40], [336, 58 + i * 14]]} />
          </g>
        ))}
        <rect x="173" y="4" width="75" height="150" rx="4" strokeDasharray="5 4" />
        <Label at={[210.5, 76]}>Cache</Label>
        <Label at={[210.5, 92]} size={10.5} soft>expired</Label>
        <Store at={[340, 42]} size={[96, 74]} label="Database" sub="same query" />
      </>
    ),
  },
  "hot-key-local": {
    height: 150,
    alt: "Three service instances each hold a local copy of pan-28 for one second. They read the shared cache only when the copy has expired.",
    draw: () => (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Label at={[4, 28 + i * 50]} anchor="start" size={12}>requests</Label>
            <Arrow path={[[56, 24 + i * 50], [102, 24 + i * 50]]} />
            <Box at={[105, 4 + i * 50]} size={[150, 40]} label={"Instance " + (i + 1)} sub="local copy, 1 second" filled />
            <Arrow path={[[257, 24 + i * 50], [333, 58 + i * 16]]} dashed />
          </g>
        ))}
        <Store at={[336, 40]} size={[100, 70]} label="Redis" sub="pan-28" />
      </>
    ),
  },
  "cache-failure": {
    height: 104,
    alt: "With the cache, the database receives 700 queries per second, below its capacity of 1,500. Without the cache, it receives 13,020.",
    draw: () => {
      const x = (queries: number) => 104 + queries * 0.0212;
      return (
        <>
          {(
            [
              ["With the cache", 700, "700"],
              ["Without it", 13020, "13,020"],
            ] as const
          ).map(([label, load, text], i) => (
            <g key={label}>
              <Label at={[96, 41 + i * 36]} anchor="end" size={12}>{label}</Label>
              <rect x="104" y={26 + i * 36} width={x(load) - 104} height="22" rx="2" className="filled" />
              <Label at={[x(load) + (i ? 6 : 28), 41 + i * 36]} anchor="start" size={12}>{text}</Label>
            </g>
          ))}
          <path d={`M${x(1500)} 18V96`} strokeDasharray="5 4" />
          <Label at={[x(1500), 12]} size={11.5}>capacity 1,500</Label>
        </>
      );
    },
  },
  "sorted-set": {
    height: 104,
    alt: "Before the change, pot-3 has 912 views, pan-28 has 911 and lid-7 has 640. After two more views, pan-28 has 913 and is first.",
    draw: () => (
      <>
        {[
          { x: 4, title: "before", rows: [["pot-3", "912"], ["pan-28", "911"], ["lid-7", "640"]] },
          { x: 276, title: "after", rows: [["pan-28", "913"], ["pot-3", "912"], ["lid-7", "640"]] },
        ].map(({ x, title, rows }) => (
          <g key={title}>
            <Label at={[x + 80, 14]} size={12} soft>{title}</Label>
            {rows.map((cells, i) => (
              <Strip key={cells[0]} at={[x, 22 + i * 26]} cells={cells} widths={[100, 60]} height={24} filled={cells[0] === "pan-28"} />
            ))}
          </g>
        ))}
        <Arrow path={[[172, 60], [268, 60]]} />
        <Label at={[220, 52]} size={12}>two views</Label>
      </>
    ),
  },
  "cdn-edge": {
    height: 150,
    alt: "Customers in Mumbai and Berlin are served by an edge near them. The edges obtain missing files from the origin.",
    draw: () => (
      <>
        {["Mumbai", "Berlin"].map((city, i) => (
          <g key={city}>
            <Box at={[4, 10 + i * 84]} size={[98, 46]} label="Customers" sub={city} />
            <Arrow path={[[104, 33 + i * 84], [166, 33 + i * 84]]} />
            <Label at={[135, 26 + i * 84]} size={11.5}>short</Label>
            <Box at={[169, 10 + i * 84]} size={[98, 46]} label="Edge" sub={city} filled />
            <Arrow path={[[269, 33 + i * 84], [335, 62 + i * 26]]} dashed />
          </g>
        ))}
        <Label at={[300, 79]} size={11.5} soft>misses</Label>
        <Store at={[338, 40]} size={[98, 70]} label="Origin" sub="object storage" />
      </>
    ),
  },
};
