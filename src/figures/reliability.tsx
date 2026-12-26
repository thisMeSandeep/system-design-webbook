// Diagrams for chapter 8.
import { Arrow, Box, Label, sequence, Store, type Figure } from "./kit";

// Several identical components, drawn as a stack.
function Stack({ at: [x, y], size: [w, h], label, sub }: {
  at: [number, number];
  size: [number, number];
  label: string;
  sub?: string;
}) {
  return (
    <g>
      <path d={`M${x + 6} ${y - 1}V${y - 6}H${x + w + 6}V${y + h - 6}H${x + w + 1}`} />
      <Box at={[x, y]} size={[w, h]} label={label} sub={sub} filled />
    </g>
  );
}

export const reliability: Record<string, Figure> = {
  "failure-points": {
    height: 176,
    alt: "Customers reach two load balancers and 31 service instances. The service uses a session store with a replica, a database with replicas, and one payment provider. All of these except the payment provider are in one region.",
    draw: () => (
      <>
        <rect x="80" y="4" width="242" height="166" rx="4" strokeDasharray="5 4" />
        <Label at={[90, 160]} anchor="start" size={11.5} soft>one region</Label>
        <Arrow path={[[62, 87], [89, 87]]} />
        <Label at={[32, 91]} size={12}>requests</Label>
        <Stack at={[92, 64]} size={[62, 46]} label="Load" sub="balancers" />
        <Arrow path={[[162, 87], [177, 87]]} />
        <Stack at={[180, 64]} size={[54, 46]} label="Service" sub="31" />
        <Arrow path={[[242, 76], [255, 48]]} />
        <Stack at={[258, 18]} size={[54, 42]} label="Redis" sub="+ replica" />
        <Arrow path={[[242, 98], [255, 126]]} />
        <Stack at={[258, 112]} size={[54, 42]} label="Data" sub="+ replicas" />
        <Arrow path={[[242, 87], [347, 87]]} />
        <Box at={[350, 64]} size={[86, 46]} label="Payment" sub="provider" />
      </>
    ),
  },
  "zone-capacity": {
    height: 158,
    alt: "With 31 instances, 70 percent of the capacity is used, and 109 percent after the loss of a zone. With 39 instances, 56 percent is used, and 83 percent after the loss of a zone.",
    draw: () => {
      const x = (percent: number) => 150 + percent * 2.1;
      return (
        <>
          {(
            [
              ["31 instances", 70],
              ["20 after the loss", 109],
              ["39 instances", 56],
              ["26 after the loss", 83],
            ] as const
          ).map(([label, used], i) => {
            const y = 22 + i * 32 + (i > 1 ? 10 : 0);
            return (
              <g key={label}>
                <Label at={[142, y + 15]} anchor="end" size={12}>{label}</Label>
                <rect x="150" y={y} width={used * 2.1} height="21" rx="2" className="filled" />
                <Label at={[x(used) + 6, y + 15]} anchor="start" size={12}>{used + "%"}</Label>
              </g>
            );
          })}
          <path d={`M${x(100)} 18V154`} strokeDasharray="5 4" />
          <Label at={[x(100), 12]} size={11.5}>full capacity</Label>
        </>
      );
    },
  },
  "health-check-types": {
    height: 122,
    alt: "The platform requests /live and restarts the process if the check fails. The load balancer requests /ready and stops sending requests if the check fails.",
    draw: () => (
      <>
        <Box at={[4, 8]} size={[104, 42]} label="Platform" />
        <Box at={[4, 72]} size={[104, 42]} label="Load balancer" />
        <Arrow path={[[110, 29], [179, 46]]} />
        <Arrow path={[[110, 93], [179, 76]]} />
        <Label at={[148, 27]} size={12}>/live</Label>
        <Label at={[148, 104]} size={12}>/ready</Label>
        <Box at={[182, 36]} size={[86, 50]} label="Instance" filled />
        <Label at={[288, 26]} anchor="start" size={11.5} soft>if /live fails:</Label>
        <Label at={[288, 42]} anchor="start" size={12}>restart the process</Label>
        <Label at={[288, 88]} anchor="start" size={11.5} soft>if /ready fails:</Label>
        <Label at={[288, 104]} anchor="start" size={12}>send no requests to it</Label>
      </>
    ),
  },
  "failover-steps": sequence(
    "The monitor receives no response from the old primary. It isolates the old primary, promotes the replica and directs the service to it.",
    ["Service", "Monitor", "Old primary", "Replica"],
    [
      [1, 2, "check"],
      [1, 1, "5 checks failed"],
      [1, 2, "isolate"],
      [1, 3, "promote"],
      [1, 0, "new address"],
    ],
  ),
  "split-brain": {
    height: 150,
    alt: "The network between zone A and zone B is interrupted. The old primary in zone A and the new primary in zone B each accept an order for the last frying pan.",
    draw: () => (
      <>
        {[
          { x: 4, zone: "zone A", label: "Old primary", order: "order 8812" },
          { x: 256, zone: "zone B", label: "New primary", order: "order 8813" },
        ].map(({ x, zone, label, order }) => (
          <g key={zone}>
            <rect x={x} y="20" width="180" height="126" rx="4" strokeDasharray="5 4" />
            <Label at={[x + 90, 13]} size={12} soft>{zone}</Label>
            <Label at={[x + 90, 38]} size={12}>{order}</Label>
            <Arrow path={[[x + 90, 44], [x + 90, 63]]} />
            <Store at={[x + 34, 66]} size={[112, 70]} label={label} sub="sells the last pan" />
          </g>
        ))}
        <path d="M152 101H208M232 101H288" strokeDasharray="5 4" />
        <path d="M213 94l14 14M227 94l-14 14" />
        <Label at={[220, 84]} size={11.5} soft>no link</Label>
      </>
    ),
  },
  "nested-timeouts": {
    height: 148,
    alt: "The browser waits 15 seconds, the load balancer 10 and the service 8. Within the service, the first transaction has 0.5 seconds, two charge attempts have 3 seconds each with a wait of 0.5 seconds between them, and the second transaction has 0.5 seconds.",
    draw: () => {
      const x = (seconds: number) => 100 + seconds * 19;
      return (
        <>
          {(
            [
              ["Browser", 0, 15, "15 s"],
              ["Load balancer", 0, 10, "10 s"],
              ["Service", 0, 8, "8 s"],
              ["Charges", 0.5, 3, ""],
              ["", 4, 3, "3 s each"],
              ["Transactions", 0, 0.5, ""],
              ["", 7, 0.5, "0.5 s each"],
            ] as const
          ).map(([label, start, length, note], i) => {
            const y = 6 + [0, 1, 2, 3, 3, 4, 4][i] * 25;
            return (
              <g key={i}>
                <Label at={[92, y + 13]} anchor="end" size={12}>{label}</Label>
                <rect x={x(start)} y={y} width={length * 19} height="17" rx="2" className="filled" />
                <Label at={[x(start + length) + 5, y + 13]} anchor="start" size={11} soft>{note}</Label>
              </g>
            );
          })}
          <path d={`M100 131h${15 * 19}`} className="soft" />
          <Label at={[100, 145]} anchor="start" size={11} soft>0</Label>
          <Label at={[x(15), 145]} anchor="end" size={11} soft>15 seconds</Label>
        </>
      );
    },
  },
  "retry-jitter": {
    height: 138,
    alt: "Without jitter, all requests return together after 1 second and again after 3 seconds. With jitter, they are spread over the whole period.",
    draw: () => {
      const x = (seconds: number) => 104 + seconds * 100;
      // Fixed values, so that the drawing is the same each time.
      const spread = [0.08, 0.19, 0.27, 0.41, 0.52, 0.6, 0.73, 0.88, 0.97, 1.12, 1.3, 1.44, 1.63, 1.78, 1.97, 2.12, 2.31, 2.58];
      return (
        <>
          <Label at={[94, 40]} anchor="end" size={12}>without jitter</Label>
          {[1, 3].map((s) =>
            Array.from({ length: 9 }, (_, k) => (
              <path key={s + "-" + k} d={`M${x(s) + k * 1.8} 14V48`} />
            )),
          )}
          <path d={`M${x(0)} 48H${x(3.25)}`} className="soft" />
          <Label at={[94, 100]} anchor="end" size={12}>with jitter</Label>
          {spread.map((s) => (
            <path key={s} d={`M${x(s)} 74V108`} />
          ))}
          <path d={`M${x(0)} 108H${x(3.25)}`} className="soft" />
          {[0, 1, 2, 3].map((s) => (
            <Label key={s} at={[x(s), 128]} size={11} soft>{s + " s"}</Label>
          ))}
        </>
      );
    },
  },
  "charge-retry": sequence(
    "Pantry sends a charge to the provider, which charges the card. The response is lost. After the timeout, Pantry repeats the charge with the same key and receives the original result.",
    ["Pantry", "Payment provider"],
    [
      [0, 1, "charge, order-8812-charge"],
      [1, 1, "card charged"],
      [0, 0, "timeout after 3 s"],
      [0, 0, "random wait"],
      [0, 1, "charge, order-8812-charge"],
      [1, 0, "original result", true],
    ],
  ),
  "retry-layers": {
    height: 104,
    alt: "The browser sends 3 requests to the orders service, which sends 9 to the stock service, which sends 27 queries to the database.",
    draw: () => (
      <>
        <Box at={[4, 28]} size={[72, 50]} label="Browser" />
        <Box at={[122, 28]} size={[72, 50]} label="Orders" />
        <Box at={[240, 28]} size={[72, 50]} label="Stock" />
        <Store at={[358, 22]} size={[78, 62]} label="Database" />
        {["3", "9", "27"].map((count, i) => (
          <g key={count}>
            <Label at={[99 + i * 118, 42]} size={15}>{count}</Label>
            <Arrow path={[[79 + i * 118, 53], [119 + i * 118, 53]]} />
          </g>
        ))}
        <Label at={[99, 98]} size={11.5} soft>3 attempts</Label>
        <Label at={[217, 98]} size={11.5} soft>3 for each</Label>
        <Label at={[335, 98]} size={11.5} soft>3 for each</Label>
      </>
    ),
  },
  "breaker-states": {
    height: 150,
    alt: "A closed breaker opens after too many failures. After a waiting period, it becomes half-open. If the test succeeds, it closes. If the test fails, it opens again.",
    draw: () => (
      <>
        <Box at={[4, 14]} size={[116, 46]} label="Closed" sub="calls are sent" filled />
        <Box at={[320, 14]} size={[116, 46]} label="Open" sub="calls are rejected" filled />
        <Box at={[162, 100]} size={[116, 46]} label="Half-open" sub="one test call" filled />
        <Arrow path={[[122, 37], [317, 37]]} />
        <Label at={[220, 30]} size={12}>too many failures</Label>
        <Arrow path={[[350, 62], [350, 112], [281, 112]]} />
        <Label at={[343, 82]} anchor="end" size={12}>after 5 seconds</Label>
        <Arrow path={[[281, 134], [404, 134], [404, 63]]} dashed />
        <Label at={[398, 128]} anchor="end" size={12}>fails</Label>
        <Arrow path={[[159, 123], [62, 123], [62, 63]]} />
        <Label at={[70, 116]} anchor="start" size={12}>succeeds</Label>
      </>
    ),
  },
  bulkheads: {
    height: 116,
    alt: "On the left, reports occupy all 10 connections of a shared pool, and checkout waits. On the right, reports occupy their 6 connections, and 4 remain for checkout.",
    draw: () => {
      const connections = (x: number, count: number, used: boolean) =>
        Array.from({ length: count }, (_, k) => (
          <rect key={x + "-" + k} x={x + (k % 2) * 26} y={26 + Math.floor(k / 2) * 17} width="22" height="13" rx="2" className={used ? "filled" : undefined} />
        ));
      return (
        <>
          <Label at={[105, 14]} size={12} soft>shared pool</Label>
          <Label at={[4, 56]} anchor="start" size={12}>reports: 10</Label>
          {connections(92, 10, true)}
          <Label at={[150, 56]} anchor="start" size={12}>checkout</Label>
          <Label at={[150, 71]} anchor="start" size={12}>waits</Label>
          <path d="M214 8V112" strokeDasharray="2 4" className="soft" />
          <Label at={[330, 14]} size={12} soft>separate pools</Label>
          {connections(246, 6, true)}
          <Label at={[270, 94]} size={12}>reports: 6</Label>
          <path d="M325 24V98" strokeDasharray="5 4" />
          {connections(356, 4, false)}
          <Label at={[380, 77]} size={12}>checkout: 4</Label>
        </>
      );
    },
  },
  "deadline-chain": {
    height: 84,
    alt: "The client allows 2,000 milliseconds. The orders service uses 1,500 and passes on 500. The stock service uses 200 and passes on 300 to the database.",
    draw: () => (
      <>
        {(
          [
            ["Client", "waits 2,000 ms"],
            ["Orders", "uses 1,500 ms"],
            ["Stock", "uses 200 ms"],
            ["Database", ""],
          ] as const
        ).map(([label, sub], i) => (
          <Box key={label} at={[4 + i * 117, 26]} size={[81, 46]} label={label} sub={sub || undefined} filled={i > 0} />
        ))}
        {["2,000", "500", "300"].map((left, i) => (
          <g key={left}>
            <Label at={[103 + i * 117, 38]} size={12}>{left}</Label>
            <Arrow path={[[88 + i * 117, 49], [118 + i * 117, 49]]} />
          </g>
        ))}
        <Label at={[220, 13]} size={11.5} soft>remaining time in milliseconds</Label>
      </>
    ),
  },
  "shutdown-sequence": sequence(
    "The platform sends SIGTERM. The instance answers the readiness check with 503 and still processes the requests that arrive. After the load balancer has excluded it, it finishes the current requests and exits.",
    ["Load balancer", "Instance", "Platform"],
    [
      [2, 1, "SIGTERM"],
      [0, 1, "/ready"],
      [1, 0, "503", true],
      [0, 1, "last requests"],
      [0, 0, "excluded"],
      [1, 1, "finish requests"],
      [1, 2, "exit", true],
    ],
  ),
  "rolling-deployment": {
    height: 132,
    alt: "Six instances in four stages. At first all have version 1. Two at a time are replaced, until all have version 2.",
    draw: () => (
      <>
        {["start", "group 1", "group 2", "end"].map((stage, row) => (
          <g key={stage}>
            <Label at={[70, 21 + row * 33]} anchor="end" size={12} soft>{stage}</Label>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const group = Math.floor(i / 2) + 1;
              const replacing = group === row && row < 3;
              const updated = group < row || row === 3;
              return (
                <Box
                  key={i}
                  at={[84 + i * 59, 4 + row * 33]}
                  size={[52, 26]}
                  label={replacing ? "..." : updated ? "v2" : "v1"}
                  filled={updated}
                  dashed={replacing}
                />
              );
            })}
          </g>
        ))}
      </>
    ),
  },
  "blue-green": {
    height: 134,
    alt: "The load balancer sends all requests to the green environment with version 2. The blue environment with version 1 is still running. Both use the same database.",
    draw: () => (
      <>
        <Box at={[4, 43]} size={[104, 48]} label="Load balancer" />
        <Arrow path={[[110, 57], [175, 32]]} dashed />
        <Arrow path={[[110, 77], [175, 102]]} />
        <Label at={[138, 30]} size={11.5} soft>return</Label>
        <Label at={[134, 108]} size={11.5}>all requests</Label>
        <Box at={[178, 6]} size={[120, 46]} label="Blue: v1" sub="31 instances, idle" dashed />
        <Box at={[178, 82]} size={[120, 46]} label="Green: v2" sub="31 instances" filled />
        <Arrow path={[[300, 32], [345, 56]]} dashed />
        <Arrow path={[[300, 102], [345, 80]]} />
        <Store at={[348, 36]} size={[88, 62]} label="Database" sub="shared" />
      </>
    ),
  },
  "canary-steps": {
    height: 132,
    alt: "The share of the new version increases in steps from 5 percent to 25, 50 and 100 percent.",
    draw: () => (
      <>
        {[5, 25, 50, 100].map((share, i) => (
          <g key={share}>
            <rect x={64 + i * 88} y="22" width="60" height="86" rx="2" />
            <rect x={64 + i * 88} y={108 - share * 0.86} width="60" height={share * 0.86} rx="2" className="filled" />
            <Label at={[94 + i * 88, 14]} size={12}>{share + "%"}</Label>
            <Label at={[94 + i * 88, 125]} size={11.5} soft>{"step " + (i + 1)}</Label>
            {i < 3 && <Arrow path={[[128 + i * 88, 65], [148 + i * 88, 65]]} />}
          </g>
        ))}
        <Label at={[54, 104]} anchor="end" size={12}>new</Label>
        <Label at={[54, 38]} anchor="end" size={12}>old</Label>
      </>
    ),
  },
  "rpo-rto": {
    height: 96,
    alt: "A time line with the last usable copy, the event and the restored system. The time between the last copy and the event is the data lost, limited by the RPO. The time between the event and the restoration is the downtime, limited by the RTO.",
    draw: () => (
      <>
        <Arrow path={[[10, 62], [432, 62]]} />
        {(
          [
            [80, "last copy"],
            [190, "event"],
            [370, "restored"],
          ] as const
        ).map(([x, label]) => (
          <g key={label}>
            <circle cx={x} cy="62" r="4" className="dot" />
            <Label at={[x, 84]} size={12}>{label}</Label>
          </g>
        ))}
        <Arrow path={[[186, 40], [82, 40]]} />
        <Label at={[134, 32]} size={12}>data lost</Label>
        <Label at={[134, 14]} size={11.5} soft>at most the RPO</Label>
        <Arrow path={[[194, 40], [368, 40]]} />
        <Label at={[280, 32]} size={12}>downtime</Label>
        <Label at={[280, 14]} size={11.5} soft>at most the RTO</Label>
      </>
    ),
  },
};
