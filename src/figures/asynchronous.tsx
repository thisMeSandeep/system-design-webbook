// Diagrams for chapter 9.
import { Arrow, Box, Label, sequence, Store, Strip, type Figure } from "./kit";

export const asynchronous: Record<string, Figure> = {
  "checkout-duration": {
    height: 150,
    alt: "If the request performs every step, the order takes 20 milliseconds, the charge 400, the email 250 and the report 80, or 750 in total. With background jobs, the response is sent after 425 milliseconds, and the email and the report follow afterwards.",
    draw: () => {
      const x = (ms: number) => 14 + ms * 0.52;
      return (
        <>
          <Label at={[14, 14]} anchor="start" size={12} soft>every step in the request</Label>
          <rect x={x(0)} y="22" width={20 * 0.52} height="30" rx="2" className="filled" />
          <Box at={[x(20), 22]} size={[400 * 0.52, 30]} label="charge" filled />
          <Box at={[x(420), 22]} size={[250 * 0.52, 30]} label="email" filled />
          <Box at={[x(670), 22]} size={[80 * 0.52, 30]} label="report" filled />
          <Label at={[x(750), 14]} anchor="end" size={12}>response: 750 ms</Label>
          <Label at={[14, 86]} anchor="start" size={12} soft>with background jobs</Label>
          <rect x={x(0)} y="94" width={20 * 0.52} height="30" rx="2" className="filled" />
          <Box at={[x(20), 94]} size={[400 * 0.52, 30]} label="charge" filled />
          <Box at={[x(425) + 14, 94]} size={[250 * 0.52, 30]} label="email" dashed />
          <Box at={[x(675) + 14, 94]} size={[80 * 0.52, 30]} label="report" dashed />
          <path d={`M${x(425)} 88V130`} />
          <Label at={[x(425), 144]} size={12}>response: 425 ms</Label>
          <Label at={[x(755) + 14, 144]} anchor="end" size={11.5} soft>later, in a worker</Label>
        </>
      );
    },
  },
  "message-flow": {
    height: 146,
    alt: "Three service instances send messages to a queue in the broker. The broker delivers message 1 to worker 1 and message 2 to worker 2, while messages 3 to 5 wait.",
    draw: () => (
      <>
        <Label at={[47, 12]} size={11.5} soft>producers</Label>
        <Label at={[218, 12]} size={11.5} soft>broker</Label>
        <Label at={[392, 12]} size={11.5} soft>consumers</Label>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Box at={[4, 22 + i * 42]} size={[86, 34]} label="Service" />
            <Arrow path={[[92, 39 + i * 42], [133, 70 + i * 11]]} />
          </g>
        ))}
        <rect x="136" y="46" width="164" height="70" rx="4" />
        <Label at={[218, 63]} size={12}>emails</Label>
        <Strip at={[148, 74]} cells={["5", "4", "3", "2", "1"]} widths={[28, 28, 28, 28, 28]} height={26} filled />
        <Arrow path={[[302, 74], [345, 55]]} />
        <Arrow path={[[302, 88], [345, 107]]} />
        <Label at={[322, 54]} size={12}>1</Label>
        <Label at={[322, 116]} size={12}>2</Label>
        <Box at={[348, 32]} size={[88, 40]} label="Worker 1" />
        <Box at={[348, 90]} size={[88, 40]} label="Worker 2" />
      </>
    ),
  },
  "ack-redelivery": sequence(
    "The broker delivers the message to worker 1, which stops. After the visibility timeout, the broker delivers it to worker 2, which completes the work and acknowledges the message. The broker then removes it.",
    ["Worker 1", "Broker", "Worker 2"],
    [
      [1, 0, "message 1"],
      [0, 0, "stops"],
      [1, 1, "no acknowledgement"],
      [1, 2, "message 1"],
      [2, 2, "work complete"],
      [2, 1, "acknowledge", true],
      [1, 1, "message removed"],
    ],
  ),
  "queue-vs-stream": {
    height: 178,
    alt: "In the queue, messages 4 to 6 are waiting and messages 1 to 3 have been removed. In the stream, events 1 to 6 are all present. The sales report has reached event 6 and the fraud analysis event 3.",
    draw: () => {
      const cells = [1, 2, 3, 4, 5, 6];
      return (
        <>
          <Label at={[4, 31]} anchor="start" size={13}>Queue</Label>
          {cells.map((n, i) => (
            <Box key={n} at={[90 + i * 44, 12]} size={[38, 30]} label={n < 4 ? "" : String(n)} dashed={n < 4} filled={n > 3} />
          ))}
          <Label at={[153, 58]} size={11.5} soft>processed and removed</Label>
          <Label at={[285, 58]} size={11.5} soft>waiting</Label>
          <path d="M4 74H436" className="soft" strokeDasharray="2 4" />
          <Label at={[4, 127]} anchor="start" size={13}>Stream</Label>
          {cells.map((n, i) => (
            <Box key={n} at={[90 + i * 44, 108]} size={[38, 30]} label={String(n)} filled />
          ))}
          <Label at={[362, 127]} anchor="start" size={11.5} soft>new events</Label>
          <Arrow path={[[197, 158], [197, 141]]} />
          <Label at={[197, 172]} size={12}>fraud analysis</Label>
          <Arrow path={[[329, 158], [329, 141]]} />
          <Label at={[329, 172]} size={12}>sales report</Label>
          <Label at={[90, 98]} anchor="start" size={11.5} soft>all events remain</Label>
        </>
      );
    },
  },
  "ack-order": {
    height: 138,
    alt: "If the worker acknowledges first and then stops, the email is never sent. If it sends the email first and then stops, the message is delivered again and the email is sent twice.",
    draw: () => (
      <>
        {[
          { first: "acknowledge", second: "send email", result: "Email lost", y: 22 },
          { first: "send email", second: "acknowledge", result: "Sent twice", y: 92 },
        ].map(({ first, second, result, y }, i) => (
          <g key={first}>
            <Label at={[4, y - 8]} anchor="start" size={11.5} soft>{i ? "acknowledge last" : "acknowledge first"}</Label>
            <Box at={[4, y]} size={[106, 36]} label={first} filled />
            <path d={`M112 ${y + 18}H136M160 ${y + 18}H184`} strokeDasharray="5 4" />
            <path d={`M141 ${y + 11}l14 14M155 ${y + 11}l-14 14`} />
            <Label at={[148, y + 42]} size={11.5} soft>stops</Label>
            <Box at={[186, y]} size={[106, 36]} label={second} dashed />
            <Arrow path={[[296, y + 18], [333, y + 18]]} />
            <Label at={[342, y + 22]} anchor="start" size={13}>{result}</Label>
          </g>
        ))}
      </>
    ),
  },
  "consumer-dedupe": sequence(
    "The broker delivers the message. The worker stores the identifier and the revenue in one transaction, but its acknowledgement is lost. The broker delivers the message again. The identifier already exists, so the worker only acknowledges the message.",
    ["Broker", "Worker", "Database"],
    [
      [0, 1, "order-8812-paid"],
      [1, 2, "ID and revenue"],
      [1, 1, "acknowledgement lost"],
      [0, 1, "order-8812-paid"],
      [1, 2, "ID"],
      [2, 1, "already exists", true],
      [1, 0, "acknowledge", true],
    ],
  ),
  "dead-letter-flow": {
    height: 166,
    alt: "The queue delivers a message to the worker. After success, it is removed. After a temporary failure, it returns to the queue after a wait. After 10 attempts or a permanent failure, it moves to the dead-letter queue, from which a person can return it.",
    draw: () => (
      <>
        <Box at={[4, 44]} size={[96, 46]} label="Queue" sub="emails" filled />
        <Arrow path={[[102, 67], [189, 67]]} />
        <Label at={[145, 60]} size={12}>deliver</Label>
        <Box at={[192, 44]} size={[86, 46]} label="Worker" />
        <Arrow path={[[280, 67], [357, 67]]} />
        <Label at={[318, 60]} size={12}>success</Label>
        <Box at={[360, 44]} size={[76, 46]} label="Removed" dashed />
        <Arrow path={[[235, 42], [235, 22], [52, 22], [52, 41]]} />
        <Label at={[143, 15]} size={12}>temporary failure, after a wait</Label>
        <Arrow path={[[235, 92], [235, 117]]} />
        <Label at={[243, 109]} anchor="start" size={12}>10 attempts, or permanent failure</Label>
        <Box at={[178, 120]} size={[114, 42]} label="Dead letters" sub="examined by a person" filled />
        <Arrow path={[[176, 141], [52, 141], [52, 93]]} dashed />
        <Label at={[114, 134]} size={11.5} soft>return later</Label>
      </>
    ),
  },
  "ordering-lost": sequence(
    "The queue delivers the packed event to worker 1 and the shipped event to worker 2. Worker 2 stores shipped first. Worker 1 is slow and stores packed afterwards, so the order has the wrong state.",
    ["Queue", "Worker 1", "Worker 2", "Database"],
    [
      [0, 1, "packed"],
      [0, 2, "shipped"],
      [2, 3, "shipped"],
      [1, 1, "slow query"],
      [1, 3, "packed"],
      [3, 3, "state: packed"],
    ],
  ),
  "ordering-partitions": {
    height: 146,
    alt: "The producer assigns events to three partitions according to the order ID. Partition 1 contains the paid, packed and shipped events of order 8812, and is read by worker 1. The other partitions contain events of other orders and are read by workers 2 and 3.",
    draw: () => (
      <>
        <Box at={[4, 50]} size={[78, 46]} label="Producer" sub="hash of order ID" />
        {[
          ["8812 paid", "8812 packed", "8812 shipped"],
          ["8815 paid", "8820 paid", "8815 packed"],
          ["8813 paid", "8813 packed", "8819 paid"],
        ].map((cells, i) => (
          <g key={i}>
            <Arrow path={[[84, 66 + i * 7], [109, 28 + i * 45]]} />
            <Label at={[112, 11 + i * 48]} anchor="start" size={11} soft>{"partition " + (i + 1)}</Label>
            <Strip at={[112, 16 + i * 48]} cells={cells} widths={[70, 80, 82]} height={25} filled={i === 0} />
            <Arrow path={[[346, 28 + i * 48], [363, 28 + i * 48]]} />
            <Box at={[366, 12 + i * 48]} size={[70, 33]} label={"Worker " + (i + 1)} />
          </g>
        ))}
      </>
    ),
  },
  "queue-lag": {
    height: 158,
    alt: "The number of waiting emails rises from 0 to 9,000 during the 30 minutes in which the provider is slow. It then falls to 0 over the following 38 minutes.",
    draw: () => {
      const x = (minutes: number) => 60 + minutes * 4.6;
      const y = (waiting: number) => 126 - waiting * 0.0112;
      return (
        <>
          <path d={`M${x(0)} 14V126H${x(80)}`} className="soft" />
          <path d={`M${x(0)} ${y(9000)}H${x(30)}`} className="soft" strokeDasharray="2 4" />
          <path d={`M${x(30)} ${y(9000)}V126`} className="soft" strokeDasharray="2 4" />
          <path d={`M${x(0)} ${y(0)}L${x(30)} ${y(9000)}L${x(67.5)} ${y(0)}H${x(80)}`} />
          <Label at={[54, y(9000) + 4]} anchor="end" size={11.5}>9,000</Label>
          <Label at={[54, 130]} anchor="end" size={11.5}>0</Label>
          <Label at={[x(17), 118]} size={11.5} soft>provider slow</Label>
          <Label at={[x(46), 118]} size={11.5} soft>recovery</Label>
          <Label at={[x(15), 66]} anchor="end" size={12}>+5 per s</Label>
          <Label at={[x(50), 66]} anchor="start" size={12}>−4 per s</Label>
          <Label at={[x(0), 144]} size={11} soft>0</Label>
          <Label at={[x(30), 144]} size={11} soft>30</Label>
          <Label at={[x(67.5), 144]} size={11} soft>68 minutes</Label>
        </>
      );
    },
  },
  "backpressure-chain": {
    height: 104,
    alt: "Products move from the file through the reader, a buffer of at most 10,000 products and 20 writers to the database, which stores 2,000 per second. The signal to slow down moves in the opposite direction.",
    draw: () => (
      <>
        {[
          ["File", "1 million"],
          ["Reader", "can pause"],
          ["Buffer", "at most 10,000"],
          ["Writers", "20 at a time"],
        ].map(([label, sub], i) => (
          <g key={label}>
            <Box at={[4 + i * 91, 24]} size={[74, 44]} label={label} sub={sub} filled={i === 2} />
            <Arrow path={[[79 + i * 91, 46], [93 + i * 91, 46]]} />
          </g>
        ))}
        <Store at={[368, 18]} size={[68, 54]} label="Database" sub="2,000 per s" />
        <Label at={[220, 13]} size={11.5} soft>products</Label>
        <Arrow path={[[400, 86], [42, 86]]} dashed />
        <Label at={[220, 101]} size={12}>limit reached: slow down</Label>
      </>
    ),
  },
  "schedule-claim": sequence(
    "Instances 1 and 2 both insert a row for the run at 02:00. The insert of instance 1 succeeds, and it creates the report. The insert of instance 2 adds no row, and it does nothing.",
    ["Instance 1", "Database", "Instance 2"],
    [
      [0, 1, "insert 02:00 run"],
      [2, 1, "insert 02:00 run"],
      [1, 0, "1 row", true],
      [1, 2, "0 rows", true],
      [0, 0, "creates report"],
      [2, 2, "does nothing"],
    ],
  ),
  "dual-write": sequence(
    "The service marks order 8812 as paid in the database and the commit succeeds. The service then stops, so the message to the broker is never sent.",
    ["Database", "Service", "Broker"],
    [
      [1, 0, "order 8812 paid"],
      [0, 1, "committed", true],
      [1, 1, "stops"],
      [2, 2, "no message"],
    ],
  ),
  "outbox-flow": {
    height: 136,
    alt: "The service changes the orders table and the outbox table in one transaction. The relay reads the outbox and sends the messages to the broker, which delivers them to the email and report workers.",
    draw: () => (
      <>
        <Box at={[4, 52]} size={[68, 44]} label="Service" />
        <Arrow path={[[74, 66], [107, 46]]} />
        <Arrow path={[[74, 82], [107, 102]]} />
        <rect x="98" y="16" width="102" height="116" rx="4" strokeDasharray="5 4" />
        <Label at={[149, 11]} size={11.5} soft>one transaction</Label>
        <Box at={[110, 26]} size={[78, 38]} label="orders" />
        <Box at={[110, 84]} size={[78, 38]} label="outbox" filled />
        <Arrow path={[[229, 103], [191, 103]]} />
        <Label at={[214, 96]} size={11.5}>read</Label>
        <Box at={[232, 82]} size={[58, 42]} label="Relay" filled />
        <Arrow path={[[261, 80], [261, 61]]} />
        <Label at={[268, 75]} anchor="start" size={11.5}>send</Label>
        <Box at={[226, 18]} size={[70, 40]} label="Broker" />
        <Arrow path={[[298, 32], [345, 26]]} />
        <Arrow path={[[298, 44], [345, 82]]} />
        <Box at={[348, 6]} size={[88, 38]} label="Emails" />
        <Box at={[348, 66]} size={[88, 38]} label="Sales report" />
      </>
    ),
  },
};
