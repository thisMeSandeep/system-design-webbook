// Diagrams for chapter 14.
import { Arrow, Box, Label, sequence, Store, type Figure } from "./kit";

export const walkthroughs: Record<string, Figure> = {
  "shortener-first": {
    height: 84,
    alt: "A browser sends the code to the service. The service reads the link from the database, increases the number of clicks and returns a redirect.",
    draw: () => (
      <>
        <Box at={[8, 22]} size={[92, 44]} label="Browser" />
        <Arrow path={[[102, 36], [167, 36]]} />
        <Arrow path={[[167, 54], [102, 54]]} dashed />
        <Label at={[134, 29]} size={12}>code</Label>
        <Label at={[134, 70]} size={12}>302</Label>
        <Box at={[170, 22]} size={[100, 44]} label="Service" filled />
        <Arrow path={[[272, 44], [337, 44]]} />
        <Label at={[304, 37]} size={12}>SQL</Label>
        <Store at={[340, 17]} size={[92, 54]} label="Database" />
      </>
    ),
  },
  "shortener-redirect": sequence(
    "The browser requests the code k3Xp9Qa. The service does not find it in the cache and reads it from a replica. It returns a 302 response, and stores the link in the cache for the following requests.",
    ["Browser", "Service", "Cache", "Replica"],
    [
      [0, 1, "/k3Xp9Qa"],
      [1, 2, "get"],
      [2, 1, "not found", true],
      [1, 3, "read by primary key"],
      [3, 1, "link", true],
      [1, 0, "302", true],
      [1, 2, "store, 24 h"],
    ],
  ),
  "shortener-disable": sequence(
    "A slow reader loads the old link from a replica. The link is then disabled in the primary, and the relay writes the disabled state to the cache. When the slow reader finally tries to store the old link, the cache rejects it, because the key exists.",
    ["Reader", "Cache", "Relay"],
    [
      [0, 0, "loads the old link"],
      [2, 2, "link is disabled"],
      [2, 1, "set: disabled"],
      [0, 1, "set if absent: old"],
      [1, 0, "rejected", true],
    ],
  ),
  "shortener-clicks": {
    height: 108,
    alt: "18 instances collect clicks in memory and send them to a stream once per second. A consumer adds them up for each link and day, and writes the sums to the clicks database every few minutes.",
    draw: () => (
      <>
        <Box at={[4, 24]} size={[84, 46]} label="Service" sub="18 instances" filled />
        <Arrow path={[[90, 47], [131, 47]]} />
        <Box at={[134, 24]} size={[72, 46]} label="Stream" sub="7 days" />
        <Arrow path={[[208, 47], [249, 47]]} />
        <Box at={[252, 24]} size={[80, 46]} label="Consumer" sub="adds up" />
        <Arrow path={[[334, 47], [357, 47]]} />
        <Store at={[360, 19]} size={[76, 56]} label="Clicks" sub="per day" />
        <Label at={[110, 92]} size={11.5} soft>each second</Label>
        <Label at={[345, 92]} size={11.5} soft>every few minutes</Label>
      </>
    ),
  },
  "shortener-design": {
    height: 262,
    alt: "Browsers reach the redirect instances through a load balancer. These read from the cache and, after a miss, from two replicas. Separate instances create and change links in the primary, which is copied to the replicas. A relay reads the outbox in the primary and updates the cache. The redirect instances also send clicks to a stream, from which a consumer writes to the clicks database.",
    draw: () => (
      <>
        <Box at={[4, 76]} size={[66, 44]} label="Browser" />
        <Arrow path={[[72, 98], [89, 98]]} />
        <Box at={[92, 76]} size={[70, 44]} label="Balancer" />
        <Arrow path={[[164, 90], [174, 90], [174, 32], [203, 32]]} />
        <Arrow path={[[164, 106], [174, 106], [174, 138], [203, 138]]} />
        <Box at={[206, 10]} size={[92, 44]} label="Redirects" sub="18 instances" filled />
        <Box at={[206, 116]} size={[92, 44]} label="Management" filled />
        <Arrow path={[[300, 24], [341, 24]]} />
        <Store at={[344, 2]} size={[76, 46]} label="Cache" />
        <Arrow path={[[284, 56], [284, 82], [341, 82]]} />
        <Label at={[312, 76]} size={11} soft>misses</Label>
        <Store at={[344, 60]} size={[76, 48]} label="Replicas" sub="2" />
        <Arrow path={[[300, 144], [341, 144]]} />
        <Store at={[344, 122]} size={[76, 46]} label="Primary" />
        <Arrow path={[[382, 122], [382, 113]]} />
        <Arrow path={[[342, 156], [322, 156], [322, 176]]} />
        <Box at={[296, 178]} size={[52, 26]} label="Relay" />
        <Arrow path={[[350, 191], [434, 191], [434, 25], [423, 25]]} dashed />
        <Arrow path={[[222, 56], [222, 86], [189, 86], [189, 200], [150, 200], [150, 217]]} dashed />
        <Label at={[183, 184]} anchor="end" size={11.5} soft>clicks</Label>
        <Box at={[116, 220]} size={[68, 36]} label="Stream" />
        <Arrow path={[[186, 238], [213, 238]]} />
        <Box at={[216, 220]} size={[80, 36]} label="Consumer" />
        <Arrow path={[[298, 238], [341, 238]]} />
        <Store at={[344, 212]} size={[76, 46]} label="Clicks" />
      </>
    ),
  },
  "limiter-local": {
    height: 156,
    alt: "A client sends 60 requests per second through the load balancer. Three of 20 gateway instances are shown. Each receives 3 per second, which is below the limit of 5, so all requests are accepted.",
    draw: () => (
      <>
        <Box at={[4, 54]} size={[78, 44]} label="Client" sub="60 per second" />
        <Arrow path={[[84, 76], [115, 76]]} />
        <Box at={[118, 54]} size={[80, 44]} label="Balancer" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Arrow path={[[200, 76], [255, 22 + i * 54]]} />
            <Box at={[258, 4 + i * 54]} size={[92, 36]} label={"Gateway " + [1, 2, 20][i]} filled />
            <Label at={[360, 20 + i * 54]} anchor="start" size={12}>counts 3</Label>
            <Label at={[360, 35 + i * 54]} anchor="start" size={11.5} soft>limit 5: accept</Label>
          </g>
        ))}
        <Label at={[304, 107]} size={13} soft>...</Label>
      </>
    ),
  },
  "limiter-tokens": {
    height: 156,
    alt: "The bucket contains 20 tokens. At second 1, 20 requests remove all of them. Until second 3, every new token is used immediately. The client then stops, and the bucket is full again at second 7.",
    draw: () => {
      const x = (second: number) => 50 + second * 46;
      const y = (tokens: number) => 122 - tokens * 4.8;
      return (
        <>
          <path d={`M${x(0)} 12V122H${x(8)}`} className="soft" />
          <path d={`M${x(0)} ${y(20)}H${x(1)}V${y(0.6)}H${x(3)}L${x(7)} ${y(20)}H${x(8)}`} />
          <Label at={[44, y(20) + 4]} anchor="end" size={11.5}>20</Label>
          <Label at={[44, 126]} anchor="end" size={11.5}>0</Label>
          <Label at={[x(1) + 8, y(13)]} anchor="start" size={12}>20 requests</Label>
          <Label at={[x(2), y(3)]} size={12}>5 per second</Label>
          <Label at={[x(5) + 12, y(7)]} anchor="start" size={12}>no requests: +5 per second</Label>
          {[0, 1, 3, 7].map((second) => (
            <Label key={second} at={[x(second), 139]} size={11} soft>{second === 7 ? "7 seconds" : String(second)}</Label>
          ))}
        </>
      );
    },
  },
  "limiter-race": sequence(
    "One token is left. Gateway 1 and gateway 2 both read the value 1 from Redis. Each accepts its request and writes the value 0.",
    ["Gateway 1", "Redis", "Gateway 2"],
    [
      [0, 1, "read"],
      [1, 0, "1 token", true],
      [2, 1, "read"],
      [1, 2, "1 token", true],
      [0, 1, "accept, write 0"],
      [2, 1, "accept, write 0"],
    ],
  ),
  "limiter-design": {
    height: 214,
    alt: "Clients reach the gateway, which has 20 instances with local memory. The gateway executes the script in Redis, which consists of three servers with one replica each. Accepted requests are forwarded to the services, and others receive a 429 response. The gateway loads the rules from the database every 30 seconds.",
    draw: () => (
      <>
        <Box at={[4, 82]} size={[70, 44]} label="Clients" />
        <Arrow path={[[76, 96], [143, 96]]} />
        <Arrow path={[[143, 114], [76, 114]]} dashed />
        <Label at={[110, 130]} size={12}>429</Label>
        <Box at={[146, 56]} size={[130, 96]} label="" />
        <Label at={[211, 74]}>Gateway</Label>
        <Label at={[211, 89]} size={10.5} soft>20 instances</Label>
        <Box at={[158, 98]} size={[106, 42]} label="Limiter" sub="local memory" filled />
        <Arrow path={[[278, 104], [345, 104]]} />
        <Label at={[312, 97]} size={12}>accepted</Label>
        <Box at={[348, 82]} size={[86, 44]} label="Services" />
        <Arrow path={[[211, 154], [211, 184], [323, 184]]} />
        <Label at={[268, 177]} size={12}>script</Label>
        <Store at={[326, 160]} size={[108, 48]} label="Redis" sub="3 servers, 3 replicas" />
        <Arrow path={[[326, 28], [211, 28], [211, 54]]} dashed />
        <Label at={[268, 21]} size={12}>every 30 s</Label>
        <Store at={[328, 4]} size={[106, 46]} label="Rules" />
      </>
    ),
  },
};
