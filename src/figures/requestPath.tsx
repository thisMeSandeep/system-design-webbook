// Diagrams for chapter 2.
import { Arrow, Box, Label, sequence, Store, timeline, type Figure } from "./kit";

export const requestPath: Record<string, Figure> = {
  roles: {
    height: 100,
    alt: "The browser is a client of the Pantry service. The Pantry service is a client of the database and of the payment provider.",
    draw: () => (
      <>
        <Box at={[8, 24]} size={[92, 46]} label="Browser" sub="client" />
        <Box at={[166, 24]} size={[110, 46]} label="Pantry service" sub="server, and client" />
        <Store at={[348, 0]} size={[86, 44]} label="Database" />
        <Box at={[348, 58]} size={[86, 36]} label="Payments" dashed />
        <Arrow path={[[102, 47], [164, 47]]} />
        <Arrow path={[[278, 40], [346, 26]]} />
        <Arrow path={[[278, 54], [346, 74]]} />
        <Label at={[133, 40]} size={11} soft>
          asks
        </Label>
        <Label at={[312, 25]} size={11} soft>
          asks
        </Label>
        <Label at={[306, 80]} size={11} soft>
          asks
        </Label>
      </>
    ),
  },
  "whole-trip": {
    height: 168,
    alt: "A request finds an address through DNS, opens a secure connection to the load balancer, reaches a service instance, and reads the cache or the database. The response returns the same way.",
    draw: () => (
      <>
        <Box at={[4, 80]} size={[80, 44]} label="Browser" />
        <Box at={[4, 6]} size={[80, 36]} label="DNS" />
        <Box at={[130, 80]} size={[84, 44]} label="Balancer" />
        <Box at={[258, 80]} size={[78, 44]} label="Service" />
        <Box at={[370, 34]} size={[64, 36]} label="Cache" />
        <Store at={[366, 110]} size={[70, 46]} label="Database" />
        <Arrow path={[[44, 78], [44, 44]]} />
        <Arrow path={[[86, 94], [128, 94]]} />
        <Arrow path={[[216, 94], [256, 94]]} />
        <Arrow path={[[338, 90], [368, 64]]} />
        <Arrow path={[[338, 110], [364, 128]]} />
        <Arrow path={[[256, 112], [216, 112]]} dashed />
        <Arrow path={[[128, 112], [86, 112]]} dashed />
        <Label at={[52, 65]} anchor="start" size={12}>
          1
        </Label>
        <Label at={[107, 87]} size={12}>
          2
        </Label>
        <Label at={[236, 87]} size={12}>
          3
        </Label>
        <Label at={[346, 72]} size={12}>
          4
        </Label>
        <Label at={[170, 146]} size={12}>
          5  the response comes back
        </Label>
      </>
    ),
  },
  pipeline: {
    height: 142,
    alt: "Inside the service a request passes request ID, logging, authentication, rate limit and validation before the handler. A failed check returns early.",
    draw: () => (
      <>
        {["Request ID", "Logging", "Authenticate", "Rate limit", "Handler"].map(
          (name, i) => (
            <g key={name}>
              <Box at={[4 + i * 88, 22]} size={[76, 42]} label={name} filled={i === 4} />
              {i < 4 && <Arrow path={[[81 + i * 88, 43], [91 + i * 88, 43]]} />}
            </g>
          ),
        )}
        <Arrow path={[[218, 66], [218, 104]]} dashed />
        <Arrow path={[[306, 66], [306, 104]]} dashed />
        <Label at={[218, 120]} size={12}>
          401
        </Label>
        <Label at={[306, 120]} size={12}>
          429
        </Label>
        <Label at={[262, 137]} size={11} soft>
          leave early, before any real work
        </Label>
      </>
    ),
  },
  "read-path": {
    height: 176,
    alt: "The handler calls the product logic, which asks the cache first. On a miss it reads the database and fills the cache.",
    draw: () => (
      <>
        <Box at={[6, 62]} size={[88, 46]} label="Handler" sub="HTTP interface" />
        <Box at={[136, 62]} size={[106, 46]} label="Product logic" sub="business rules" />
        <Box at={[338, 12]} size={[92, 40]} label="Cache" />
        <Store at={[338, 114]} size={[92, 50]} label="Database" />
        <Arrow path={[[96, 85], [134, 85]]} />
        <Arrow path={[[244, 74], [336, 36]]} />
        <Arrow path={[[244, 98], [336, 134]]} />
        <Label at={[274, 40]} size={12}>
          1. look here
        </Label>
        <Label at={[266, 138]} size={12}>
          2. on a miss
        </Label>
        <Arrow path={[[384, 112], [384, 55]]} dashed />
        <Label at={[376, 88]} size={12} anchor="end">
          3. fill
        </Label>
      </>
    ),
  },
  "request-timeline": timeline(
    "Where 130 milliseconds go: 40 on the network there, 2 at the balancer, 3 in middleware, 1 for a cache miss, 28 in the database, 16 building the response, 40 on the network back.",
    [
      ["Network, out", 0, 40],
      ["Balancer", 40, 2],
      ["Middleware", 42, 3],
      ["Cache miss", 45, 1],
      ["Database", 46, 28],
      ["Build response", 74, 16],
      ["Network, back", 90, 40],
    ],
    "ms",
  ),
  "lost-response": sequence(
    "The service saves the order but its reply is lost. The browser times out and cannot tell whether the order exists.",
    ["Browser", "Service", "Database"],
    [
      [0, 1, "place order"],
      [1, 2, "save order"],
      [2, 1, "saved", true],
      [1, 1, "response is lost"],
      [0, 0, "timeout, result unknown"],
    ],
  ),
  "dns-lookup": sequence(
    "The browser asks its resolver for the address of pantry.example. The resolver asks a root server, then the server for the example domain ending, then Pantry's own name server, and returns the address.",
    ["Browser", "Resolver", "Name servers"],
    [
      [0, 1, "pantry.example?"],
      [1, 2, "root: servers for .example?"],
      [1, 2, ".example: who runs pantry?"],
      [1, 2, "pantry: address record?"],
      [2, 1, "203.0.113.10, keep 300 s", true],
      [1, 0, "203.0.113.10", true],
    ],
  ),
  "address-port": {
    height: 158,
    alt: "One machine with one IP address runs several programs. Port 443 leads to the web server, port 5432 to the database, and port 22 to remote login.",
    draw: () => (
      <>
        <Box at={[4, 56]} size={[104, 46]} label="Browser" sub="198.51.100.7:51844" />
        <rect x="186" y="22" width="246" height="128" rx="6" strokeDasharray="6 4" />
        <Label at={[309, 15]} size={12}>
          one machine, 203.0.113.10
        </Label>
        <Box at={[206, 34]} size={[62, 30]} label=": 443" />
        <Box at={[206, 72]} size={[62, 30]} label=": 5432" />
        <Box at={[206, 110]} size={[62, 30]} label=": 22" />
        <Label at={[290, 54]} anchor="start">
          web server
        </Label>
        <Label at={[290, 92]} anchor="start">
          database
        </Label>
        <Label at={[290, 130]} anchor="start">
          remote login
        </Label>
        <Arrow path={[[110, 74], [204, 50]]} />
      </>
    ),
  },
  "tcp-exchange": sequence(
    "Client and server exchange SYN, SYN-ACK and ACK. Data follows. One segment is lost, no acknowledgement arrives, and the client sends it again.",
    ["Client", "Server"],
    [
      [0, 1, "SYN"],
      [1, 0, "SYN-ACK", true],
      [0, 1, "ACK, then segment 1"],
      [1, 0, "ACK, received up to 1", true],
      [0, 0, "segment 2 is lost"],
      [0, 1, "segment 2, retransmitted"],
      [1, 0, "ACK, received up to 2", true],
    ],
  ),
  "connection-setup": timeline(
    "First request on a new connection: DNS 40, TCP 80, TLS 80, request and response 130, in total 330 milliseconds. The second request reuses the connection and takes 130.",
    [
      ["DNS", 0, 40],
      ["TCP handshake", 40, 80],
      ["TLS handshake", 120, 80],
      ["First request", 200, 130],
      ["Second request", 0, 130, "130 ms, reusing it"],
    ],
    "ms",
  ),
  "connection-pool": {
    height: 172,
    alt: "Many requests in the service share a pool of open connections to the payment provider. When all are busy, further requests wait.",
    draw: () => (
      <>
        <rect x="4" y="22" width="284" height="142" rx="6" strokeDasharray="6 4" />
        <Label at={[146, 14]} size={12}>
          one service instance
        </Label>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Box
              at={[16, 32 + i * 32]}
              size={[86, 25]}
              label={"request " + (i + 1)}
              dashed={i === 3}
            />
            {i < 3 && (
              <>
                <Arrow path={[[104, 44 + i * 32], [172, 44 + i * 32]]} />
                <Box at={[174, 32 + i * 32]} size={[102, 25]} label="connection" filled />
                <Arrow path={[[278, 44 + i * 32], [334, 58 + i * 18]]} />
              </>
            )}
          </g>
        ))}
        <Label at={[112, 145]} anchor="start" size={12}>
          waits for a free one
        </Label>
        <Box at={[336, 44]} size={[98, 64]} label="Payments" />
      </>
    ),
  },
  "http-versions": {
    height: 178,
    alt: "HTTP/1.1 carries one response at a time per connection. HTTP/2 mixes several on one TCP connection, so a lost packet stops all of them. HTTP/3 gives each its own stream, so a lost packet stops only one.",
    draw: () => {
      const row = (y: number, name: string, parts: string[], note: string) => (
        <g>
          <Label at={[6, y + 17]} anchor="start">
            {name}
          </Label>
          {parts.map((part, i) => (
            <Box
              key={i}
              at={[84 + i * 38, y]}
              size={[34, 25]}
              label={part}
              dashed={part === "×"}
              filled={part === "A"}
            />
          ))}
          <Label at={[84, y + 40]} anchor="start" size={11.5} soft>
            {note}
          </Label>
        </g>
      );
      return (
        <>
          {row(4, "HTTP/1.1", ["A", "A", "A", "B", "B", "C", "C"], "responses are sent one after another")}
          {row(66, "HTTP/2", ["A", "B", "×", "A", "C", "B", "C"], "one TCP connection; a lost packet delays all")}
          {row(128, "HTTP/3", ["A", "B", "×", "A", "C", "B", "C"], "separate streams; a lost packet delays one")}
        </>
      );
    },
  },
  "certificate-chain": {
    height: 146,
    alt: "A root authority already trusted by the device signs an intermediate authority, which signs the certificate for pantry.example. The browser checks the chain back to the root.",
    draw: () => (
      <>
        <Box at={[8, 20]} size={[118, 50]} label="Root authority" sub="already on device" />
        <Box at={[161, 20]} size={[118, 50]} label="Intermediate" sub="sent by server" />
        <Box at={[314, 20]} size={[118, 50]} label="pantry.example" sub="sent by server" filled />
        <Arrow path={[[128, 45], [159, 45]]} />
        <Arrow path={[[281, 45], [312, 45]]} />
        <Label at={[143, 36]} size={11}>
          signs
        </Label>
        <Label at={[296, 36]} size={11}>
          signs
        </Label>
        <Arrow path={[[373, 74], [373, 104], [67, 104], [67, 73]]} dashed />
        <Label at={[220, 122]} size={12}>
          the browser checks each signature back to the root
        </Label>
      </>
    ),
  },
  "tls-handshake": sequence(
    "In TLS 1.3 the client sends its key share, the server replies with its key share, certificate and proof, and the client then sends its first encrypted request. This takes one round trip.",
    ["Browser", "Server"],
    [
      [0, 1, "client key share, domain name"],
      [1, 0, "server key share, certificate, signature", true],
      [0, 0, "verifies certificate and signature"],
      [0, 1, "finished + first encrypted request"],
      [1, 0, "encrypted response", true],
    ],
  ),
  "proxy-sides": {
    height: 206,
    alt: "A forward proxy stands in front of clients and speaks for them. A reverse proxy stands in front of servers and speaks for them.",
    draw: () => (
      <>
        <rect x="4" y="22" width="216" height="72" rx="6" strokeDasharray="6 4" />
        <Label at={[112, 14]} size={12}>
          company network
        </Label>
        <Box at={[14, 40]} size={[80, 38]} label="Laptops" />
        <Box at={[128, 34]} size={[82, 50]} label="Forward" sub="proxy" filled />
        <Box at={[330, 40]} size={[100, 38]} label="Any website" />
        <Arrow path={[[96, 59], [126, 59]]} />
        <Arrow path={[[212, 59], [328, 59]]} />
        <Label at={[274, 51]} size={11} soft>
          internet
        </Label>
        <Box at={[4, 144]} size={[100, 38]} label="Any browser" />
        <Box at={[230, 138]} size={[82, 50]} label="Reverse" sub="proxy" filled />
        <Box at={[346, 144]} size={[80, 38]} label="Services" />
        <rect x="220" y="126" width="216" height="74" rx="6" strokeDasharray="6 4" />
        <Label at={[328, 118]} size={12}>
          Pantry
        </Label>
        <Arrow path={[[106, 163], [228, 163]]} />
        <Arrow path={[[314, 163], [344, 163]]} />
        <Label at={[162, 155]} size={11} soft>
          internet
        </Label>
      </>
    ),
  },
  "reverse-proxy": {
    height: 176,
    alt: "HTTPS arrives at the reverse proxy, which ends TLS and sends each path to a group of servers: the API to the Pantry service, admin to the warehouse tool, and everything else to static files.",
    draw: () => (
      <>
        <Box at={[4, 66]} size={[78, 42]} label="Browser" />
        <Box at={[142, 58]} size={[104, 58]} label="Reverse proxy" sub="TLS ends here" filled />
        <Box at={[324, 8]} size={[110, 40]} label="Pantry service" />
        <Box at={[324, 67]} size={[110, 40]} label="Warehouse tool" />
        <Box at={[324, 126]} size={[110, 40]} label="Static files" />
        <Arrow path={[[84, 87], [140, 87]]} />
        <Arrow path={[[248, 74], [322, 30]]} />
        <Arrow path={[[248, 87], [322, 87]]} />
        <Arrow path={[[248, 100], [322, 144]]} />
        <Label at={[111, 80]} size={11.5}>
          HTTPS
        </Label>
        <Label at={[270, 42]} size={11.5}>
          /api
        </Label>
        <Label at={[287, 81]} size={11.5}>
          /admin
        </Label>
        <Label at={[268, 138]} size={11.5}>
          the rest
        </Label>
      </>
    ),
  },
};
