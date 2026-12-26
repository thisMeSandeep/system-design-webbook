// Diagrams for chapter 4.
import { Arrow, Box, Label, sequence, Store, type Figure } from "./kit";

// One table row or index entry, drawn as a strip of cells.
function Strip({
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

export const storingData: Record<string, Figure> = {
  "pantry-schema": {
    height: 214,
    alt: "Orders refer to customers. Order items refer to orders and to products. Stock refers to products.",
    draw: () => (
      <>
        <Box at={[4, 14]} size={[112, 58]} label="customers" sub="id, email, name" />
        <Box at={[160, 14]} size={[120, 58]} label="orders" sub="id, customer_id, state" />
        <Box at={[324, 14]} size={[112, 58]} label="order_items" sub="quantity, price" filled />
        <Box at={[324, 134]} size={[112, 58]} label="products" sub="id, name, price" />
        <Box at={[160, 134]} size={[120, 58]} label="stock" sub="available" />
        <Arrow path={[[158, 43], [118, 43]]} />
        <Arrow path={[[322, 43], [282, 43]]} />
        <Arrow path={[[380, 74], [380, 132]]} />
        <Arrow path={[[282, 163], [322, 163]]} />
        <Label at={[138, 88]} size={11} soft>customer_id</Label>
        <Label at={[302, 88]} size={11} soft>order_id</Label>
        <Label at={[372, 112]} size={11} anchor="end" soft>product_id</Label>
        <Label at={[302, 208]} size={11} soft>product_id</Label>
      </>
    ),
  },
  "index-lookup": {
    height: 196,
    alt: "On the left, a scan examines all six rows of the orders table. On the right, an index sorted by customer points directly to the three rows of customer 51.",
    draw: () => {
      const rows = ["207", "51", "51", "14", "51", "162"];
      const table = (x: number, filled: (i: number) => boolean) =>
        rows.map((customer, i) => (
          <Strip key={i} at={[x, 40 + i * 24]} cells={[String(8811 + i), customer]} widths={[46, 40]} filled={filled(i)} />
        ));
      return (
        <>
          <Label at={[85, 14]}>Without an index</Label>
          <Label at={[318, 14]}>With an index</Label>
          <Label at={[95, 33]} size={11} soft>orders</Label>
          {table(52, () => true)}
          <Arrow path={[[32, 44], [32, 180]]} />
          <Label at={[255, 33]} size={11} soft>index</Label>
          {["14", "51", "51", "51", "162", "207"].map((customer, i) => (
            <Strip key={i} at={[232, 40 + i * 24]} cells={[customer]} widths={[46]} filled={customer === "51"} />
          ))}
          <Label at={[389, 33]} size={11} soft>orders</Label>
          {table(346, (i) => rows[i] === "51")}
          <Arrow path={[[281, 74], [343, 74]]} />
          <Arrow path={[[281, 98], [343, 98]]} />
          <Arrow path={[[281, 122], [343, 146]]} />
        </>
      );
    },
  },
  "b-tree": {
    height: 190,
    alt: "The root contains 40 and 80. The search for 51 follows the middle branch to a page containing 50 and 65, and then to the leaf containing 50, 51 and 58.",
    draw: () => (
      <>
        <Label at={[4, 24]} anchor="start" size={11} soft>root</Label>
        <Label at={[4, 88]} anchor="start" size={11} soft>branches</Label>
        <Label at={[4, 170]} anchor="start" size={11} soft>leaves</Label>
        <Strip at={[202, 8]} cells={["40", "80"]} widths={[38, 38]} height={24} filled />
        <Strip at={[80, 72]} cells={["15", "28"]} widths={[36, 36]} height={24} />
        <Strip at={[204, 72]} cells={["50", "65"]} widths={[36, 36]} height={24} filled />
        <Strip at={[340, 72]} cells={["95", "120"]} widths={[36, 36]} height={24} />
        <Arrow path={[[206, 34], [118, 70]]} />
        <Arrow path={[[240, 34], [240, 70]]} />
        <Arrow path={[[274, 34], [374, 70]]} />
        <Strip at={[66, 154]} cells={["40", "44", "47"]} widths={[32, 32, 32]} height={24} />
        <Strip at={[192, 154]} cells={["50", "51", "58"]} widths={[32, 32, 32]} height={24} filled />
        <Strip at={[318, 154]} cells={["65", "71", "76"]} widths={[32, 32, 32]} height={24} />
        <Arrow path={[[208, 98], [120, 152]]} />
        <Arrow path={[[240, 98], [240, 152]]} />
        <Arrow path={[[272, 98], [360, 152]]} />
        <Arrow path={[[164, 166], [190, 166]]} dashed />
        <Arrow path={[[290, 166], [316, 166]]} dashed />
      </>
    ),
  },
  "composite-order": {
    height: 206,
    alt: "Index entries sorted by customer and then by date. The three entries of customer 51 are next to each other. The entries of 3 November appear in three separate places.",
    draw: () => {
      const entries = [
        ["14", "1 Nov"],
        ["14", "3 Nov"],
        ["51", "28 Oct"],
        ["51", "3 Nov"],
        ["51", "5 Nov"],
        ["88", "2 Nov"],
        ["88", "3 Nov"],
      ];
      return (
        <>
          {[
            { x: 34, title: "customer 51", on: (e: string[]) => e[0] === "51" },
            { x: 262, title: "3 November", on: (e: string[]) => e[1] === "3 Nov" },
          ].map(({ x, title, on }) => (
            <g key={title}>
              <Label at={[x + 72, 16]}>{title}</Label>
              {entries.map((entry, i) => (
                <Strip key={i} at={[x, 28 + i * 25]} cells={entry} widths={[58, 86]} height={21} filled={on(entry)} />
              ))}
            </g>
          ))}
        </>
      );
    },
  },
  "order-transaction": sequence(
    "The service begins a transaction, reserves the pan, and then attempts to reserve the lid. The lid is not available, so the service rolls back and the pan becomes available again.",
    ["Service", "Database"],
    [
      [0, 1, "BEGIN"],
      [0, 1, "reserve 2 pans"],
      [1, 0, "1 row updated", true],
      [0, 1, "reserve 1 lid"],
      [1, 0, "0 rows updated", true],
      [0, 1, "ROLLBACK"],
      [1, 1, "the 2 pans are available again"],
    ],
  ),
  oversell: sequence(
    "Request A and request B both read that one pan is available. Each then writes zero, and both orders are accepted.",
    ["Request A", "Database", "Request B"],
    [
      [1, 0, "available = 1", true],
      [1, 2, "available = 1", true],
      [0, 1, "set available = 0"],
      [2, 1, "set available = 0"],
      [1, 0, "order accepted", true],
      [1, 2, "order accepted", true],
    ],
  ),
  "conditional-stock": sequence(
    "Request A reduces the stock if at least one unit is available, and one row is updated. Request B sends the same statement and waits. After A commits, B's update affects no rows.",
    ["Request A", "Database", "Request B"],
    [
      [0, 1, "reduce if >= 1"],
      [1, 0, "1 row updated", true],
      [2, 1, "reduce if >= 1"],
      [2, 2, "waits"],
      [0, 1, "COMMIT"],
      [1, 2, "0 rows updated", true],
    ],
  ),
  "non-repeatable": sequence(
    "Transaction A reads the price 39. Transaction B changes the price to 35 and commits. Transaction A reads the price again and receives 35.",
    ["Checkout", "Database", "Manager"],
    [
      [1, 0, "price is 39.00", true],
      [2, 1, "set price to 35.00"],
      [2, 1, "COMMIT"],
      [1, 0, "price is 35.00", true],
      [0, 0, "the total no longer matches"],
    ],
  ),
  "write-skew": sequence(
    "Requests A and B both count two pending orders for the same customer. Each inserts a new order and commits. The customer now has four pending orders.",
    ["Request A", "Database", "Request B"],
    [
      [1, 0, "2 pending orders", true],
      [1, 2, "2 pending orders", true],
      [0, 1, "insert an order"],
      [2, 1, "insert an order"],
      [0, 1, "COMMIT"],
      [2, 1, "COMMIT"],
      [1, 1, "4 pending orders"],
    ],
  ),
  "row-lock": sequence(
    "The cancellation locks the order. The warehouse attempts to mark it as packed and waits. After the cancellation commits, the warehouse update affects no rows.",
    ["Cancellation", "Database", "Warehouse"],
    [
      [0, 1, "SELECT FOR UPDATE"],
      [2, 1, "pack if still paid"],
      [2, 2, "waits"],
      [0, 1, "set cancelled"],
      [0, 1, "COMMIT"],
      [1, 2, "0 rows updated", true],
    ],
  ),
  deadlock: {
    height: 170,
    alt: "Order A holds the lock on the pan and waits for the lid. Order B holds the lock on the lid and waits for the pan.",
    draw: () => (
      <>
        <Box at={[8, 12]} size={[104, 44]} label="Order A" />
        <Box at={[8, 114]} size={[104, 44]} label="Order B" />
        <Box at={[328, 12]} size={[104, 44]} label="pan-28" sub="stock row" filled />
        <Box at={[328, 114]} size={[104, 44]} label="lid-28" sub="stock row" filled />
        <Arrow path={[[114, 34], [326, 34]]} />
        <Arrow path={[[114, 136], [326, 136]]} />
        <Arrow path={[[114, 50], [326, 120]]} dashed />
        <Arrow path={[[114, 120], [326, 50]]} dashed />
        <Label at={[220, 26]} size={12}>holds the lock</Label>
        <Label at={[220, 154]} size={12}>holds the lock</Label>
        <Label at={[150, 89]} size={12}>waits</Label>
        <Label at={[290, 89]} size={12}>waits</Label>
      </>
    ),
  },
  "mvcc-versions": {
    height: 172,
    alt: "Two versions of the row for pan-28. The version with price 39 was created by transaction 87 and replaced by transaction 120. The version with price 35 was created by transaction 120. The report reads the first and new requests read the second.",
    draw: () => (
      <>
        <Box at={[4, 26]} size={[112, 40]} label="Report" sub="began earlier" />
        <Box at={[4, 118]} size={[112, 40]} label="New request" sub="began later" />
        <Label at={[210, 16]} size={11} soft>price</Label>
        <Label at={[288, 16]} size={11} soft>created by</Label>
        <Label at={[380, 16]} size={11} soft>replaced by</Label>
        <Strip at={[174, 32]} cells={["39.00", "87", "120"]} widths={[72, 84, 100]} height={28} />
        <Strip at={[174, 124]} cells={["35.00", "120", ""]} widths={[72, 84, 100]} height={28} filled />
        <Arrow path={[[118, 46], [171, 46]]} />
        <Arrow path={[[118, 138], [171, 138]]} />
        <Arrow path={[[288, 62], [288, 122]]} dashed />
        <Label at={[298, 97]} anchor="start" size={11.5}>newer version</Label>
      </>
    ),
  },
  "pool-total": {
    height: 172,
    alt: "Four service instances, each with a pool of 10 connections, and one worker with 5 connections share a database that permits 100.",
    draw: () => (
      <>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Box at={[4, 4 + i * 33]} size={[112, 26]} label={"Instance " + (i + 1)} />
            <Box at={[128, 4 + i * 33]} size={[70, 26]} label="pool 10" filled />
            <Arrow path={[[200, 17 + i * 33], [312, 58 + i * 14]]} />
          </g>
        ))}
        <Box at={[4, 136]} size={[112, 26]} label="Worker" />
        <Box at={[128, 136]} size={[70, 26]} label="pool 5" filled />
        <Arrow path={[[200, 149], [312, 114]]} />
        <Store at={[314, 44]} size={[122, 78]} label="Database" sub="45 of 100 used" />
      </>
    ),
  },
  "embed-reference": {
    height: 168,
    alt: "The order document contains its address and two items. Its customer_id field refers to a separate customer document.",
    draw: () => (
      <>
        <rect x="4" y="22" width="238" height="140" rx="4" />
        <Label at={[123, 14]} size={12}>order document</Label>
        <Label at={[18, 44]} anchor="start" size={12}>state: paid</Label>
        <Box at={[16, 54]} size={[214, 26]} label="address" filled />
        <Box at={[16, 88]} size={[102, 30]} label="item 1" filled />
        <Box at={[128, 88]} size={[102, 30]} label="item 2" filled />
        <Label at={[18, 146]} anchor="start" size={12}>customer_id: 51</Label>
        <Box at={[316, 112]} size={[120, 48]} label="customer 51" sub="separate document" />
        <Arrow path={[[122, 142], [314, 142]]} dashed />
        <Label at={[250, 72]} anchor="start" size={12} soft>embedded</Label>
        <Label at={[279, 134]} size={12} soft>refers to</Label>
      </>
    ),
  },
  "wide-column": {
    height: 158,
    alt: "Two partitions. The first contains the readings of sensor 7 on 3 November in order of time, and the second contains those of sensor 8.",
    draw: () => (
      <>
        <Label at={[62, 14]} size={12} soft>partition key</Label>
        <Label at={[285, 14]} size={12} soft>rows, sorted by time</Label>
        {["sensor 7", "sensor 8"].map((sensor, row) => (
          <g key={sensor}>
            <Box at={[4, 26 + row * 68]} size={[116, 52]} label={sensor} sub="3 November" filled />
            {["10:00:00", "10:00:01", "10:00:02"].map((time, i) => (
              <Box
                key={time}
                at={[136 + i * 101, 26 + row * 68]}
                size={[96, 52]}
                label={time}
                sub={(row ? 4.1 + i / 10 : 21.4 + i / 10).toFixed(1) + " °C"}
              />
            ))}
          </g>
        ))}
      </>
    ),
  },
  "presigned-upload": sequence(
    "The browser asks the service to upload a file. The service checks permission and returns a presigned URL. The browser sends the file directly to the object storage, and then informs the service, which verifies the object and stores the row.",
    ["Browser", "Service", "Object storage"],
    [
      [0, 1, "request an upload"],
      [1, 0, "presigned URL", true],
      [0, 2, "PUT the file"],
      [2, 0, "200", true],
      [0, 1, "upload completed"],
      [1, 2, "verify the object"],
      [1, 1, "stores the row"],
    ],
  ),
  "write-ahead-log": {
    height: 172,
    alt: "A transaction changes pages in memory and adds an entry to the log on disk. The commit is confirmed after the log is written. The pages are written to the tables later.",
    draw: () => (
      <>
        <Box at={[4, 62]} size={[96, 48]} label="Transaction" />
        <Box at={[176, 8]} size={[118, 48]} label="Pages" sub="in memory" />
        <Box at={[176, 116]} size={[118, 48]} label="Log" sub="on disk" filled />
        <Store at={[350, 4]} size={[86, 52]} label="Tables" sub="on disk" />
        <Arrow path={[[84, 60], [174, 32]]} />
        <Arrow path={[[84, 112], [174, 134]]} />
        <Arrow path={[[174, 154], [50, 154], [50, 113]]} dashed />
        <Arrow path={[[296, 32], [348, 32]]} dashed />
        <Label at={[116, 34]} size={12}>change</Label>
        <Label at={[140, 112]} size={12}>add entry</Label>
        <Label at={[108, 168]} size={12}>committed</Label>
        <Label at={[322, 24]} size={12} soft>later</Label>
      </>
    ),
  },
};
