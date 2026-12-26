// Diagrams for chapter 3.
import { Arrow, Box, Label, sequence, Store, type Figure } from "./kit";

const cell = 58;
// A row of orders, newest first. Filled orders are the ones on the page.
function Orders({ y, ids, page }: { y: number; ids: string[]; page: number[] }) {
  return ids.map((id, i) => (
    <Box
      key={id}
      at={[84 + i * cell, y]}
      size={[50, 30]}
      label={id}
      filled={page.includes(i)}
    />
  ));
}

export const apiDesign: Record<string, Figure> = {
  "api-boundary": {
    height: 176,
    alt: "The order resource seen by the client is built from the orders, order items and products tables. The purchase price stays inside the service.",
    draw: () => (
      <>
        <Box at={[4, 62]} size={[84, 46]} label="Client" />
        <Box at={[150, 50]} size={[118, 70]} label="Order resource" sub="state, items, names" filled />
        <Store at={[330, 4]} size={[104, 46]} label="orders" />
        <Store at={[330, 62]} size={[104, 46]} label="order items" />
        <Store at={[330, 120]} size={[104, 46]} label="products" />
        <Arrow path={[[148, 85], [90, 85]]} />
        <Arrow path={[[328, 30], [270, 66]]} />
        <Arrow path={[[328, 86], [270, 86]]} />
        <Arrow path={[[328, 142], [270, 106]]} />
        <Label at={[209, 152]} size={11.5} soft>
          purchase price is not included
        </Label>
      </>
    ),
  },
  "if-match": sequence(
    "Managers A and B both read version 7 of a product. A saves a change and creates version 8. B sends a change based on version 7 and is rejected with status 412.",
    ["Manager A", "Service", "Manager B"],
    [
      [1, 0, 'product, ETag "v7"', true],
      [1, 2, 'product, ETag "v7"', true],
      [0, 1, 'change, If-Match "v7"'],
      [1, 0, '200, ETag "v8"', true],
      [2, 1, 'change, If-Match "v7"'],
      [1, 2, "412, version changed", true],
    ],
  ),
  "async-operation": sequence(
    "The browser starts an export and receives status 202 with the address of the export. It checks the address later, first while the export is running and then when it is completed.",
    ["Browser", "Service"],
    [
      [0, 1, "POST /exports"],
      [1, 0, "202, Location: /exports/51", true],
      [0, 1, "GET /exports/51"],
      [1, 0, "200, running", true],
      [0, 1, "GET /exports/51"],
      [1, 0, "200, completed, link to file", true],
    ],
  ),
  "offset-shift": {
    height: 146,
    alt: "Page one shows orders 107 to 104. Order 108 is then added at the front. Skipping four orders for page two now starts at order 104 again.",
    draw: () => (
      <>
        <Label at={[72, 34]} anchor="end" size={12}>
          offset 0
        </Label>
        <Orders y={14} ids={["107", "106", "105", "104", "103", "102"]} page={[0, 1, 2, 3]} />
        <Label at={[258, 72]} size={12} soft>
          order 108 is added
        </Label>
        <Label at={[72, 110]} anchor="end" size={12}>
          offset 4
        </Label>
        <Orders y={90} ids={["108", "107", "106", "105", "104", "103"]} page={[4, 5]} />
        <Label at={[341, 138]} size={12}>
          104 again
        </Label>
      </>
    ),
  },
  "cursor-page": {
    height: 146,
    alt: "Page one ends at order 104, which becomes the cursor. After order 108 is added, the next page still starts at order 103.",
    draw: () => (
      <>
        <Label at={[72, 34]} anchor="end" size={12}>
          page 1
        </Label>
        <Orders y={14} ids={["107", "106", "105", "104", "103", "102"]} page={[0, 1, 2, 3]} />
        <Label at={[283, 62]} size={12}>
          cursor: 104
        </Label>
        <Label at={[72, 110]} anchor="end" size={12}>
          page 2
        </Label>
        <Orders y={90} ids={["108", "107", "106", "105", "104", "103"]} page={[5]} />
        <Label at={[399, 138]} size={12}>
          after 104
        </Label>
      </>
    ),
  },
  "idempotent-retry": sequence(
    "The browser sends an order with key K1. The service creates order 8812 but the response is lost. The browser repeats the request with key K1, and the service returns order 8812 without creating another.",
    ["Browser", "Service"],
    [
      [0, 1, "POST /orders, key K1"],
      [1, 1, "creates order 8812, stores K1"],
      [0, 0, "timeout, response lost"],
      [0, 1, "POST /orders, key K1"],
      [1, 1, "finds K1, creates nothing"],
      [1, 0, "201, order 8812", true],
    ],
  ),
  "idempotency-decision": {
    height: 158,
    alt: "If the key is new, the request is processed. If it exists with a different request, the answer is 422. If it is in progress, the answer is 409. If it is completed, the stored response is returned.",
    draw: () => (
      <>
        <Box at={[4, 14]} size={[92, 42]} label="Key exists?" />
        <Box at={[144, 14]} size={[112, 42]} label="Same request?" />
        <Box at={[304, 14]} size={[112, 42]} label="Completed?" />
        <Arrow path={[[98, 35], [142, 35]]} />
        <Arrow path={[[258, 35], [302, 35]]} />
        <Label at={[119, 28]} size={12}>yes</Label>
        <Label at={[279, 28]} size={12}>yes</Label>
        <Arrow path={[[50, 58], [50, 104]]} />
        <Arrow path={[[200, 58], [200, 104]]} />
        <Arrow path={[[330, 58], [330, 104]]} />
        <Arrow path={[[396, 58], [396, 104]]} />
        <Label at={[42, 84]} anchor="end" size={12}>no</Label>
        <Label at={[192, 84]} anchor="end" size={12}>no</Label>
        <Label at={[322, 84]} anchor="end" size={12}>no</Label>
        <Label at={[388, 84]} anchor="end" size={12}>yes</Label>
        <Box at={[4, 106]} size={[92, 42]} label="Process it" filled />
        <Box at={[166, 106]} size={[68, 42]} label="422" />
        <Box at={[300, 106]} size={[56, 42]} label="409" />
        <Box at={[364, 106]} size={[72, 42]} label="Stored" sub="response" filled />
      </>
    ),
  },
  "provider-key": sequence(
    "Pantry asks the provider to charge an order. The charge succeeds but the reply is lost. Pantry repeats the request with the same key, and the provider returns the first result without charging again.",
    ["Pantry", "Payment provider"],
    [
      [0, 1, "charge 78.00, key order-8812-charge"],
      [1, 1, "charges the card"],
      [0, 0, "timeout, response lost"],
      [0, 1, "charge 78.00, key order-8812-charge"],
      [1, 0, "approved, same charge as before", true],
    ],
  ),
  "window-burst": {
    height: 124,
    alt: "Two one-minute windows. One hundred requests arrive at the end of the first and one hundred at the start of the second, so two hundred arrive within a few seconds.",
    draw: () => (
      <>
        <path d="M14 82h412M14 74v16M220 28v62M426 74v16" />
        <rect x="190" y="40" width="26" height="42" className="filled" />
        <rect x="224" y="40" width="26" height="42" className="filled" />
        <Label at={[182, 58]} anchor="end" size={12}>
          100 requests
        </Label>
        <Label at={[258, 58]} anchor="start" size={12}>
          100 requests
        </Label>
        <Label at={[220, 18]} size={12}>
          the counter is reset
        </Label>
        <Label at={[104, 108]} size={12} soft>
          first minute
        </Label>
        <Label at={[336, 108]} size={12} soft>
          second minute
        </Label>
      </>
    ),
  },
  "expand-contract": {
    height: 130,
    alt: "The old field is returned during the expand and migrate stages and removed at the contract stage. The new field is returned from the expand stage onwards.",
    draw: () => (
      <>
        {["Before", "Expand", "Migrate", "Contract"].map((name, i) => (
          <Label key={name} at={[126 + i * 90, 18]} size={12.5}>
            {name}
          </Label>
        ))}
        <path d="M171 28v84M261 28v84M351 28v84" strokeDasharray="2 4" className="soft" />
        <rect x="82" y="36" width="267" height="28" rx="2" className="filled" />
        <Label at={[72, 55]} anchor="end">total</Label>
        <rect x="173" y="78" width="259" height="28" rx="2" className="filled" />
        <Label at={[72, 97]} anchor="end">price</Label>
        <Label at={[215, 55]} size={12}>old field</Label>
        <Label at={[302, 97]} size={12}>new field</Label>
      </>
    ),
  },
  "grpc-patterns": {
    height: 172,
    alt: "Four types of call: one request with one response, one request with a stream of responses, a stream of requests with one response, and streams in both directions.",
    draw: () => {
      const row = (y: number, name: string, out: number, back: number) => (
        <g key={name}>
          <Label at={[144, y + 14]} anchor="end" size={12}>
            {name}
          </Label>
          <Box at={[156, y]} size={[56, 28]} label="Client" />
          <Box at={[378, y]} size={[56, 28]} label="Server" />
          {Array.from({ length: out }, (_, i) => (
            <Arrow key={i} path={[[216 + i * 52, y + 8], [(out > 1 ? 262 : 374) + i * 52, y + 8]]} />
          ))}
          {Array.from({ length: back }, (_, i) => (
            <Arrow key={i} path={[[374 - i * 52, y + 21], [(back > 1 ? 328 : 216) - i * 52, y + 21]]} dashed />
          ))}
        </g>
      );
      return (
        <>
          {row(6, "One response", 1, 1)}
          {row(48, "Server stream", 1, 3)}
          {row(90, "Client stream", 3, 1)}
          {row(132, "Both directions", 3, 3)}
        </>
      );
    },
  },
  "graphql-query": {
    height: 140,
    alt: "A client sends one query to the GraphQL server, which retrieves data from the orders database, the products database and an image service.",
    draw: () => (
      <>
        <Box at={[4, 46]} size={[84, 46]} label="Client" />
        <Box at={[158, 40]} size={[112, 58]} label="GraphQL" sub="runs resolvers" filled />
        <Store at={[334, 2]} size={[100, 40]} label="Orders" />
        <Store at={[334, 49]} size={[100, 40]} label="Products" />
        <Box at={[334, 100]} size={[100, 34]} label="Image service" />
        <Arrow path={[[90, 69], [156, 69]]} />
        <Label at={[123, 61]} size={12}>
          1 query
        </Label>
        <Arrow path={[[272, 56], [332, 28]]} />
        <Arrow path={[[272, 69], [332, 69]]} />
        <Arrow path={[[272, 84], [332, 114]]} />
      </>
    ),
  },
};
