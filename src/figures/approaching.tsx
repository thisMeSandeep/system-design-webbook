// Diagrams for chapter 1.
import { Arrow, Box, Label, sequence, Store, timeline, type Figure } from "./kit";

export const approaching: Record<string, Figure> = {
  "design-loop": {
    height: 172,
    alt: "Requirements and estimates lead to APIs and data, then to a diagram, then to failures and trade-offs. Findings lead back to earlier steps.",
    draw: () => (
      <>
        <Box at={[8, 14]} size={[126, 48]} label="Understand" sub="steps 1 to 3" />
        <Box at={[157, 14]} size={[126, 48]} label="Shape" sub="steps 4 and 5" />
        <Box at={[306, 14]} size={[126, 48]} label="Draw" sub="step 6" />
        <Box at={[306, 104]} size={[126, 48]} label="Examine" sub="steps 7 to 9" />
        <Arrow path={[[136, 38], [155, 38]]} />
        <Arrow path={[[285, 38], [304, 38]]} />
        <Arrow path={[[369, 64], [369, 102]]} />
        <Arrow path={[[304, 128], [71, 128], [71, 65]]} dashed />
        <Arrow path={[[220, 128], [220, 65]]} dashed />
        <Label at={[188, 146]} size={12} soft>
          what you learn sends you back
        </Label>
      </>
    ),
  },
  "forty-five-minutes": timeline(
    "How 45 minutes are divided between the steps. Deep dives get the most time, 11 minutes.",
    [
      ["Requirements", 0, 6],
      ["Estimates", 6, 4],
      ["APIs", 10, 4],
      ["Data model", 14, 6],
      ["Diagram", 20, 8],
      ["Deep dives", 28, 11],
      ["Failures, costs", 39, 6],
    ],
    "min",
  ),
  scope: {
    height: 190,
    alt: "Browsing, checkout and order tracking are inside the scope. Reviews, recommendations and marketplace sellers are outside it. Payments are handled by an external provider.",
    draw: () => (
      <>
        <rect x="8" y="24" width="262" height="158" rx="6" strokeDasharray="6 4" />
        <Label at={[18, 16]} anchor="start">
          In scope
        </Label>
        <Box at={[22, 38]} size={[112, 38]} label="Browse" />
        <Box at={[146, 38]} size={[112, 38]} label="Cart" />
        <Box at={[22, 88]} size={[112, 38]} label="Checkout" />
        <Box at={[146, 88]} size={[112, 38]} label="Track order" />
        <Box at={[22, 136]} size={[236, 36]} label="Warehouse updates" />
        <Label at={[300, 16]} anchor="start">
          Out of scope
        </Label>
        <Label at={[300, 48]} anchor="start" soft>
          Reviews
        </Label>
        <Label at={[300, 70]} anchor="start" soft>
          Recommendations
        </Label>
        <Label at={[300, 92]} anchor="start" soft>
          Other sellers
        </Label>
        <Box at={[300, 124]} size={[130, 48]} label="Payments" sub="external provider" dashed />
        <Arrow path={[[134, 119], [140, 131], [285, 131], [298, 140]]} dashed />
      </>
    ),
  },
  "order-states": {
    height: 148,
    alt: "An order moves from pending to paid to packed to shipped to delivered. Pending and paid orders can become cancelled.",
    draw: () => (
      <>
        <Box at={[4, 20]} size={[70, 36]} label="Pending" />
        <Box at={[95, 20]} size={[62, 36]} label="Paid" />
        <Box at={[178, 20]} size={[70, 36]} label="Packed" />
        <Box at={[269, 20]} size={[72, 36]} label="Shipped" />
        <Box at={[362, 20]} size={[74, 36]} label="Delivered" />
        <Arrow path={[[76, 38], [93, 38]]} />
        <Arrow path={[[159, 38], [176, 38]]} />
        <Arrow path={[[250, 38], [267, 38]]} />
        <Arrow path={[[343, 38], [360, 38]]} />
        <Box at={[82, 100]} size={[88, 36]} label="Cancelled" dashed />
        <Arrow path={[[39, 58], [39, 118], [80, 118]]} dashed />
        <Arrow path={[[126, 58], [126, 98]]} dashed />
        <Label at={[182, 114]} anchor="start" size={12} soft>
          payment failed, or the
        </Label>
        <Label at={[182, 129]} anchor="start" size={12} soft>
          customer changed their mind
        </Label>
      </>
    ),
  },
  "latency-tail": {
    height: 176,
    alt: "Most requests finish near 100 milliseconds. A small group takes about 3,000 milliseconds. The average, 245 milliseconds, falls where there are no requests.",
    draw: () => (
      <>
        <path d="M30 140h396M30 140V16" />
        {[
          [44, 22], [58, 64], [72, 112], [86, 78], [100, 34], [114, 12],
          [370, 5], [384, 10], [398, 6],
        ].map(([x, h]) => (
          <rect key={x} x={x} y={140 - h} width="12" height={h} className="filled" />
        ))}
        <path d="M152 140V50" strokeDasharray="4 4" />
        <Label at={[158, 58]} anchor="start" size={12}>
          average 245 ms
        </Label>
        <Label at={[158, 74]} anchor="start" size={12} soft>
          nobody waited this long
        </Label>
        <Label at={[78, 157]} size={12}>
          95 at 100 ms
        </Label>
        <Label at={[384, 157]} size={12}>
          5 at 3 s
        </Label>
        <Label at={[230, 172]} size={11} soft>
          response time (not to scale)
        </Label>
        <Label at={[34, 12]} size={11} anchor="start" soft>
          requests
        </Label>
      </>
    ),
  },
  "availability-chain": {
    height: 104,
    alt: "Checkout calls five parts in a row. Each is available 99.9 percent of the time, so together they are available about 99.5 percent of the time.",
    draw: () => (
      <>
        {["Gateway", "Service", "Stock", "Payment", "Database"].map((name, i) => (
          <g key={name}>
            <Box at={[4 + i * 88, 18]} size={[78, 42]} label={name} sub="99.9%" />
            {i < 4 && <Arrow path={[[83 + i * 88, 39], [91 + i * 88, 39]]} />}
          </g>
        ))}
        <path d="M6 72v8h426v-8" />
        <Label at={[219, 97]}>all five working: about 99.5%</Label>
      </>
    ),
  },
  "traffic-day": {
    height: 166,
    alt: "Traffic over one day. It is low at night and peaks in the evening at about five times the average.",
    draw: () => (
      <>
        <path d="M34 132h392M34 132V14" />
        <path d="M34 126C90 128 110 124 150 114S220 106 260 102 320 24 350 24 392 104 426 118" />
        <path d="M34 110h392" strokeDasharray="4 4" className="soft" />
        <path d="M34 24h316" strokeDasharray="4 4" className="soft" />
        <Label at={[42, 104]} anchor="start" size={12}>
          average 87 per second
        </Label>
        <Label at={[42, 18]} anchor="start" size={12}>
          peak 434 per second
        </Label>
        {[
          ["midnight", 52],
          ["noon", 230],
          ["8 pm", 350],
        ].map(([label, x]) => (
          <Label key={label} at={[Number(x), 149]} size={11} soft>
            {String(label)}
          </Label>
        ))}
      </>
    ),
  },
  "pantry-entities": {
    height: 208,
    alt: "A customer has many orders. An order has many order items. Each order item refers to one product. Each product has one stock record.",
    draw: () => (
      <>
        <Box at={[8, 12]} size={[120, 54]} label="Customer" sub="id, name, email" />
        <Box at={[160, 12]} size={[120, 54]} label="Order" sub="id, state, total" />
        <Box at={[312, 12]} size={[120, 54]} label="Order item" sub="quantity, price paid" />
        <Box at={[312, 140]} size={[120, 54]} label="Product" sub="name, current price" />
        <Box at={[160, 140]} size={[120, 54]} label="Stock" sub="units available" />
        <Arrow path={[[130, 39], [158, 39]]} />
        <Arrow path={[[282, 39], [310, 39]]} />
        <Arrow path={[[372, 68], [372, 138]]} />
        <Arrow path={[[310, 167], [282, 167]]} />
        <Label at={[144, 28]} size={11}>
          many
        </Label>
        <Label at={[296, 28]} size={11}>
          many
        </Label>
        <Label at={[380, 108]} size={11} anchor="start">
          one
        </Label>
        <Label at={[296, 156]} size={11}>
          one
        </Label>
      </>
    ),
  },
  "smallest-design": {
    height: 96,
    alt: "A browser calls the Pantry service. The service calls one database and the outside payment provider.",
    draw: () => (
      <>
        <Box at={[8, 26]} size={[92, 44]} label="Browser" />
        <Box at={[156, 26]} size={[110, 44]} label="Pantry service" />
        <Store at={[340, 4]} size={[90, 44]} label="Database" />
        <Box at={[330, 60]} size={[104, 32]} label="Payments" dashed />
        <Arrow path={[[102, 48], [154, 48]]} />
        <Arrow path={[[268, 42], [338, 30]]} />
        <Arrow path={[[268, 56], [328, 74]]} dashed />
      </>
    ),
  },
  "pantry-design": {
    height: 250,
    alt: "Browsers load images from a CDN backed by object storage. Other requests pass a load balancer to several service instances, which use a database, call the payment provider, and put emails on a queue for a worker.",
    draw: () => (
      <>
        <Box at={[4, 104]} size={[78, 44]} label="Browser" />
        <Box at={[116, 8]} size={[84, 40]} label="CDN" />
        <Store at={[250, 4]} size={[96, 48]} label="Images" sub="object storage" />
        <Box at={[116, 104]} size={[84, 44]} label="Balancer" />
        <Box at={[256, 98]} size={[96, 44]} label="" />
        <Box at={[250, 104]} size={[96, 44]} label="Service" sub="4 instances" filled />
        <Store at={[366, 6]} size={[70, 48]} label="Orders" sub="database" />
        <Box at={[366, 164]} size={[70, 36]} label="Payments" dashed />
        <Box at={[250, 206]} size={[96, 40]} label="Email queue" />
        <Box at={[116, 206]} size={[84, 40]} label="Worker" />
        <Arrow path={[[44, 102], [44, 28], [114, 28]]} />
        <Arrow path={[[202, 28], [248, 28]]} />
        <Arrow path={[[84, 126], [114, 126]]} />
        <Arrow path={[[202, 126], [248, 126]]} />
        <Arrow path={[[354, 114], [400, 114], [400, 57]]} />
        <Arrow path={[[354, 132], [400, 132], [400, 162]]} dashed />
        <Arrow path={[[298, 150], [298, 204]]} />
        <Arrow path={[[248, 226], [202, 226]]} />
        <Label at={[62, 20]} size={11} anchor="start" soft>
          images
        </Label>
        <Label at={[305, 182]} size={11} anchor="start" soft>
          after paid
        </Label>
      </>
    ),
  },
  "pantry-final": {
    height: 216,
    alt: "Browsers load images from a CDN backed by object storage. Other requests pass a load balancer to 39 service instances in three zones. The service uses a cache, a primary database with two replicas, and the payment provider. An outbox relay sends events from the database to a broker, from which workers process them.",
    draw: () => (
      <>
        <Box at={[4, 84]} size={[74, 44]} label="Browser" />
        <Arrow path={[[41, 82], [41, 28], [107, 28]]} />
        <Label at={[50, 20]} size={11} anchor="start" soft>
          images
        </Label>
        <Box at={[110, 8]} size={[80, 40]} label="CDN" />
        <Arrow path={[[192, 28], [221, 28]]} />
        <Store at={[224, 4]} size={[92, 48]} label="Images" sub="storage" />
        <Arrow path={[[80, 106], [107, 106]]} />
        <Box at={[110, 84]} size={[80, 44]} label="Balancer" />
        <Arrow path={[[192, 106], [221, 106]]} />
        <Box at={[224, 84]} size={[92, 44]} label="Service" sub="39, 3 zones" filled />
        <Arrow path={[[318, 90], [347, 50]]} />
        <Store at={[348, 4]} size={[88, 48]} label="Cache" sub="products" />
        <Arrow path={[[318, 106], [345, 106]]} />
        <Store at={[348, 78]} size={[88, 56]} label="Primary" sub="+ 2 replicas" />
        <Arrow path={[[240, 130], [176, 165]]} dashed />
        <Box at={[110, 168]} size={[80, 44]} label="Payments" sub="provider" dashed />
        <Arrow path={[[392, 136], [392, 165]]} />
        <Label at={[384, 154]} size={11} anchor="end" soft>
          outbox
        </Label>
        <Box at={[348, 168]} size={[88, 44]} label="Broker" />
        <Arrow path={[[346, 190], [319, 190]]} />
        <Box at={[224, 168]} size={[92, 44]} label="Workers" />
      </>
    ),
  },
  "checkout-sequence": sequence(
    "Checkout: the browser sends the order, the service reserves stock and saves a pending order in the database, charges the payment provider, marks the order paid, and replies.",
    ["Browser", "Service", "Database", "Payments"],
    [
      [0, 1, "1. place order"],
      [1, 2, "2. reserve + save"],
      [2, 1, "pending", true],
      [1, 3, "3. charge 42.00"],
      [3, 1, "approved", true],
      [1, 2, "4. mark paid"],
      [1, 0, "5. confirmed", true],
    ],
  ),
  "first-limit": {
    height: 124,
    alt: "Capacity of each part in requests per second: load balancer 10,000, four service instances 800, database 500. The database is the first limit.",
    draw: () => (
      <>
        <path d="M6 8H140L160 38H280L300 50H434M6 104H140L160 74H280L300 62H434" />
        <Label at={[73, 52]}>Load balancer</Label>
        <Label at={[73, 69]} size={12} soft>
          10,000 / s
        </Label>
        <Label at={[220, 54]}>4 instances</Label>
        <Label at={[220, 69]} size={12} soft>
          800 / s
        </Label>
        <Label at={[367, 38]}>Database</Label>
        <Label at={[367, 80]} size={12}>
          500 / s
        </Label>
        <Label at={[367, 97]} size={11} soft>
          the first limit
        </Label>
      </>
    ),
  },
};
