// Diagrams for chapter 10.
import { Arrow, Box, Label, sequence, Store, type Figure } from "./kit";

export const consistency: Record<string, Figure> = {
  "consistency-timeline": {
    height: 140,
    alt: "A write changes the price from 39 to 35 and is confirmed. With strong consistency, the three later reads all return 35. With eventual consistency, the first returns 39, the second 35 and the third 39, and only later reads always return 35.",
    draw: () => (
      <>
        <path d="M150 20V118" strokeDasharray="5 4" />
        <Label at={[150, 13]} size={12}>write of 35 confirmed</Label>
        {[
          { name: "Strong", y: 46, reads: ["39", "35", "35", "35", "35"] },
          { name: "Eventual", y: 92, reads: ["39", "39", "35", "39", "35"] },
        ].map(({ name, y, reads }) => (
          <g key={name}>
            <Label at={[4, y + 5]} anchor="start" size={13}>{name}</Label>
            <path d={`M78 ${y}H90M132 ${y}H172M214 ${y}H236M278 ${y}H300M342 ${y}H380M422 ${y}H436`} className="soft" />
            {reads.map((value, i) => (
              <Box key={i} at={[[90, 172, 236, 300, 380][i], y - 14]} size={[42, 28]} label={value} filled={value === "35"} />
            ))}
          </g>
        ))}
        <Label at={[257, 128]} size={11.5} soft>copies differ</Label>
        <Label at={[401, 128]} size={11.5} soft>copies equal</Label>
      </>
    ),
  },
  "quorum-overlap": {
    height: 132,
    alt: "Three copies. The write reached copies 1 and 2, which store the price 35. Copy 3 still stores 39. The read asks copies 2 and 3, and receives 35 from copy 2.",
    draw: () => (
      <>
        <rect x="70" y="24" width="196" height="84" rx="8" />
        <rect x="174" y="18" width="196" height="96" rx="8" strokeDasharray="5 4" />
        <Label at={[120, 16]} size={12}>write: 2 of 3</Label>
        <Label at={[322, 12]} size={12}>read: 2 of 3</Label>
        {[
          ["Copy 1", "35"],
          ["Copy 2", "35"],
          ["Copy 3", "39"],
        ].map(([name, value], i) => (
          <Store key={name} at={[84 + i * 102, 36]} size={[72, 58]} label={name} sub={"price " + value} />
        ))}
        <Label at={[220, 129]} size={11.5} soft>copy 2 is in both groups</Label>
      </>
    ),
  },
  "cap-choice": {
    height: 136,
    alt: "A seller writes the price 35 to server A. The connection between servers A and B is interrupted. A customer asks server B, which still stores 39, for the price.",
    draw: () => (
      <>
        <Label at={[62, 13]} size={12}>write 35</Label>
        <Arrow path={[[62, 19], [62, 41]]} />
        <Store at={[14, 44]} size={[96, 62]} label="Server A" sub="price 35" />
        <path d="M114 78H152M180 78H218" strokeDasharray="5 4" />
        <path d="M159 71l14 14M173 71l-14 14" />
        <Label at={[166, 62]} size={11.5} soft>partition</Label>
        <Store at={[222, 44]} size={[96, 62]} label="Server B" sub="price 39" />
        <Label at={[270, 13]} size={12}>read the price</Label>
        <Arrow path={[[270, 19], [270, 41]]} />
        <Arrow path={[[322, 66], [345, 48]]} dashed />
        <Arrow path={[[322, 84], [345, 102]]} dashed />
        <Label at={[350, 44]} anchor="start" size={12}>an error</Label>
        <Label at={[350, 58]} anchor="start" size={11} soft>consistent</Label>
        <Label at={[350, 104]} anchor="start" size={12}>39</Label>
        <Label at={[350, 118]} anchor="start" size={11} soft>available</Label>
      </>
    ),
  },
  pacelc: {
    height: 142,
    alt: "Is there a partition? If yes, choose between availability and consistency. If no, choose between latency and consistency.",
    draw: () => (
      <>
        <Box at={[145, 4]} size={[150, 36]} label="Network partition?" filled />
        <Arrow path={[[180, 42], [108, 81]]} />
        <Arrow path={[[260, 42], [332, 81]]} />
        <Label at={[126, 60]} anchor="end" size={12}>yes</Label>
        <Label at={[314, 60]} anchor="start" size={12}>no</Label>
        <Box at={[4, 84]} size={[94, 38]} label="Availability" />
        <Box at={[116, 84]} size={[94, 38]} label="Consistency" />
        <Box at={[230, 84]} size={[94, 38]} label="Latency" />
        <Box at={[342, 84]} size={[94, 38]} label="Consistency" />
        <Label at={[107, 107]} size={12} soft>or</Label>
        <Label at={[333, 107]} size={12} soft>or</Label>
        <Label at={[107, 138]} size={11.5} soft>rarely</Label>
        <Label at={[333, 138]} size={11.5} soft>for every request</Label>
      </>
    ),
  },
  "two-phase-commit": sequence(
    "The coordinator asks the orders and stock databases to prepare. Both answer that they are ready. The coordinator records the decision and tells both to commit.",
    ["Orders DB", "Coordinator", "Stock DB"],
    [
      [1, 0, "prepare"],
      [1, 2, "prepare"],
      [0, 1, "ready", true],
      [2, 1, "ready", true],
      [1, 1, "records: commit"],
      [1, 0, "commit"],
      [1, 2, "commit"],
    ],
  ),
  "saga-steps": {
    height: 136,
    alt: "Step 1 stores the order and step 2 charges the card. Step 3, booking the courier, fails. The payment is then refunded, and the order is cancelled and its stock released.",
    draw: () => (
      <>
        <Box at={[4, 10]} size={[118, 42]} label="1. Order" sub="stock reserved" filled />
        <Arrow path={[[124, 31], [157, 31]]} />
        <Box at={[160, 10]} size={[118, 42]} label="2. Charge" sub="card charged" filled />
        <Arrow path={[[280, 31], [313, 31]]} />
        <Box at={[316, 10]} size={[120, 42]} label="3. Courier" sub="no capacity" dashed />
        <Arrow path={[[376, 54], [376, 107], [281, 107]]} />
        <Label at={[384, 84]} anchor="start" size={12}>fails</Label>
        <Box at={[160, 86]} size={[118, 42]} label="Refund" sub="compensates step 2" />
        <Arrow path={[[158, 107], [125, 107]]} />
        <Box at={[4, 86]} size={[118, 42]} label="Cancel" sub="compensates step 1" />
      </>
    ),
  },
  "lease-expiry": sequence(
    "Worker 1 obtains the lease for 30 seconds and is then paused for 40 seconds. The lease expires and worker 2 obtains it. Worker 2 writes its report. Worker 1 continues and overwrites the report.",
    ["Worker 1", "Lock", "Worker 2", "Storage"],
    [
      [1, 0, "lease, 30 s"],
      [0, 0, "paused 40 s"],
      [1, 1, "expired"],
      [1, 2, "lease, 30 s"],
      [2, 3, "report"],
      [0, 3, "old report"],
      [3, 3, "overwritten"],
    ],
  ),
  "fencing-token": sequence(
    "Worker 1 obtains token 33 and is paused. Worker 2 obtains token 34 and writes with it. The storage accepts the write. Worker 1 then writes with token 33, and the storage rejects it.",
    ["Worker 1", "Lock", "Worker 2", "Storage"],
    [
      [1, 0, "token 33"],
      [0, 0, "paused"],
      [1, 2, "token 34"],
      [2, 3, "token 34"],
      [3, 3, "accepted"],
      [0, 3, "token 33"],
      [3, 3, "rejected"],
    ],
  ),
  "majority-partition": {
    height: 128,
    alt: "Five members are divided by a partition. The side with three members elects a leader and continues. The side with two members has no majority and accepts no changes.",
    draw: () => (
      <>
        <rect x="4" y="20" width="248" height="78" rx="4" />
        <rect x="288" y="20" width="148" height="78" rx="4" strokeDasharray="5 4" />
        <Label at={[128, 13]} size={12}>3 of 5: majority</Label>
        <Label at={[362, 13]} size={12}>2 of 5: no majority</Label>
        {["Leader", "Member", "Member", "Member", "Member"].map((name, i) => (
          <Box key={i} at={[[14, 94, 174, 298, 368][i], 38]} size={[i < 3 ? 68 : 60, 42]} label={name} filled={i === 0} dashed={i > 2} />
        ))}
        <path d="M263 53l14 14M277 53l-14 14" />
        <Label at={[128, 118]} size={11.5} soft>accepts changes</Label>
        <Label at={[362, 118]} size={11.5} soft>accepts no changes</Label>
      </>
    ),
  },
  "consensus-write": sequence(
    "The client sends a change to the leader. The leader sends it to members 2 and 3. Member 2 stores it, so two of three members have the change, and the leader confirms it to the client. Member 3 stores it later.",
    ["Client", "Leader", "Member 2", "Member 3"],
    [
      [0, 1, "change"],
      [1, 2, "change"],
      [1, 3, "change"],
      [2, 1, "stored", true],
      [1, 1, "2 of 3 stored"],
      [1, 0, "confirmed", true],
      [3, 3, "stored later"],
    ],
  ),
};
