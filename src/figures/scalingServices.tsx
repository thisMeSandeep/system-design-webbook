// Diagrams for chapter 7.
import { Arrow, Box, Label, sequence, Store, type Figure } from "./kit";

export const scalingServices: Record<string, Figure> = {
  "scaling-directions": {
    height: 146,
    alt: "On the left, a machine with 2 cores is replaced by one with 16 cores. On the right, one machine with 2 cores becomes four machines with 2 cores each.",
    draw: () => (
      <>
        <Label at={[100, 14]} size={12} soft>vertical</Label>
        <Box at={[4, 62]} size={[62, 40]} label="2 cores" />
        <Arrow path={[[70, 82], [92, 82]]} />
        <Box at={[96, 28]} size={[104, 108]} label="16 cores" filled />
        <path d="M220 8V138" strokeDasharray="2 4" className="soft" />
        <Label at={[340, 14]} size={12} soft>horizontal</Label>
        <Box at={[240, 62]} size={[62, 40]} label="2 cores" />
        <Arrow path={[[306, 82], [328, 82]]} />
        {[0, 1, 2, 3].map((i) => (
          <Box
            key={i}
            at={[332 + (i % 2) * 54, 32 + Math.floor(i / 2) * 54]}
            size={[50, 46]}
            label="2"
            sub="cores"
            filled
          />
        ))}
      </>
    ),
  },
  "shared-state": {
    height: 150,
    alt: "Three service instances each use the same database, Redis server and object storage.",
    draw: () => (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Box at={[4, 4 + i * 50]} size={[130, 40]} label={"Instance " + (i + 1)} sub="no customer data" />
            <path d={`M136 ${24 + i * 50}H200`} />
          </g>
        ))}
        <path d="M200 24V124" />
        {[
          ["Database", "carts, orders"],
          ["Redis", "sessions, counters"],
          ["Object storage", "images, files"],
        ].map(([label, sub], i) => (
          <g key={label}>
            <Arrow path={[[200, 24 + i * 50], [297, 24 + i * 50]]} />
            <Box at={[300, 4 + i * 50]} size={[136, 40]} label={label} sub={sub} filled />
          </g>
        ))}
      </>
    ),
  },
  "load-balancer": {
    height: 150,
    alt: "Customers send requests to the load balancer. It forwards them to instances 1 and 3. Instance 2 has failed its health check and receives none.",
    draw: () => (
      <>
        <Box at={[4, 52]} size={[88, 46]} label="Customers" />
        <Arrow path={[[94, 75], [145, 75]]} />
        <Box at={[148, 52]} size={[108, 46]} label="Load balancer" filled />
        <Arrow path={[[258, 65], [317, 26]]} />
        <Arrow path={[[258, 85], [317, 124]]} />
        <Label at={[288, 79]} size={11} soft>excluded</Label>
        <Box at={[320, 4]} size={[116, 40]} label="Instance 1" sub="healthy" />
        <Box at={[320, 55]} size={[116, 40]} label="Instance 2" sub="check failed" dashed />
        <Box at={[320, 106]} size={[116, 40]} label="Instance 3" sub="healthy" />
      </>
    ),
  },
  "balancing-algorithms": {
    height: 142,
    alt: "Instances 1, 2 and 3 have 2, 9 and 1 requests in progress. Round-robin sends the next request to instance 2 because it is next in turn. Least connections sends it to instance 3.",
    draw: () => (
      <>
        {[2, 9, 1].map((count, i) => (
          <g key={i}>
            <Label at={[196, 24 + i * 50]} anchor="end" size={12}>{"Instance " + (i + 1)}</Label>
            {Array.from({ length: count }, (_, k) => (
              <rect key={k} x={206 + k * 13} y={10 + i * 50} width="10" height="20" rx="2" className="filled" />
            ))}
            <Label at={[212 + count * 13, 24 + i * 50]} anchor="start" size={11.5} soft>
              {count + " in progress"}
            </Label>
          </g>
        ))}
        <Label at={[4, 74]} anchor="start" size={12}>round-robin</Label>
        <Arrow path={[[76, 70], [134, 70]]} />
        <Label at={[4, 124]} anchor="start" size={12}>least conn.</Label>
        <Arrow path={[[76, 120], [134, 120]]} />
      </>
    ),
  },
  "sticky-sessions": {
    height: 140,
    alt: "The load balancer always sends customer A to instance 1 and customers B and C to instance 2. The carts are kept in the memory of these instances. Instance 2 has stopped.",
    draw: () => (
      <>
        {["Customer A", "Customer B", "Customer C"].map((name, i) => (
          <g key={name}>
            <Box at={[4, 6 + i * 46]} size={[92, 34]} label={name} />
            <Arrow path={[[98, 23 + i * 46], [153, 53 + i * 16]]} />
          </g>
        ))}
        <Box at={[156, 40]} size={[92, 58]} label="Balancer" sub="cookie" />
        <Arrow path={[[250, 56], [305, 34]]} />
        <Arrow path={[[250, 82], [305, 104]]} dashed />
        <Box at={[308, 10]} size={[128, 48]} label="Instance 1" sub="cart of A" filled />
        <Box at={[308, 82]} size={[128, 48]} label="Instance 2" sub="stopped: carts of B, C" dashed />
      </>
    ),
  },
  "monolith-shapes": {
    height: 158,
    alt: "A monolith is one unit without internal boundaries. A modular monolith is one unit that contains the modules catalogue, orders and email. With microservices, these are three separate units connected by a network.",
    draw: () => (
      <>
        <Label at={[66, 14]} size={12} soft>monolith</Label>
        <Box at={[4, 24]} size={[124, 128]} label="All code" sub="one deployment" />
        <Label at={[220, 14]} size={12} soft>modular monolith</Label>
        <rect x="158" y="24" width="124" height="128" rx="4" />
        <Label at={[374, 14]} size={12} soft>microservices</Label>
        {["Catalogue", "Orders", "Email"].map((name, i) => (
          <g key={name}>
            <Box at={[168, 32 + i * 40]} size={[104, 32]} label={name} filled />
            <Box at={[322, 24 + i * 47]} size={[104, 34]} label={name} filled />
          </g>
        ))}
        <Arrow path={[[374, 70], [374, 60]]} dashed />
        <Arrow path={[[374, 107], [374, 117]]} dashed />
      </>
    ),
  },
  "sync-async-services": sequence(
    "The orders service asks the stock service to reserve items and waits for the reply. It then passes an email message to the broker and continues. The broker delivers the message to the notifications service later.",
    ["Stock", "Orders", "Broker", "Emails"],
    [
      [1, 0, "reserve"],
      [0, 1, "reserved", true],
      [1, 2, "order paid"],
      [2, 1, "accepted", true],
      [2, 3, "later"],
    ],
  ),
  "api-gateway": {
    height: 150,
    alt: "Web and mobile clients send requests to the API gateway, which forwards the paths /products, /orders and /customers to three different services.",
    draw: () => (
      <>
        <Box at={[4, 22]} size={[74, 38]} label="Web" />
        <Box at={[4, 90]} size={[74, 38]} label="Mobile" />
        <Arrow path={[[80, 41], [127, 62]]} />
        <Arrow path={[[80, 109], [127, 88]]} />
        <Box at={[130, 44]} size={[92, 62]} label="API gateway" sub="identity, limits" filled />
        {[
          ["Catalogue", "/products"],
          ["Orders", "/orders"],
          ["Customers", "/customers"],
        ].map(([name, path], i) => (
          <g key={name}>
            <Arrow path={[[224, 63 + i * 12], [333, 24 + i * 51]]} />
            <Box at={[336, 4 + i * 51]} size={[100, 40]} label={name} sub={path} />
          </g>
        ))}
      </>
    ),
  },
  "data-ownership": {
    height: 150,
    alt: "The orders service uses the orders database, and the catalogue service uses the product database. The orders service sends requests to the catalogue service. Direct access to the product database is not permitted.",
    draw: () => (
      <>
        <Box at={[30, 6]} size={[130, 42]} label="Orders service" filled />
        <Box at={[280, 6]} size={[130, 42]} label="Catalogue service" filled />
        <Arrow path={[[162, 27], [277, 27]]} />
        <Label at={[220, 20]} size={12}>API</Label>
        <Arrow path={[[95, 50], [95, 90]]} />
        <Arrow path={[[345, 50], [345, 90]]} />
        <Store at={[42, 92]} size={[106, 52]} label="Orders" />
        <Store at={[292, 92]} size={[106, 52]} label="Products" />
        <Arrow path={[[146, 50], [289, 108]]} dashed />
        <Label at={[210, 106]} size={12}>not permitted</Label>
      </>
    ),
  },
  "service-data-copy": sequence(
    "The catalogue service changes a product's category in its own database and publishes an event. The broker delivers the event to the orders service, which updates its copy.",
    ["Catalogue", "Broker", "Orders"],
    [
      [0, 0, "change category"],
      [0, 1, "ProductChanged"],
      [1, 2, "ProductChanged"],
      [2, 2, "update copy"],
    ],
  ),
};
