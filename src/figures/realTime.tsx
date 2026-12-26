// Diagrams for chapter 11.
import { Arrow, Box, Label, sequence, type Figure } from "./kit";

export const realTime: Record<string, Figure> = {
  polling: sequence(
    "The browser requests the state of the order every 5 seconds. The first two answers are packed. The order is then shipped, and the third answer is shipped.",
    ["Browser", "Service"],
    [
      [0, 1, "0 s: state of order 8812?"],
      [1, 0, "packed", true],
      [0, 1, "5 s: state of order 8812?"],
      [1, 0, "packed", true],
      [1, 1, "7 s: shipped"],
      [0, 1, "10 s: state of order 8812?"],
      [1, 0, "shipped", true],
    ],
  ),
  "long-polling": sequence(
    "The browser sends a request, and the service answers after 25 seconds that nothing has changed. The browser immediately sends another request. When the order is shipped, the service answers at once.",
    ["Browser", "Service"],
    [
      [0, 1, "changes after version 3?"],
      [1, 1, "waits 25 s"],
      [1, 0, "no change", true],
      [0, 1, "changes after version 3?"],
      [1, 1, "order is shipped"],
      [1, 0, "version 4: shipped", true],
    ],
  ),
  "sse-reconnect": sequence(
    "The service sends event 3. The connection is lost, and event 4 occurs. The browser connects again with Last-Event-ID 3, and the service sends event 4.",
    ["Browser", "Service"],
    [
      [1, 0, "id 3: packed"],
      [0, 0, "connection lost"],
      [1, 1, "id 4: shipped"],
      [0, 1, "Last-Event-ID: 3"],
      [1, 0, "id 4: shipped"],
    ],
  ),
  "websocket-exchange": sequence(
    "The browser requests an upgrade, and the service answers with 101. Afterwards the browser sends two messages, and the service sends messages without a request.",
    ["Browser", "Service"],
    [
      [0, 1, "GET /chat, Upgrade: websocket"],
      [1, 0, "101 Switching Protocols", true],
      [0, 1, "message"],
      [1, 0, "accepted"],
      [1, 0, "typing"],
      [1, 0, "new message"],
      [0, 1, "message"],
    ],
  ),
  "websocket-lifecycle": {
    height: 132,
    alt: "A connection passes through the states connecting, open, closing and closed. If it is lost while open, it becomes closed directly. After a random wait, the client connects again.",
    draw: () => (
      <>
        {["Connecting", "Open", "Closing", "Closed"].map((label, i) => (
          <g key={label}>
            <Box at={[4 + i * 116, 42]} size={[84, 40]} label={label} filled={i === 1} />
            {i < 3 && <Arrow path={[[90 + i * 116, 62], [117 + i * 116, 62]]} />}
          </g>
        ))}
        <Label at={[103, 54]} size={11.5}>101</Label>
        <Arrow path={[[162, 40], [162, 20], [394, 20], [394, 39]]} dashed />
        <Label at={[278, 14]} size={12}>network lost</Label>
        <Arrow path={[[394, 84], [394, 108], [46, 108], [46, 85]]} />
        <Label at={[220, 125]} size={12}>connect again after a random wait</Label>
      </>
    ),
  },
  "transport-directions": {
    height: 150,
    alt: "With polling, the client sends three requests and receives three answers. With Server-Sent Events, it sends one request and receives three events. With a WebSocket, messages are sent in both directions.",
    draw: () => (
      <>
        {[
          { name: "Polling", messages: [1, 0, 1, 0, 1, 0] },
          { name: "SSE", messages: [1, 0, 0, 0] },
          { name: "WebSocket", messages: [1, 0, 1, 0, 0, 1] },
        ].map(({ name, messages }, i) => {
          const x = 14 + i * 150;
          return (
            <g key={name}>
              <Label at={[x + 56, 13]} size={13}>{name}</Label>
              <Label at={[x, 32]} anchor="start" size={11} soft>client</Label>
              <Label at={[x + 112, 32]} anchor="end" size={11} soft>server</Label>
              <path d={`M${x + 4} 38V146M${x + 108} 38V146`} strokeDasharray="2 4" className="soft" />
              {messages.map((up, k) => (
                <Arrow
                  key={k}
                  path={up ? [[x + 8, 50 + k * 18], [x + 104, 50 + k * 18]] : [[x + 104, 50 + k * 18], [x + 8, 50 + k * 18]]}
                  dashed={!up && i === 0}
                />
              ))}
            </g>
          );
        })}
      </>
    ),
  },
  heartbeat: sequence(
    "The server sends a ping and the client answers with a pong. The client then loses its network. The next ping is not answered, and the server ends the connection.",
    ["Client", "Server"],
    [
      [1, 0, "0 s: ping"],
      [0, 1, "pong", true],
      [0, 0, "network lost"],
      [1, 0, "25 s: ping, not received"],
      [1, 1, "50 s: no pong, terminate"],
    ],
  ),
  "websocket-pubsub": {
    height: 164,
    alt: "The member of staff sends a reply to instance 3. Instance 3 publishes it to Redis. Redis delivers it to instance 1, which sends it to Asha. Instance 2 has no interested clients and receives nothing.",
    draw: () => (
      <>
        <Box at={[4, 8]} size={[74, 38]} label="Asha" />
        <Box at={[4, 120]} size={[74, 38]} label="Staff" />
        {["Instance 1", "Instance 2", "Instance 3"].map((name, i) => (
          <Box key={name} at={[146, 8 + i * 56]} size={[100, 38]} label={name} filled={i !== 1} dashed={i === 1} />
        ))}
        <Box at={[338, 58]} size={[98, 48]} label="Redis" sub="Pub/Sub" filled />
        <Arrow path={[[80, 139], [143, 139]]} />
        <Label at={[111, 132]} size={12}>1. reply</Label>
        <Arrow path={[[248, 139], [366, 139], [366, 109]]} />
        <Label at={[304, 132]} size={12}>2. publish</Label>
        <Arrow path={[[366, 56], [366, 27], [249, 27]]} />
        <Label at={[304, 20]} size={12}>3. deliver</Label>
        <Arrow path={[[143, 27], [81, 27]]} />
        <Label at={[111, 20]} size={12}>4. send</Label>
        <Label at={[256, 87]} anchor="start" size={11} soft>not subscribed</Label>
      </>
    ),
  },
  "chat-send": sequence(
    "The client sends message c-1042. The server stores it with number 58, but the acknowledgement is lost. The client repeats the message with the same ID. The database already contains it, and the server answers with number 58.",
    ["Client", "Server", "Database"],
    [
      [0, 1, "c-1042"],
      [1, 2, "store, number 58"],
      [1, 1, "acknowledgement lost"],
      [0, 1, "c-1042 again"],
      [1, 2, "store"],
      [2, 1, "exists: number 58", true],
      [1, 0, "accepted, 58", true],
    ],
  ),
  "chat-gap": sequence(
    "The server sends message 58. Message 59 is lost. The server sends message 60. The client requests all messages after 58 and receives 59 and 60.",
    ["Client", "Server"],
    [
      [1, 0, "message 58"],
      [1, 1, "message 59 is lost"],
      [1, 0, "message 60"],
      [0, 1, "messages after 58?"],
      [1, 0, "59 and 60", true],
    ],
  ),
  "presence-expiry": {
    height: 112,
    alt: "Heartbeats arrive at 0, 25 and 50 seconds, and then stop. The entry expires at 110 seconds, 60 seconds after the last heartbeat. The user is shown as online until then.",
    draw: () => {
      const x = (s: number) => 30 + s * 2.9;
      return (
        <>
          <rect x={x(0)} y="40" width={110 * 2.9} height="22" rx="2" className="filled" />
          <Label at={[x(27), 55]} size={12}>online</Label>
          <Label at={[x(83), 55]} size={12}>60 s without a heartbeat</Label>
          <Label at={[x(127), 55]} size={12}>offline</Label>
          {[0, 25, 50].map((s) => (
            <Arrow key={s} path={[[x(s), 20], [x(s), 38]]} />
          ))}
          <Label at={[x(25), 13]} size={12}>heartbeats</Label>
          <path d={`M${x(0)} 78H${x(136)}`} className="soft" />
          {[0, 25, 50, 110].map((s) => (
            <Label key={s} at={[x(s), 96]} size={11.5} soft>{s + " s"}</Label>
          ))}
        </>
      );
    },
  },
};
