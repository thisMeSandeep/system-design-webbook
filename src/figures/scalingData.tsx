// Diagrams for chapter 5.
import { Arrow, Box, Label, sequence, Store, Strip, type Figure } from "./kit";

export const scalingData: Record<string, Figure> = {
  replication: {
    height: 176,
    alt: "The service sends writes and some reads to the primary. The primary sends its log to replica A and replica B. The service also reads from the replicas.",
    draw: () => (
      <>
        <Box at={[4, 64]} size={[92, 48]} label="Service" />
        <Store at={[176, 54]} size={[96, 66]} label="Primary" />
        <Store at={[340, 4]} size={[96, 62]} label="Replica A" />
        <Store at={[340, 108]} size={[96, 62]} label="Replica B" />
        <Arrow path={[[98, 88], [173, 88]]} />
        <Arrow path={[[274, 76], [337, 44]]} dashed />
        <Arrow path={[[274, 102], [337, 134]]} dashed />
        <Arrow path={[[50, 62], [50, 18], [337, 18]]} />
        <Arrow path={[[50, 114], [50, 158], [337, 158]]} />
        <Label at={[135, 81]} size={12}>writes</Label>
        <Label at={[180, 12]} size={12}>reads</Label>
        <Label at={[180, 173]} size={12}>reads</Label>
        <Label at={[306, 93]} size={12} soft>log</Label>
      </>
    ),
  },
  "sync-async": sequence(
    "With asynchronous replication, the primary confirms the commit and then sends the change to the replica. With synchronous replication, it sends the change, waits until the replica has stored it, and then confirms the commit.",
    ["Service", "Primary", "Replica"],
    [
      [0, 1, "COMMIT (asynchronous)"],
      [1, 0, "confirmed", true],
      [1, 2, "change"],
      [0, 1, "COMMIT (synchronous)"],
      [1, 2, "change"],
      [2, 1, "stored", true],
      [1, 0, "confirmed", true],
    ],
  ),
  "stale-read": sequence(
    "The service stores order 8812 on the primary, which confirms it. The service then reads order 8812 from the replica and finds nothing. The change reaches the replica afterwards.",
    ["Primary", "Service", "Replica"],
    [
      [1, 0, "insert order 8812"],
      [0, 1, "committed", true],
      [1, 2, "read order 8812"],
      [2, 1, "not found", true],
      [0, 2, "order 8812 arrives"],
    ],
  ),
  "partition-pruning": {
    height: 150,
    alt: "Six monthly partitions from July to December, drawn twice. A query for November reads only the November partition. A query for order 8812 reads all of them.",
    draw: () => (
      <>
        {[
          { y: 24, title: "created_at in November", on: (m: string) => m === "Nov" },
          { y: 100, title: "order_id = 8812", on: () => true },
        ].map(({ y, title, on }) => (
          <g key={title}>
            <Label at={[4, y - 8]} anchor="start" size={12}>{title}</Label>
            {["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month, i) => (
              <Box key={month} at={[4 + i * 73, y]} size={[67, 40]} label={month} filled={on(month)} />
            ))}
          </g>
        ))}
      </>
    ),
  },
  "shard-routing": {
    height: 178,
    alt: "Customer 51 is hashed to logical shard 317. The routing table assigns logical shards 256 to 511 to server 2, which stores the customer's orders.",
    draw: () => (
      <>
        <Box at={[4, 64]} size={[88, 48]} label="customer" sub="51" />
        <Arrow path={[[94, 88], [168, 88]]} />
        <Label at={[131, 80]} size={11.5}>hash</Label>
        <Label at={[225, 14]} size={12} soft>logical shards</Label>
        {["0 to 255", "256 to 511", "512 to 767", "768 to 1023"].map((range, i) => (
          <g key={range}>
            <Strip at={[170, 24 + i * 38]} cells={[range]} widths={[110]} height={30} filled={i === 1} />
            <Box at={[348, 24 + i * 38]} size={[88, 30]} label={"Server " + (i + 1)} filled={i === 1} />
            <Arrow path={[[282, 39 + i * 38], [346, 39 + i * 38]]} dashed={i !== 1} />
          </g>
        ))}
        <Label at={[131, 106]} size={11.5} soft>317</Label>
      </>
    ),
  },
  "cross-shard": {
    height: 150,
    alt: "Checkout must create an order on shard 2, where customer 51 is stored, and reduce the stock on shard 4, where pan-28 is stored.",
    draw: () => (
      <>
        <Box at={[4, 50]} size={[100, 48]} label="Checkout" />
        <Box at={[244, 6]} size={[192, 54]} label="Shard 2" sub="orders of customer 51" filled />
        <Box at={[244, 90]} size={[192, 54]} label="Shard 4" sub="stock of pan-28" filled />
        <Arrow path={[[106, 66], [241, 34]]} />
        <Arrow path={[[106, 82], [241, 116]]} />
        <Label at={[160, 38]} size={12}>create order</Label>
        <Label at={[160, 122]} size={12}>reserve stock</Label>
      </>
    ),
  },
  "hot-partition": {
    height: 170,
    alt: "Writes per second on ten servers. The first receives 1,800, above its limit of 1,000. The other nine receive about 470 each.",
    draw: () => (
      <>
        {[1800, ...Array(9).fill(467)].map((load: number, i) => {
          const h = load * 0.07;
          return (
            <g key={i}>
              <rect
                x={62 + i * 37}
                y={148 - h}
                width="26"
                height={h}
                className={i === 0 ? "filled" : undefined}
              />
              <Label at={[75 + i * 37, 164]} size={11} soft>{String(i + 1)}</Label>
            </g>
          );
        })}
        <path d="M54 148h380" />
        <path d="M54 78h380" strokeDasharray="5 4" />
        <Label at={[48, 82]} anchor="end" size={11.5}>1,000</Label>
        <Label at={[434, 70]} anchor="end" size={11.5}>limit of one server</Label>
        <Label at={[75, 16]} size={11.5}>1,800</Label>
        <Label at={[112, 110]} size={11.5}>467</Label>
        <Label at={[48, 152]} anchor="end" size={11.5}>0</Label>
      </>
    ),
  },
  "hash-ring": {
    height: 206,
    alt: "Servers A, B, D and C placed clockwise on a circle. Keys between B and D belonged to C before D was added, and now belong to D. Keys between D and C still belong to C.",
    draw: () => {
      const point = (degrees: number, r = 74): [number, number] => {
        const a = ((degrees - 90) * Math.PI) / 180;
        return [128 + r * Math.cos(a), 103 + r * Math.sin(a)];
      };
      const [bx, by] = point(80),
        [dx, dy] = point(170);
      return (
        <>
          <circle cx="128" cy="103" r="74" />
          <path d={`M${bx} ${by}A74 74 0 0 1 ${dx} ${dy}`} strokeWidth="5" />
          {[30, 55, 105, 125, 148, 195, 215, 300, 325].map((d) => {
            const [x, y] = point(d);
            return <circle key={d} cx={x} cy={y} r="3.5" className="dot" />;
          })}
          {(
            [
              ["A", 0],
              ["B", 80],
              ["D", 170],
              ["C", 260],
            ] as const
          ).map(([name, d]) => {
            const [x, y] = point(d);
            return (
              <Box
                key={name}
                at={[x - 14, y - 13]}
                size={[28, 26]}
                label={name}
                filled
              />
            );
          })}
          <Label at={[128, 107]} size={12} soft>clockwise</Label>
          <Label at={[250, 62]} anchor="start" size={12}>Keys between B and D</Label>
          <Label at={[250, 80]} anchor="start" size={12} soft>before: C, now: D</Label>
          <Label at={[250, 122]} anchor="start" size={12}>Keys between D and C</Label>
          <Label at={[250, 140]} anchor="start" size={12} soft>remain on C</Label>
        </>
      );
    },
  },
  snowflake: {
    height: 74,
    alt: "One unused bit, 41 bits for the time in milliseconds, 10 bits for the machine and 12 bits for the sequence.",
    draw: () => (
      <>
        <Strip at={[4, 10]} cells={["0", "time in ms", "machine", "sequence"]} widths={[22, 220, 88, 102]} height={34} filled />
        <Label at={[15, 64]} size={11.5} soft>1</Label>
        <Label at={[136, 64]} size={11.5} soft>41 bits</Label>
        <Label at={[290, 64]} size={11.5} soft>10 bits</Label>
        <Label at={[385, 64]} size={11.5} soft>12 bits</Label>
      </>
    ),
  },
  "mixed-versions": {
    height: 140,
    alt: "Two instances run the old version and two run the new version. All four use the same database schema.",
    draw: () => (
      <>
        {["Old version", "Old version", "New version", "New version"].map((version, i) => (
          <g key={i}>
            <Box at={[4, 4 + i * 34]} size={[128, 27]} label={version} filled={i > 1} />
            <Arrow path={[[134, 17.5 + i * 34], [298, 52 + i * 12]]} />
          </g>
        ))}
        <Store at={[300, 32]} size={[136, 76]} label="Database" sub="one schema" />
      </>
    ),
  },
  "lock-queue": sequence(
    "The report reads the orders table. The migration requests an exclusive lock and waits. A checkout query that arrives later also waits. After the report ends, the migration runs, and then the request continues.",
    ["Report", "Migration", "Checkout"],
    [
      [0, 0, "reads for ten minutes"],
      [1, 1, "ALTER TABLE waits"],
      [2, 2, "waits behind the migration"],
      [0, 0, "ends"],
      [1, 1, "runs for a few ms"],
      [2, 2, "continues"],
    ],
  ),
};
