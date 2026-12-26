// Diagrams for chapter 13.
import { Arrow, Box, Label, timeline, type Figure } from "./kit";

export const observability: Record<string, Figure> = {
  "correlation-id": {
    height: 150,
    alt: "The gateway creates the ID req-7f3a. It is passed to the service, stored in the queue and read by the email worker. Gateway, service and worker each send records with this ID to the log system.",
    draw: () => (
      <>
        <Box at={[4, 20]} size={[78, 40]} label="Gateway" sub="creates the ID" />
        <Arrow path={[[84, 40], [135, 40]]} />
        <Label at={[110, 14]} size={11.5} soft>req-7f3a</Label>
        <Box at={[138, 20]} size={[78, 40]} label="Service" filled />
        <Arrow path={[[218, 40], [255, 40]]} />
        <Label at={[237, 14]} size={11.5} soft>req-7f3a</Label>
        <Box at={[258, 20]} size={[62, 40]} label="Queue" />
        <Arrow path={[[322, 40], [355, 40]]} />
        <Label at={[339, 14]} size={11.5} soft>req-7f3a</Label>
        <Box at={[358, 20]} size={[78, 40]} label="Worker" filled />
        <Arrow path={[[43, 62], [43, 105]]} dashed />
        <Arrow path={[[177, 62], [177, 105]]} dashed />
        <Arrow path={[[397, 62], [397, 105]]} dashed />
        <Label at={[290, 88]} size={11.5} soft>records with req-7f3a</Label>
        <Box at={[4, 108]} size={[432, 32]} label="Log system" />
      </>
    ),
  },
  "latency-histogram": {
    height: 158,
    alt: "Of 10,000 requests, 7,000 took up to 50 milliseconds, 2,000 took 50 to 100, 600 took 100 to 200, 300 took 200 to 500 and 100 took longer. The target of 200 milliseconds lies between the third and fourth range.",
    draw: () => (
      <>
        <path d="M30 128H426" />
        {([["to 50 ms", 7000], ["50 to 100", 2000], ["100 to 200", 600], ["200 to 500", 300], ["over 500", 100]] as const).map(([name, count], i) => {
          const h = count * 0.0135;
          return (
            <g key={name}>
              <rect x={36 + i * 78} y={128 - h} width="66" height={h} className="filled" />
              <Label at={[69 + i * 78, 121 - h]} size={12}>{count.toLocaleString("en-GB")}</Label>
              <Label at={[69 + i * 78, 145]} size={11.5} soft>{name}</Label>
            </g>
          );
        })}
        <path d="M264 128V40" strokeDasharray="5 4" />
        <Label at={[264, 32]} size={12}>target: 200 ms</Label>
      </>
    ),
  },
  "red-use": {
    height: 138,
    alt: "Requests pass through the service, where rate, errors and duration are measured. The service depends on its processor, memory and connection pool, for which utilisation, saturation and errors are measured.",
    draw: () => (
      <>
        <Label at={[36, 34]} size={12}>requests</Label>
        <Arrow path={[[66, 30], [137, 30]]} />
        <Box at={[140, 8]} size={[130, 44]} label="Service" filled />
        <Label at={[284, 25]} anchor="start" size={12}>RED</Label>
        <Label at={[284, 42]} anchor="start" size={11.5} soft>rate, errors, duration</Label>
        {["Processor", "Memory", "Connections"].map((name, i) => (
          <g key={name}>
            <Arrow path={[[205, 54], [70 + i * 88, 87]]} />
            <Box at={[30 + i * 88, 90]} size={[80, 36]} label={name} />
          </g>
        ))}
        <Label at={[300, 98]} anchor="start" size={12}>USE</Label>
        <Label at={[300, 113]} anchor="start" size={11.5} soft>utilisation,</Label>
        <Label at={[300, 127]} anchor="start" size={11.5} soft>saturation, errors</Label>
      </>
    ),
  },
  "trace-checkout": timeline(
    "The checkout takes 425 milliseconds. Reserving the stock takes the first 12, the charge the next 400, and storing the result and the jobs the last 13.",
    [
      ["POST /orders", 0, 425],
      ["reserve stock", 0, 12],
      ["charge card", 12, 400],
      ["store result", 412, 13],
    ],
    "ms",
  ),
  "trace-pool-wait": timeline(
    "The product page takes 230 milliseconds. The cache lookup takes 2 milliseconds, waiting for a connection takes 180, and the three queries take 8, 8 and 6. Creating the response takes 16.",
    [
      ["GET /products/:id", 0, 230],
      ["cache lookup", 2, 2],
      ["wait for connection", 5, 180],
      ["query: product", 185, 8],
      ["query: reviews", 194, 8],
      ["query: stock", 203, 6],
      ["create response", 211, 16],
    ],
    "ms",
  ),
  "slo-levels": {
    height: 112,
    alt: "A scale of the measured share of successful requests. Above 99.9 percent, the objective is met. Between 99.5 and 99.9 percent, the team reacts. Below 99.5 percent, the agreement is violated.",
    draw: () => (
      <>
        <rect x="10" y="34" width="130" height="30" className="soft" />
        <rect x="140" y="34" width="150" height="30" />
        <rect x="290" y="34" width="140" height="30" className="filled" />
        <Label at={[75, 53]} size={12}>refund is due</Label>
        <Label at={[215, 53]} size={12}>the team reacts</Label>
        <Label at={[360, 53]} size={12}>objective met</Label>
        <path d="M140 26V74M290 26V74" strokeDasharray="5 4" />
        <Label at={[140, 18]} size={12}>SLA</Label>
        <Label at={[290, 18]} size={12}>SLO</Label>
        <Label at={[140, 90]} size={12}>99.5%</Label>
        <Label at={[290, 90]} size={12}>99.9%</Label>
        <Label at={[430, 90]} anchor="end" size={11.5} soft>100%</Label>
        <Label at={[10, 108]} anchor="start" size={11.5} soft>measured share of successful requests</Label>
      </>
    ),
  },
  "error-budget": {
    height: 150,
    alt: "The remaining budget falls slowly from 100 percent to 92 percent on day 12, then drops by 60 percentage points to 32 percent, and falls slowly to 20 percent on day 30.",
    draw: () => {
      const x = (day: number) => 56 + day * 12;
      const y = (share: number) => 122 - share * 1.06;
      return (
        <>
          <path d={`M${x(0)} 10V122H${x(30)}`} className="soft" />
          <path d={`M${x(0)} ${y(100)}L${x(12)} ${y(92)}V${y(32)}L${x(30)} ${y(20)}`} />
          <Label at={[50, y(100) + 4]} anchor="end" size={11.5}>100%</Label>
          <Label at={[50, 126]} anchor="end" size={11.5}>0%</Label>
          <Label at={[x(12) + 10, y(65)]} anchor="start" size={12}>incident: 1,800 failures</Label>
          <Label at={[x(30), y(20) - 16]} anchor="end" size={12}>20% remaining</Label>
          <Label at={[x(0), 141]} size={11} soft>0</Label>
          <Label at={[x(12), 141]} size={11} soft>day 12</Label>
          <Label at={[x(30), 141]} size={11} soft>day 30</Label>
        </>
      );
    },
  },
  "alert-routing": {
    height: 132,
    alt: "If customers are affected now or will be soon and someone can act, an engineer is notified immediately. If action is needed but not urgent, a task is created. Otherwise, the condition only appears on the dashboard.",
    draw: () => (
      <>
        <Box at={[4, 46]} size={[82, 40]} label="Condition" />
        <Arrow path={[[88, 60], [235, 23]]} />
        <Arrow path={[[88, 66], [235, 66]]} />
        <Arrow path={[[88, 72], [235, 109]]} />
        <Label at={[134, 22]} size={12}>urgent, can act</Label>
        <Label at={[172, 60]} size={12}>can wait</Label>
        <Label at={[134, 116]} size={12}>no action needed</Label>
        <Box at={[238, 6]} size={[198, 34]} label="Notify an engineer now" filled />
        <Box at={[238, 49]} size={[198, 34]} label="Create a task" />
        <Box at={[238, 92]} size={[198, 34]} label="Show on the dashboard" dashed />
      </>
    ),
  },
  "load-curve": {
    height: 166,
    alt: "The p95 latency of one instance is 60 milliseconds at 100 requests per second, 80 at 150 and 185 at 200. Beyond this it rises steeply. The usable capacity is marked at 200 requests per second, where the target of 200 milliseconds is reached.",
    draw: () => {
      const x = (rate: number) => 56 + rate * 1.5;
      const y = (ms: number) => 134 - ms * 0.25;
      return (
        <>
          <path d={`M${x(0)} 10V134H${x(245)}`} className="soft" />
          <path d={`M${x(10)} ${y(50)}C${x(60)} ${y(52)} ${x(80)} ${y(56)} ${x(100)} ${y(60)}S${x(135)} ${y(70)} ${x(150)} ${y(80)}S${x(190)} ${y(130)} ${x(200)} ${y(185)}S${x(210)} ${y(350)} ${x(212)} ${y(480)}`} />
          <path d={`M${x(0)} ${y(200)}H${x(245)}M${x(200)} ${y(185)}V134`} strokeDasharray="5 4" className="soft" />
          <Label at={[x(4), y(200) - 6]} anchor="start" size={12}>target: 200 ms</Label>
          <Label at={[50, 18]} anchor="end" size={11.5} soft>p95</Label>
          <Label at={[x(75), 108]} size={11.5} soft>resources are free</Label>
          <Label at={[x(207), 24]} anchor="end" size={12}>requests wait</Label>
          <Label at={[x(100), 149]} size={11} soft>100</Label>
          <Label at={[x(200), 149]} size={11} soft>200</Label>
          <Label at={[x(122), 163]} size={11.5} soft>requests per second</Label>
        </>
      );
    },
  },
  "incident-timeline": {
    height: 122,
    alt: "At 18:02 the setting is changed. Failures begin at 18:04. An alert is sent at 18:09. The cause is identified and the return begins at 18:21. The failures end at 18:29.",
    draw: () => {
      const x = (minute: number) => 20 + (minute - 2) * 14.6;
      const points: [number, string][] = [[2, "change"], [4, "failures"], [9, "alert"], [21, "reset begins"], [29, "normal"]];
      return (
        <>
          <rect x={x(4)} y="44" width={x(29) - x(4)} height="24" className="filled" />
          <Label at={[(x(4) + x(9)) / 2, 60]} size={11.5}>5 min</Label>
          <Label at={[(x(9) + x(21)) / 2, 60]} size={11.5}>12 min</Label>
          <Label at={[(x(21) + x(29)) / 2, 60]} size={11.5}>8 min</Label>
          {points.map(([minute, name], i) => (
            <g key={name}>
              <path d={`M${x(minute)} ${i === 1 ? 44 : 32}V${i === 1 ? 84 : 76}`} strokeDasharray="5 4" />
              <Label at={[x(minute) + (i === 1 ? 14 : 0), i === 1 ? 98 : 24]} size={12}>{name}</Label>
              <Label at={[x(minute) + (i === 1 ? 14 : 0), i === 1 ? 113 : 90]} size={11} soft>{`18:${String(minute).padStart(2, "0")}`}</Label>
            </g>
          ))}
        </>
      );
    },
  },
};
