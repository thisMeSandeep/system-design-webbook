// Diagrams for chapter 14.
import { Arrow, Box, Label, sequence, Store, type Figure } from "./kit";

function TwoWay({ path }: { path: [number, number][] }) {
  return (
    <>
      <Arrow path={path} />
      <Arrow path={[...path].reverse()} />
    </>
  );
}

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
  "notify-first": {
    height: 138,
    alt: "The orders service calls the notification service. This reads the preferences from the database and then calls the providers for push, email and SMS.",
    draw: () => (
      <>
        <Box at={[4, 46]} size={[96, 44]} label="Orders" sub="calling service" />
        <Arrow path={[[102, 68], [145, 68]]} />
        <Box at={[148, 46]} size={[108, 44]} label="Notifications" filled />
        <Arrow path={[[202, 92], [202, 105]]} />
        <Label at={[264, 128]} anchor="start" size={11.5} soft>preferences</Label>
        <Store at={[148, 100]} size={[108, 36]} label="Database" />
        {["Push", "Email", "SMS"].map((name, i) => (
          <g key={name}>
            <Arrow path={[[258, 68], [327, 20 + i * 44]]} />
            <Box at={[330, 4 + i * 44]} size={[104, 32]} label={name} dashed />
          </g>
        ))}
      </>
    ),
  },
  "notify-priorities": {
    height: 144,
    alt: "Three queues for email. Critical emails are not limited, transactional ones have at least 750 per second, and marketing has at most 750. All are sent to the email provider, which permits 1,500 per second.",
    draw: () => (
      <>
        {[["Critical", "not limited"], ["Transactional", "at least 750 per s"], ["Marketing", "at most 750 per s"]].map(([name, rate], i) => (
          <g key={name}>
            <Box at={[4, 6 + i * 48]} size={[132, 38]} label={name} sub={rate} />
            <Arrow path={[[138, 24 + i * 48], [173, 24 + i * 48]]} />
            <Box at={[176, 6 + i * 48]} size={[74, 38]} label="Senders" filled />
            <Arrow path={[[252, 24 + i * 48], [327, 58 + i * 14]]} />
          </g>
        ))}
        <Box at={[330, 48]} size={[106, 48]} label="Provider" sub="1,500 per second" dashed />
      </>
    ),
  },
  "notify-states": {
    height: 150,
    alt: "A delivery begins in the state sending. It can become sent, and then delivered or rejected after a report from the provider. From sending, it can also become expired, suppressed or undeliverable without being sent.",
    draw: () => (
      <>
        <Box at={[4, 16]} size={[92, 38]} label="sending" />
        <Arrow path={[[98, 35], [167, 35]]} />
        <Label at={[132, 28]} size={12}>accepted</Label>
        <Box at={[170, 16]} size={[84, 38]} label="sent" />
        <Arrow path={[[256, 29], [337, 21]]} />
        <Arrow path={[[256, 42], [337, 63]]} />
        <Label at={[292, 14]} size={12}>report</Label>
        <Box at={[340, 4]} size={[96, 34]} label="delivered" filled />
        <Box at={[340, 48]} size={[96, 34]} label="rejected" filled />
        <Arrow path={[[50, 56], [50, 109]]} />
        <Label at={[58, 86]} anchor="start" size={12}>not sent</Label>
        <Box at={[4, 112]} size={[92, 34]} label="expired" filled />
        <Box at={[108, 112]} size={[104, 34]} label="suppressed" filled />
        <Box at={[224, 112]} size={[116, 34]} label="undeliverable" filled />
      </>
    ),
  },
  "notify-fallback": sequence(
    "The planner requests a push notification and creates a check that runs after 10 seconds. The check finds no confirmation, so an SMS is sent.",
    ["Planner", "Push", "Check", "SMS"],
    [
      [0, 1, "code"],
      [0, 2, "run in 10 s"],
      [2, 1, "state?"],
      [1, 2, "sent only", true],
      [2, 3, "code"],
    ],
  ),
  "notify-campaign": {
    height: 130,
    alt: "A list of 10 million users is divided into 10,000 groups of 1,000. Workers take groups and place the deliveries in the marketing queue, which holds at most 20,000. The email senders send 750 per second.",
    draw: () => (
      <>
        <Store at={[4, 36]} size={[82, 56]} label="Recipients" sub="10 million" />
        <Arrow path={[[88, 64], [111, 64]]} />
        <Box at={[114, 8]} size={[84, 24]} label="Group 1" />
        <Box at={[114, 38]} size={[84, 24]} label="Group 2" />
        <Label at={[156, 80]} size={13} soft>...</Label>
        <Box at={[114, 92]} size={[84, 24]} label="Group 10,000" />
        <Arrow path={[[200, 64], [223, 64]]} />
        <Box at={[226, 42]} size={[66, 44]} label="Workers" filled />
        <Arrow path={[[294, 64], [317, 64]]} />
        <Box at={[320, 42]} size={[116, 44]} label="Marketing queue" sub="at most 20,000" />
        <Label at={[378, 106]} size={11.5} soft>750 per second</Label>
      </>
    ),
  },
  "notify-design": {
    height: 236,
    alt: "Services send requests to the API, which stores them in a queue. The planner reads the queue and the preferences, and creates deliveries in queues for each channel and class. Campaign workers add marketing deliveries to the same queues. Senders take the deliveries, write records and call the providers. The providers send reports to an endpoint, which updates the records.",
    draw: () => (
      <>
        <Box at={[4, 14]} size={[66, 40]} label="Services" />
        <Arrow path={[[72, 34], [91, 34]]} />
        <Box at={[94, 14]} size={[50, 40]} label="API" filled />
        <Arrow path={[[146, 34], [165, 34]]} />
        <Box at={[168, 14]} size={[62, 40]} label="Queue" />
        <Arrow path={[[232, 34], [251, 34]]} />
        <Box at={[254, 14]} size={[70, 40]} label="Planner" filled />
        <Arrow path={[[352, 34], [327, 34]]} />
        <Store at={[354, 8]} size={[82, 50]} label="Settings" sub="and users" />
        <Arrow path={[[289, 56], [289, 91]]} />
        <Box at={[4, 94]} size={[126, 44]} label="Campaigns" sub="groups of 1,000" filled />
        <Arrow path={[[132, 116], [193, 116]]} />
        <Box at={[196, 94]} size={[186, 44]} label="Delivery queues" sub="for each channel and class" />
        <Arrow path={[[289, 140], [289, 175]]} />
        <Box at={[254, 178]} size={[70, 44]} label="Senders" filled />
        <Arrow path={[[326, 200], [351, 200]]} />
        <Box at={[354, 178]} size={[82, 44]} label="Providers" dashed />
        <Arrow path={[[252, 200], [213, 200]]} />
        <Store at={[134, 174]} size={[76, 52]} label="Records" />
        <Arrow path={[[92, 200], [131, 200]]} />
        <Box at={[4, 178]} size={[86, 44]} label="Reports" filled />
        <Arrow path={[[395, 224], [395, 232], [47, 232], [47, 225]]} dashed />
      </>
    ),
  },
  "shop-first": {
    height: 124,
    alt: "Customers and five warehouses use the order service. The service stores orders and stock in one database and calls the payment provider.",
    draw: () => (
      <>
        <Box at={[4, 8]} size={[100, 40]} label="Customers" />
        <Box at={[4, 74]} size={[100, 44]} label="Warehouses" sub="five locations" />
        <Arrow path={[[106, 28], [165, 54]]} />
        <Arrow path={[[106, 96], [165, 72]]} />
        <Box at={[168, 40]} size={[106, 46]} label="Order service" filled />
        <Arrow path={[[276, 54], [329, 30]]} />
        <Arrow path={[[276, 72], [329, 94]]} />
        <Store at={[332, 4]} size={[104, 50]} label="Database" sub="orders, stock" />
        <Box at={[332, 76]} size={[104, 40]} label="Payments" dashed />
      </>
    ),
  },
  "shop-quantities": {
    height: 78,
    alt: "20 units are on hand. 14 of them are reserved for orders, and 6 are available.",
    draw: () => (
      <>
        <Box at={[20, 6]} size={[280, 36]} label="reserved: 14" filled />
        <Box at={[300, 6]} size={[120, 36]} label="available: 6" />
        <path d="M20 50V56H420V50" />
        <Label at={[220, 73]} size={13}>on hand: 20</Label>
      </>
    ),
  },
  "shop-allocation": {
    height: 96,
    alt: "The order contains a pan and a knife. Warehouse A, the nearest, has only the pan. Warehouse B has the pan and the knife and is selected.",
    draw: () => (
      <>
        <Box at={[4, 24]} size={[110, 46]} label="Order" sub="pan, knife" />
        <Arrow path={[[116, 38], [225, 22]]} dashed />
        <Arrow path={[[116, 56], [225, 72]]} />
        <Box at={[228, 2]} size={[130, 40]} label="Warehouse A" sub="pan" dashed />
        <Box at={[228, 52]} size={[130, 40]} label="Warehouse B" sub="pan, knife" filled />
        <Label at={[366, 27]} anchor="start" size={12} soft>nearest</Label>
        <Label at={[366, 77]} anchor="start" size={12}>selected</Label>
      </>
    ),
  },
  "shop-sequence": sequence(
    "The service reserves the units and stores the pending order. It then authorises the payment, confirms the order in the database, and the event is sent to the warehouse from the outbox.",
    ["Service", "Database", "Payments", "Warehouse"],
    [
      [0, 1, "reserve, pending"],
      [0, 2, "authorise 97.00"],
      [2, 0, "authorised", true],
      [0, 1, "confirm, outbox"],
      [1, 3, "shipment released"],
    ],
  ),
  "shop-states": {
    height: 146,
    alt: "A shipment moves from reserved to released, packed, shipped and delivered. A reserved shipment can be cancelled directly. A released one first becomes cancel requested, and then cancelled or packed.",
    draw: () => (
      <>
        {["reserved", "released", "packed", "shipped", "delivered"].map((name, i) => (
          <g key={name}>
            <Box at={[4 + i * 89, 12]} size={[74, 36]} label={name} filled={i < 3} />
            {i < 4 && <Arrow path={[[80 + i * 89, 30], [91 + i * 89, 30]]} />}
          </g>
        ))}
        <Arrow path={[[41, 50], [41, 101]]} />
        <Arrow path={[[122, 50], [132, 101]]} />
        <Arrow path={[[184, 101], [212, 51]]} dashed />
        <Label at={[212, 82]} anchor="start" size={12} soft>already packed</Label>
        <Arrow path={[[112, 122], [89, 122]]} />
        <Box at={[4, 104]} size={[82, 36]} label="cancelled" dashed />
        <Box at={[115, 104]} size={[136, 36]} label="cancel requested" filled />
      </>
    ),
  },
  "shop-cancel": sequence(
    "The customer requests a cancellation. The central system records the request and asks the warehouse. The warehouse answers that the shipment is cancelled, and the customer is informed.",
    ["Customer", "Central system", "Warehouse"],
    [
      [0, 1, "cancel 5501"],
      [1, 0, "202 requested", true],
      [1, 2, "cancel, if not packed"],
      [2, 1, "cancelled", true],
      [1, 0, "cancelled", true],
    ],
  ),
  "shop-sale": {
    height: 92,
    alt: "200,000 customers send requests to the sale service, which asks Redis. 190,000 are rejected. 10,000 are placed in a queue, and a worker stores them in the database in groups of 50.",
    draw: () => (
      <>
        <Box at={[2, 6]} size={[80, 42]} label="Customers" sub="200,000" />
        <Arrow path={[[84, 27], [101, 27]]} />
        <Box at={[104, 6]} size={[82, 42]} label="Admission" sub="Redis" filled />
        <Arrow path={[[188, 27], [205, 27]]} />
        <Box at={[208, 6]} size={[66, 42]} label="Queue" sub="10,000" />
        <Arrow path={[[276, 27], [293, 27]]} />
        <Box at={[296, 6]} size={[62, 42]} label="Worker" sub="50 each" filled />
        <Arrow path={[[360, 27], [373, 27]]} />
        <Store at={[376, 2]} size={[62, 50]} label="Stock" />
        <Arrow path={[[145, 50], [145, 70]]} dashed />
        <Label at={[145, 86]} size={12} soft>190,000 rejected</Label>
      </>
    ),
  },
  "shop-design": {
    height: 226,
    alt: "Customers use the order service, which writes orders and stock to the database, reads availability from the cache and calls the payment provider. Customers of a sale use a separate admission with Redis, a queue and workers that write to the same database. The outbox in the database is sent through queues to the warehouses and to payment workers. The warehouses return messages.",
    draw: () => (
      <>
        <Box at={[4, 60]} size={[78, 40]} label="Customers" />
        <Arrow path={[[84, 74], [115, 34]]} />
        <Arrow path={[[84, 88], [115, 122]]} />
        <Box at={[118, 10]} size={[96, 44]} label="Order service" filled />
        <Arrow path={[[216, 22], [329, 22]]} />
        <Box at={[332, 4]} size={[104, 36]} label="Payments" dashed />
        <Arrow path={[[166, 56], [166, 65]]} />
        <Box at={[128, 68]} size={[76, 26]} label="Cache" />
        <Arrow path={[[216, 42], [257, 72]]} />
        <Store at={[258, 62]} size={[90, 56]} label="Database" sub="with outbox" />
        <Box at={[118, 104]} size={[96, 44]} label="Sale" sub="Redis, queue" filled />
        <Arrow path={[[216, 122], [255, 102]]} />
        <Arrow path={[[303, 120], [303, 165]]} />
        <Box at={[256, 168]} size={[94, 44]} label="Queues" />
        <Arrow path={[[254, 180], [217, 180]]} />
        <Arrow path={[[216, 200], [253, 200]]} />
        <Box at={[104, 168]} size={[110, 44]} label="Warehouses" sub="local systems" filled />
        <Arrow path={[[352, 190], [396, 190], [396, 149]]} />
        <Box at={[356, 104]} size={[80, 42]} label="Workers" sub="capture, refund" filled />
        <Arrow path={[[396, 102], [396, 43]]} />
      </>
    ),
  },
  "booking-states": {
    height: 96,
    alt: "A free seat becomes held, then in payment, then sold. A held seat becomes free again after 8 minutes. A seat in payment returns to held if the card is declined.",
    draw: () => (
      <>
        {["free", "held", "in payment", "sold"].map((name, i) => (
          <g key={name}>
            <Box at={[4 + i * 114, 30]} size={[90, 38]} label={name} filled={i === 3} />
            {i < 3 && <Arrow path={[[96 + i * 114, 49], [115 + i * 114, 49]]} />}
          </g>
        ))}
        <Arrow path={[[152, 70], [152, 84], [49, 84], [49, 71]]} dashed />
        <Label at={[100, 80]} size={12} soft>time ends</Label>
        <Arrow path={[[277, 28], [277, 14], [174, 14], [174, 27]]} dashed />
        <Label at={[225, 10]} size={12} soft>declined</Label>
      </>
    ),
  },
  "booking-first": {
    height: 92,
    alt: "Visitors send requests to the booking service, which uses the database with the seats and calls the payment provider.",
    draw: () => (
      <>
        <Box at={[4, 24]} size={[100, 44]} label="Visitors" />
        <Arrow path={[[106, 46], [155, 46]]} />
        <Box at={[158, 24]} size={[110, 44]} label="Booking service" filled />
        <Arrow path={[[270, 38], [327, 24]]} />
        <Arrow path={[[270, 54], [327, 72]]} />
        <Store at={[330, 2]} size={[106, 44]} label="Seats" />
        <Box at={[330, 54]} size={[106, 34]} label="Payments" dashed />
      </>
    ),
  },
  "booking-race": sequence(
    "Asha starts the payment before her hold expires. The hold then expires and Ben holds the same seat. The provider confirms Asha's charge afterwards.",
    ["Asha", "Service", "Payments", "Ben"],
    [
      [0, 1, "10:09:50 pay"],
      [1, 2, "charge"],
      [3, 1, "10:10:05 hold same seat"],
      [1, 3, "held, since time ended", true],
      [2, 1, "10:10:10 charged", true],
    ],
  ),
  "booking-payment": sequence(
    "The service assigns the seats to booking 4417 in the database, then charges the provider, and then confirms the booking and creates the tickets.",
    ["Browser", "Service", "Database", "Payments"],
    [
      [0, 1, "pay"],
      [1, 2, "assign seats"],
      [1, 3, "charge 178.00"],
      [3, 1, "successful", true],
      [1, 2, "confirm, tickets"],
      [1, 0, "confirmed", true],
    ],
  ),
  "booking-waiting": {
    height: 84,
    alt: "One million visitors are in the waiting room. 16.7 per second receive a pass and enter the booking, in which at most 5,000 customers are active. They select from 50,000 seats.",
    draw: () => (
      <>
        <Box at={[4, 14]} size={[128, 52]} label="Waiting room" sub="1,000,000 visitors" />
        <Arrow path={[[134, 40], [197, 40]]} />
        <Label at={[165, 32]} size={12}>pass</Label>
        <Label at={[165, 58]} size={11.5} soft>16.7 per s</Label>
        <Box at={[200, 14]} size={[116, 52]} label="Booking" sub="5,000 customers" filled />
        <Arrow path={[[318, 40], [345, 40]]} />
        <Store at={[348, 10]} size={[88, 60]} label="Seats" sub="50,000" />
      </>
    ),
  },
  "booking-places": {
    height: 92,
    alt: "A line with the places from 1 to 10 million, which are drawn before the start, followed by places in the order of arrival. The visitors below the limit are admitted.",
    draw: () => (
      <>
        <Box at={[4, 26]} size={[90, 30]} label="admitted" filled />
        <Box at={[94, 26]} size={[216, 30]} label="waiting, drawn at random" />
        <Box at={[310, 26]} size={[126, 30]} label="order of arrival" dashed />
        <Arrow path={[[94, 18], [130, 18]]} />
        <Label at={[88, 20]} anchor="end" size={12}>limit</Label>
        <Label at={[4, 76]} anchor="start" size={12} soft>1</Label>
        <Label at={[310, 76]} size={12} soft>10 million</Label>
        <Label at={[310, 90]} size={12} soft>start of the sale</Label>
      </>
    ),
  },
  "booking-design": {
    height: 224,
    alt: "Visitors read the status file and the map from the CDN and register in the waiting room, which uses Redis and publishes the limit to the CDN. Visitors with a pass use the booking service, which uses the database and the payment provider. Workers read the outbox from the database, send emails, request refunds and resolve payments.",
    draw: () => (
      <>
        <Box at={[4, 78]} size={[84, 44]} label="Visitors" />
        <Arrow path={[[90, 88], [131, 30]]} />
        <Box at={[134, 6]} size={[92, 40]} label="CDN" sub="status, map" />
        <Arrow path={[[268, 26], [229, 26]]} />
        <Label at={[248, 18]} size={11.5} soft>limit</Label>
        <Box at={[270, 6]} size={[84, 40]} label="Waiting room" filled />
        <Arrow path={[[90, 100], [312, 100], [312, 49]]} />
        <Label at={[200, 92]} size={12}>register</Label>
        <Arrow path={[[356, 26], [373, 26]]} />
        <Store at={[376, 2]} size={[60, 48]} label="Redis" />
        <Arrow path={[[46, 124], [46, 168], [131, 168]]} />
        <Label at={[90, 160]} size={12}>with pass</Label>
        <Box at={[134, 146]} size={[92, 44]} label="Booking" filled />
        <Arrow path={[[228, 168], [267, 168]]} />
        <Store at={[270, 140]} size={[74, 56]} label="Database" sub="with outbox" />
        <Arrow path={[[346, 168], [363, 168]]} />
        <Box at={[366, 146]} size={[70, 44]} label="Workers" filled />
        <Arrow path={[[401, 144], [401, 119]]} />
        <Box at={[350, 82]} size={[86, 34]} label="Payments" dashed />
        <Arrow path={[[214, 144], [240, 118], [347, 110]]} />
      </>
    ),
  },
  "msg-buckets": {
    height: 66,
    alt: "Conversation 731 has three partitions: bucket 0 with the numbers up to 9,999, bucket 1 up to 19,999, and bucket 2, in which the newest messages are read.",
    draw: () => (
      <>
        <Box at={[4, 6]} size={[138, 40]} label="bucket 0" sub="1 to 9,999" />
        <Box at={[151, 6]} size={[138, 40]} label="bucket 1" sub="10,000 to 19,999" />
        <Box at={[298, 6]} size={[138, 40]} label="bucket 2" sub="from 20,000" filled />
        <Label at={[367, 62]} size={12} soft>newest messages</Label>
      </>
    ),
  },
  "msg-first": {
    height: 124,
    alt: "Devices are connected to chat instances. The instances store messages in the database and publish them through Redis with one channel for each conversation.",
    draw: () => (
      <>
        <Box at={[4, 8]} size={[90, 40]} label="Devices" />
        <Box at={[4, 76]} size={[90, 40]} label="Devices" />
        <TwoWay path={[[96, 28], [147, 28]]} />
        <TwoWay path={[[96, 96], [147, 96]]} />
        <Box at={[150, 8]} size={[110, 40]} label="Instance 1" filled />
        <Box at={[150, 76]} size={[110, 40]} label="Instance 2" filled />
        <Arrow path={[[262, 22], [323, 22]]} />
        <Arrow path={[[262, 84], [323, 38]]} />
        <TwoWay path={[[262, 40], [323, 88]]} />
        <TwoWay path={[[262, 100], [323, 100]]} />
        <Store at={[326, 2]} size={[110, 48]} label="Messages" />
        <Box at={[326, 76]} size={[110, 40]} label="Redis" sub="channels" />
      </>
    ),
  },
  "msg-owners": sequence(
    "The new owner inserts number 58 successfully. The old owner then also tries to insert number 58 and is rejected. It reloads the conversation and inserts its message with number 59.",
    ["Old owner", "Database", "New owner"],
    [
      [2, 1, "insert 58, if absent"],
      [1, 2, "stored", true],
      [0, 1, "insert 58, if absent"],
      [1, 0, "exists already", true],
      [0, 1, "reload, insert 59"],
    ],
  ),
  "msg-routing": {
    height: 112,
    alt: "The owner of the conversation reads the sessions of the recipients from Redis. It then sends the message to gateway 17 and gateway 204, which forward it to the devices.",
    draw: () => (
      <>
        <Box at={[4, 6]} size={[104, 44]} label="Owner" sub="conversation 731" filled />
        <TwoWay path={[[56, 52], [56, 67]]} />
        <Store at={[10, 68]} size={[92, 42]} label="Sessions" />
        <Arrow path={[[110, 22], [187, 22]]} />
        <Arrow path={[[110, 36], [187, 78]]} />
        <Box at={[190, 4]} size={[110, 38]} label="Gateway 17" />
        <Box at={[190, 64]} size={[110, 38]} label="Gateway 204" />
        <Arrow path={[[302, 23], [343, 23]]} />
        <Arrow path={[[302, 83], [343, 83]]} />
        <Box at={[346, 4]} size={[90, 38]} label="Phone" />
        <Box at={[346, 64]} size={[90, 38]} label="Laptop" />
      </>
    ),
  },
  "msg-sync": sequence(
    "The device asks for conversations changed since 18:39. The service reads the inbox and answers with 731 and 905. The device then requests the messages after 58 of conversation 731.",
    ["Device", "Service", "Inbox", "Messages"],
    [
      [0, 1, "since 18:39"],
      [1, 2, "changed?"],
      [1, 0, "731, 905", true],
      [0, 1, "731 after 58"],
      [1, 3, "read messages"],
      [1, 0, "59, 60", true],
    ],
  ),
  "msg-design": {
    height: 208,
    alt: "Devices hold connections to the gateways and use the HTTP service for synchronisation. The gateways exchange messages with the conversation service, which stores them in the database, uses Redis for sessions and inboxes, and sends jobs to the notification system. The HTTP service reads Redis and the database. A coordination service assigns the conversations.",
    draw: () => (
      <>
        <Box at={[4, 70]} size={[76, 44]} label="Devices" />
        <TwoWay path={[[82, 82], [115, 42]]} />
        <TwoWay path={[[82, 102], [115, 142]]} />
        <Box at={[118, 14]} size={[88, 44]} label="Gateways" sub="WebSocket" filled />
        <Box at={[118, 122]} size={[88, 44]} label="HTTP service" sub="synchronise" filled />
        <TwoWay path={[[208, 36], [239, 36]]} />
        <Box at={[242, 14]} size={[94, 44]} label="Conversations" sub="owners" filled />
        <Arrow path={[[338, 28], [361, 28]]} />
        <Box at={[364, 6]} size={[72, 44]} label="Push" sub="Section 14.3" />
        <TwoWay path={[[274, 60], [274, 119]]} />
        <Store at={[242, 122]} size={[72, 52]} label="Redis" sub="inboxes" />
        <Arrow path={[[322, 60], [366, 119]]} />
        <Store at={[340, 122]} size={[96, 52]} label="Messages" sub="wide-column" />
        <Arrow path={[[208, 146], [239, 146]]} />
        <Arrow path={[[162, 168], [162, 192], [388, 192], [388, 177]]} />
        <Box at={[364, 64]} size={[72, 34]} label="etcd" dashed />
        <Arrow path={[[362, 74], [339, 52]]} dashed />
      </>
    ),
  },
  "feed-first": {
    height: 60,
    alt: "The application requests the feed from the service, which runs a query over the posts and follows in the database.",
    draw: () => (
      <>
        <Box at={[14, 8]} size={[104, 42]} label="Application" />
        <Arrow path={[[120, 29], [165, 29]]} />
        <Box at={[168, 8]} size={[104, 42]} label="Service" filled />
        <Arrow path={[[274, 29], [319, 29]]} />
        <Store at={[322, 2]} size={[104, 54]} label="Database" sub="posts, follows" />
      </>
    ),
  },
  "feed-push-pull": {
    height: 150,
    alt: "Push: a new post is copied to the feeds of three followers. Pull: the feed of a reader is assembled from the posts of three accounts.",
    draw: () => (
      <>
        <Label at={[104, 12]}>Push</Label>
        <Box at={[4, 62]} size={[70, 38]} label="Post" filled />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Arrow path={[[76, 81], [117, 39 + i * 42]]} />
            <Box at={[120, 24 + i * 42]} size={[84, 30]} label={`Feed ${i + 1}`} />
          </g>
        ))}
        <path d="M220 6V146" strokeDasharray="3 5" />
        <Label at={[336, 12]}>Pull</Label>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Box at={[236, 24 + i * 42]} size={[84, 30]} label={`Posts ${i + 1}`} />
            <Arrow path={[[322, 39 + i * 42], [363, 81]]} />
          </g>
        ))}
        <Box at={[366, 62]} size={[70, 38]} label="Feed" filled />
      </>
    ),
  },
  "feed-hybrid": {
    height: 118,
    alt: "Posts of normal accounts are inserted into the stored feed by workers. Posts of popular accounts are kept in memory. Both are combined when the feed is opened.",
    draw: () => (
      <>
        <Box at={[4, 6]} size={[108, 40]} label="Normal" sub="up to 100,000" />
        <Arrow path={[[114, 26], [171, 26]]} />
        <Label at={[142, 18]} size={12}>push</Label>
        <Store at={[174, 2]} size={[110, 48]} label="Stored feed" />
        <Box at={[4, 70]} size={[108, 40]} label="Popular" sub="over 100,000" />
        <Arrow path={[[114, 90], [171, 90]]} />
        <Box at={[174, 70]} size={[110, 40]} label="Latest posts" sub="in memory" />
        <Arrow path={[[286, 28], [343, 50]]} />
        <Arrow path={[[286, 88], [343, 66]]} />
        <Label at={[322, 92]} size={12}>pull</Label>
        <Box at={[346, 38]} size={[90, 40]} label="Combined" sub="when opened" filled />
      </>
    ),
  },
  "feed-ranking": {
    height: 76,
    alt: "About 500 candidates are collected. After filtering, 400 remain. They are scored and arranged, and the first 20 are displayed.",
    draw: () => (
      <>
        {[["Collect", "500 posts"], ["Filter", "400 posts"], ["Score", "400 posts"], ["Arrange", "first 20"]].map(([name, count], i) => (
          <g key={name}>
            <Box at={[4 + i * 113, 12]} size={[92, 48]} label={name} sub={count} filled={i === 2} />
            {i < 3 && <Arrow path={[[98 + i * 113, 36], [114 + i * 113, 36]]} />}
          </g>
        ))}
      </>
    ),
  },
  "feed-paging": sequence(
    "The first request calculates the order and stores it as list f81c. The response contains the posts 1 to 20 and the cursor f81c:20. The second request reads the positions 21 to 40 from the list.",
    ["Application", "Feed service", "Redis"],
    [
      [0, 1, "first page"],
      [1, 2, "store order f81c"],
      [1, 0, "posts, cursor f81c:20", true],
      [0, 1, "cursor f81c:20"],
      [1, 2, "positions 21 to 40"],
      [1, 0, "posts, cursor f81c:40", true],
    ],
  ),
  "feed-design": {
    height: 204,
    alt: "The application publishes posts through the post service, which stores them in the databases with an outbox. Events pass through a queue to the fan-out workers, which insert IDs into the feeds in Redis. The feed service reads the feeds and loads posts from the cache, which is filled from the databases.",
    draw: () => (
      <>
        <Box at={[4, 80]} size={[78, 44]} label="Application" />
        <Arrow path={[[84, 90], [115, 40]]} />
        <Label at={[80, 56]} size={12}>publish</Label>
        <Box at={[118, 10]} size={[84, 44]} label="Post service" filled />
        <Arrow path={[[204, 32], [225, 32]]} />
        <Store at={[228, 4]} size={[88, 56]} label="Databases" sub="with outbox" />
        <Arrow path={[[318, 32], [339, 32]]} />
        <Box at={[342, 10]} size={[94, 44]} label="Queue" />
        <Arrow path={[[389, 56], [389, 77]]} />
        <Box at={[342, 80]} size={[94, 44]} label="Workers" sub="fan-out" filled />
        <Arrow path={[[389, 126], [389, 145]]} />
        <Store at={[342, 146]} size={[94, 54]} label="Feeds" sub="Redis" />
        <Arrow path={[[84, 112], [115, 164]]} />
        <Label at={[80, 152]} size={12}>open</Label>
        <Box at={[118, 150]} size={[84, 44]} label="Feed service" sub="ranking" filled />
        <Arrow path={[[204, 182], [339, 182]]} />
        <Arrow path={[[190, 148], [229, 115]]} />
        <Box at={[232, 84]} size={[80, 36]} label="Post cache" />
        <Arrow path={[[272, 62], [272, 81]]} />
      </>
    ),
  },
  "money-parties": {
    height: 74,
    alt: "The money moves from the bank of the customer to the payment provider, then to the company, and then to the seller.",
    draw: () => (
      <>
        {[["Customer", "bank"], ["Provider", "collects"], ["Company", "commission"], ["Seller", "bank"]].map(([name, sub], i) => (
          <g key={name}>
            <Box at={[4 + i * 114, 8]} size={[90, 44]} label={name} sub={sub} filled={i === 2} dashed={i !== 2} />
            {i < 3 && <Arrow path={[[96 + i * 114, 30], [115 + i * 114, 30]]} />}
          </g>
        ))}
        <Label at={[106, 70]} size={11.5} soft>capture</Label>
        <Label at={[220, 70]} size={11.5} soft>settlement</Label>
        <Label at={[334, 70]} size={11.5} soft>payout</Label>
      </>
    ),
  },
  "money-first": {
    height: 100,
    alt: "Marketplaces call the payment service, which stores operations in the database and calls the external provider.",
    draw: () => (
      <>
        <Box at={[4, 28]} size={[104, 44]} label="Marketplaces" />
        <Arrow path={[[110, 50], [161, 50]]} />
        <Box at={[164, 28]} size={[106, 44]} label="Payments" sub="service" filled />
        <Arrow path={[[272, 42], [327, 26]]} />
        <Arrow path={[[272, 58], [327, 78]]} />
        <Store at={[330, 2]} size={[106, 48]} label="Database" sub="operations" />
        <Box at={[330, 60]} size={[106, 36]} label="Provider" dashed />
      </>
    ),
  },
  "money-states": {
    height: 128,
    alt: "A created payment becomes authorised or declined. An authorised payment becomes captured or cancelled. A captured payment can be refunded.",
    draw: () => (
      <>
        {["created", "authorised", "captured", "refunded"].map((name, i) => (
          <g key={name}>
            <Box at={[4 + i * 114, 14]} size={[90, 38]} label={name} filled={i === 2} />
            {i < 3 && <Arrow path={[[96 + i * 114, 33], [115 + i * 114, 33]]} />}
          </g>
        ))}
        <Arrow path={[[49, 54], [49, 83]]} />
        <Box at={[4, 86]} size={[90, 36]} label="declined" dashed />
        <Arrow path={[[163, 54], [163, 83]]} />
        <Box at={[118, 86]} size={[90, 36]} label="cancelled" dashed />
        <Label at={[232, 76]} anchor="start" size={12} soft>captures and refunds can</Label>
        <Label at={[232, 92]} anchor="start" size={12} soft>consist of several parts</Label>
      </>
    ),
  },
  "money-race": sequence(
    "The service sends a capture to the provider, and the response is lost. The provider then sends a webhook. The job queries the provider and receives the same result.",
    ["Job", "Service", "Provider"],
    [
      [1, 2, "capture, op-9001"],
      [2, 1, "response is lost", true],
      [2, 1, "webhook: succeeded"],
      [0, 2, "state of op-9001?"],
      [2, 0, "succeeded", true],
    ],
  ),
  "money-ledger": {
    height: 112,
    alt: "A capture is recorded with three entries: provider-a plus 100, seller 12 minus 90 and commission minus 10. The sum is zero.",
    draw: () => (
      <>
        <Box at={[4, 32]} size={[126, 46]} label="provider-a" sub="+100.00" filled />
        <Arrow path={[[132, 46], [207, 26]]} />
        <Arrow path={[[132, 64], [207, 84]]} />
        <Box at={[210, 4]} size={[126, 44]} label="seller:12" sub="-90.00" />
        <Box at={[210, 62]} size={[126, 44]} label="commission" sub="-10.00" />
        <Label at={[392, 60]} size={13}>sum: 0.00</Label>
      </>
    ),
  },
  "money-match": {
    height: 84,
    alt: "Our operations are compared with the report of the provider, row by row. The sum of the report is compared with the bank statement.",
    draw: () => (
      <>
        <Store at={[4, 10]} size={[108, 54]} label="Operations" sub="our records" />
        <TwoWay path={[[114, 38], [161, 38]]} />
        <Label at={[138, 28]} size={12}>rows</Label>
        <Box at={[164, 14]} size={[112, 48]} label="Report" sub="of the provider" dashed />
        <TwoWay path={[[278, 38], [325, 38]]} />
        <Label at={[302, 28]} size={12}>sum</Label>
        <Box at={[328, 14]} size={[108, 48]} label="Statement" sub="of the bank" dashed />
      </>
    ),
  },
  "money-design": {
    height: 206,
    alt: "Marketplaces call the payment service, which calls two providers and receives webhooks. It writes operations and the ledger to the database. A job resolves pending operations through the service. The outbox informs the marketplaces. The reconciliation compares the database with reports of the providers and the bank. The payout service reads the ledger and sends payouts to the bank.",
    draw: () => (
      <>
        <Box at={[4, 14]} size={[96, 44]} label="Marketplaces" />
        <Arrow path={[[102, 36], [157, 36]]} />
        <Box at={[160, 14]} size={[110, 44]} label="Payments" sub="service" filled />
        <TwoWay path={[[272, 36], [331, 36]]} />
        <Box at={[334, 14]} size={[102, 44]} label="Providers" sub="A and B" dashed />
        <TwoWay path={[[215, 60], [215, 83]]} />
        <Store at={[160, 84]} size={[110, 60]} label="Database" sub="operations, ledger" />
        <Box at={[4, 92]} size={[96, 44]} label="Outbox relay" sub="events" filled />
        <Arrow path={[[158, 114], [103, 114]]} />
        <Arrow path={[[52, 90], [52, 61]]} />
        <Box at={[334, 92]} size={[102, 44]} label="Reconciliation" sub="every day" filled />
        <Arrow path={[[332, 114], [273, 114]]} />
        <Arrow path={[[385, 60], [385, 89]]} />
        <Label at={[378, 78]} anchor="end" size={12}>report</Label>
        <Box at={[160, 162]} size={[110, 40]} label="Payouts" sub="own permissions" filled />
        <TwoWay path={[[215, 146], [215, 160]]} />
        <Arrow path={[[272, 182], [331, 182]]} />
        <Box at={[334, 162]} size={[102, 40]} label="Bank" dashed />
        <Arrow path={[[385, 160], [385, 139]]} />
      </>
    ),
  },
  "file-first": {
    height: 84,
    alt: "Clients send files to the file service, which stores them in object storage and records them in the database. Downloads take the same path back.",
    draw: () => (
      <>
        <Box at={[4, 20]} size={[100, 44]} label="Clients" />
        <TwoWay path={[[106, 42], [161, 42]]} />
        <Label at={[134, 32]} size={12}>files</Label>
        <Box at={[164, 20]} size={[106, 44]} label="File service" filled />
        <TwoWay path={[[272, 34], [327, 22]]} />
        <Arrow path={[[272, 52], [327, 64]]} />
        <Store at={[330, 0]} size={[106, 40]} label="Storage" />
        <Store at={[330, 44]} size={[106, 38]} label="Database" />
      </>
    ),
  },
  "file-upload": sequence(
    "The client requests an upload. The service stores a row in the database and returns a signed address. The client sends the content to the storage and then reports completion to the service, which verifies the object.",
    ["Client", "Service", "Storage"],
    [
      [0, 1, "name, size, type"],
      [1, 0, "signed address", true],
      [0, 2, "content of the file"],
      [0, 1, "complete"],
      [1, 2, "size, checksum?"],
      [1, 0, "processing", true],
    ],
  ),
  "file-parts": {
    height: 60,
    alt: "A file with eight parts. Parts 1 to 5 have been confirmed. The connection was interrupted, and only parts 6 to 8 must be sent.",
    draw: () => (
      <>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <Box key={n} at={[4 + (n - 1) * 54, 4]} size={[52, 32]} label={String(n)} filled={n < 6} dashed={n > 5} />
        ))}
        <Label at={[138, 54]} size={12} soft>confirmed by the storage</Label>
        <Label at={[355, 54]} size={12} soft>still to be sent</Label>
      </>
    ),
  },
  "file-processing": {
    height: 92,
    alt: "Uploads are stored in the bucket incoming. A worker examines them and creates versions. Accepted files are written to the bucket files, from which the CDN delivers them. Others are rejected.",
    draw: () => (
      <>
        <Store at={[4, 4]} size={[92, 48]} label="incoming" sub="unverified" />
        <Arrow path={[[98, 28], [125, 28]]} />
        <Box at={[128, 6]} size={[84, 44]} label="Worker" sub="isolated" filled />
        <Arrow path={[[214, 28], [241, 28]]} />
        <Store at={[244, 4]} size={[84, 48]} label="files" sub="verified" />
        <Arrow path={[[330, 28], [357, 28]]} />
        <Box at={[360, 6]} size={[76, 44]} label="CDN" />
        <Arrow path={[[170, 52], [170, 71]]} dashed />
        <Label at={[170, 86]} size={12} soft>rejected</Label>
      </>
    ),
  },
  "file-states": {
    height: 112,
    alt: "A file moves from uploading to processing to ready to deleted. An upload can be abandoned, and a file can be rejected during processing.",
    draw: () => (
      <>
        {["uploading", "processing", "ready", "deleted"].map((name, i) => (
          <g key={name}>
            <Box at={[4 + i * 114, 6]} size={[90, 38]} label={name} filled={i === 2} dashed={i === 3} />
            {i < 3 && <Arrow path={[[96 + i * 114, 25], [115 + i * 114, 25]]} />}
          </g>
        ))}
        <Arrow path={[[49, 46], [49, 69]]} />
        <Box at={[4, 72]} size={[90, 34]} label="abandoned" dashed />
        <Arrow path={[[163, 46], [163, 69]]} />
        <Box at={[118, 72]} size={[90, 34]} label="rejected" dashed />
      </>
    ),
  },
  "file-design": {
    height: 206,
    alt: "The client asks the file service for addresses. It uploads contents directly to the bucket incoming. Workers read jobs from a queue, examine the contents and write them to the bucket files. The CDN reads this bucket and delivers files to the client after verifying the signature. The service stores its data in the database.",
    draw: () => (
      <>
        <Box at={[4, 78]} size={[80, 46]} label="Client" />
        <Arrow path={[[44, 76], [44, 28], [135, 28]]} />
        <Label at={[92, 20]} size={12}>upload</Label>
        <Store at={[138, 2]} size={[92, 52]} label="incoming" />
        <Arrow path={[[232, 28], [259, 28]]} />
        <Box at={[262, 6]} size={[84, 44]} label="Workers" filled />
        <TwoWay path={[[86, 101], [135, 101]]} />
        <Label at={[111, 91]} size={12}>address</Label>
        <Box at={[138, 78]} size={[92, 46]} label="File service" filled />
        <Arrow path={[[232, 92], [280, 53]]} />
        <Label at={[232, 70]} size={12} anchor="end">jobs</Label>
        <Arrow path={[[232, 104], [259, 104]]} />
        <Store at={[262, 80]} size={[84, 48]} label="Database" />
        <Arrow path={[[348, 28], [394, 28], [394, 145]]} />
        <Store at={[352, 146]} size={[84, 54]} label="files" />
        <Arrow path={[[350, 174], [233, 174]]} />
        <Box at={[138, 152]} size={[92, 44]} label="CDN" sub="signature" />
        <Arrow path={[[136, 174], [44, 174], [44, 127]]} />
        <Label at={[90, 190]} size={12}>download</Label>
      </>
    ),
  },
  "jobs-first": {
    height: 124,
    alt: "Teams register jobs with the run service, which stores them in the database. The planner reads schedules from the database and creates runs. Workers request runs from the run service.",
    draw: () => (
      <>
        <Box at={[4, 6]} size={[96, 42]} label="Teams" sub="register jobs" />
        <Arrow path={[[102, 27], [159, 46]]} />
        <Box at={[4, 76]} size={[96, 42]} label="Workers" sub="of the teams" />
        <TwoWay path={[[102, 97], [159, 76]]} />
        <Box at={[162, 38]} size={[108, 46]} label="Run service" filled />
        <TwoWay path={[[272, 61], [325, 61]]} />
        <Store at={[328, 36]} size={[108, 52]} label="Database" sub="schedules, runs" />
        <Box at={[162, 92]} size={[108, 30]} label="Planner" filled />
        <TwoWay path={[[272, 107], [382, 107], [382, 90]]} />
      </>
    ),
  },
  "jobs-claim": sequence(
    "Worker 1 claims a run and extends its lease after 20 seconds. Then it fails. The lease expires, and worker 2 receives the run as attempt 2.",
    ["Worker 1", "Service", "Worker 2"],
    [
      [0, 1, "claim"],
      [1, 0, "run, attempt 1", true],
      [0, 1, "extend"],
      [2, 1, "claim, after the expiry"],
      [1, 2, "run, attempt 2", true],
    ],
  ),
  "jobs-states": {
    height: 116,
    alt: "A waiting run becomes running and then succeeded. After a failed attempt it returns to waiting. After the last permitted attempt it becomes dead.",
    draw: () => (
      <>
        <Box at={[4, 14]} size={[104, 40]} label="waiting" />
        <Arrow path={[[110, 26], [165, 26]]} />
        <Label at={[138, 17]} size={12}>claim</Label>
        <Arrow path={[[166, 44], [111, 44]]} dashed />
        <Label at={[138, 60]} size={12} soft>retry</Label>
        <Box at={[168, 14]} size={[104, 40]} label="running" filled />
        <Arrow path={[[274, 34], [329, 34]]} />
        <Box at={[332, 14]} size={[104, 40]} label="succeeded" />
        <Arrow path={[[220, 56], [220, 75]]} />
        <Box at={[168, 78]} size={[104, 34]} label="dead" dashed />
        <Label at={[284, 100]} anchor="start" size={12} soft>last attempt failed</Label>
      </>
    ),
  },
  "jobs-lease": sequence(
    "Worker 1 receives attempt 1 and is paused. The lease expires, and worker 2 receives attempt 2. Worker 1 continues and reports success for attempt 1, which is rejected. Worker 2 reports success for attempt 2.",
    ["Worker 1", "Service", "Worker 2"],
    [
      [1, 0, "attempt 1"],
      [1, 2, "attempt 2"],
      [0, 1, "finish, attempt 1"],
      [1, 0, "rejected", true],
      [2, 1, "finish, attempt 2"],
    ],
  ),
  "jobs-design": {
    height: 180,
    alt: "Teams register jobs with the run service, and workers claim and finish runs through it. The service, the planners and the recovery process use four databases that are divided by queue. Completed runs are moved to the history.",
    draw: () => (
      <>
        <Box at={[4, 8]} size={[96, 44]} label="Teams" sub="jobs, schedules" />
        <Arrow path={[[102, 30], [157, 30]]} />
        <Box at={[4, 72]} size={[96, 44]} label="Workers" sub="of each team" />
        <TwoWay path={[[102, 88], [157, 48]]} />
        <Box at={[160, 8]} size={[108, 44]} label="Run service" sub="claim, finish" filled />
        <TwoWay path={[[270, 30], [325, 60]]} />
        <Box at={[160, 68]} size={[108, 44]} label="Planners" sub="all active" filled />
        <TwoWay path={[[270, 90], [325, 82]]} />
        <Box at={[160, 128]} size={[108, 44]} label="Recovery" sub="expired leases" filled />
        <TwoWay path={[[270, 150], [325, 102]]} />
        <Store at={[328, 44]} size={[108, 68]} label="4 databases" sub="by queue" />
        <Arrow path={[[382, 114], [382, 131]]} />
        <Store at={[328, 132]} size={[108, 46]} label="History" />
      </>
    ),
  },
  "suggest-first": {
    height: 60,
    alt: "The browser sends each input to the service, which searches the table of phrases in the database.",
    draw: () => (
      <>
        <Box at={[4, 8]} size={[104, 44]} label="Browser" />
        <TwoWay path={[[110, 30], [165, 30]]} />
        <Box at={[168, 8]} size={[104, 44]} label="Service" filled />
        <TwoWay path={[[274, 30], [329, 30]]} />
        <Store at={[332, 4]} size={[104, 52]} label="Database" sub="phrases" />
      </>
    ),
  },
  "suggest-trie": {
    height: 130,
    alt: "A trie. The edges p, a and n lead to the node pan. From there, paths lead to pancake, panini and pan lid. A separate path leads from pa to pasta.",
    draw: () => (
      <>
        <Box at={[4, 46]} size={[40, 34]} label="p" />
        <Arrow path={[[46, 63], [73, 63]]} />
        <Box at={[76, 46]} size={[40, 34]} label="pa" />
        <Arrow path={[[118, 56], [161, 36]]} />
        <Box at={[164, 14]} size={[56, 34]} label="pan" filled />
        <Arrow path={[[118, 72], [161, 98]]} />
        <Box at={[164, 86]} size={[56, 34]} label="pas" />
        <Arrow path={[[222, 26], [297, 16]]} dashed />
        <Arrow path={[[222, 31], [297, 50]]} dashed />
        <Arrow path={[[222, 38], [297, 82]]} dashed />
        <Arrow path={[[222, 104], [297, 114]]} dashed />
        <Box at={[300, 2]} size={[136, 28]} label="pancake" />
        <Box at={[300, 35]} size={[136, 28]} label="panini" />
        <Box at={[300, 68]} size={[136, 28]} label="pan lid" />
        <Box at={[300, 101]} size={[136, 28]} label="pasta" />
      </>
    ),
  },
  "suggest-range": {
    height: 78,
    alt: "A sorted list with the entries oven, paella, pan lid, pancake, panini and pasta. The three entries that begin with pan are adjacent.",
    draw: () => (
      <>
        {["oven", "paella", "pan lid", "pancake", "panini", "pasta"].map((name, i) => (
          <Box key={name} at={[4 + i * 73, 4]} size={[69, 34]} label={name} filled={i > 1 && i < 5} />
        ))}
        <Arrow path={[[150, 62], [150, 41]]} />
        <Label at={[150, 75]} size={12}>from</Label>
        <Arrow path={[[369, 62], [369, 41]]} />
        <Label at={[369, 75]} size={12}>to</Label>
      </>
    ),
  },
  "suggest-race": sequence(
    "The browser requests pa and then pan. The answer for pan arrives first and is displayed. The answer for pa arrives later and is not displayed.",
    ["Browser", "Service"],
    [
      [0, 1, "1: pa"],
      [0, 1, "2: pan"],
      [1, 0, "answer to 2, displayed", true],
      [1, 0, "answer to 1, not displayed", true],
    ],
  ),
  "suggest-pipeline": {
    height: 62,
    alt: "Search events are stored in files. A nightly job calculates the scores. The new index is checked and then loaded by the instances of the service.",
    draw: () => (
      <>
        <Store at={[4, 4]} size={[84, 52]} label="Events" sub="60 days" />
        <Arrow path={[[90, 30], [117, 30]]} />
        <Box at={[120, 8]} size={[84, 44]} label="Job" sub="every night" filled />
        <Arrow path={[[206, 30], [233, 30]]} />
        <Store at={[236, 4]} size={[84, 52]} label="Index" sub="checked" />
        <Arrow path={[[322, 30], [349, 30]]} />
        <Box at={[352, 8]} size={[84, 44]} label="Service" sub="9 instances" filled />
      </>
    ),
  },
  "suggest-design": {
    height: 184,
    alt: "The browser asks the CDN, which forwards missing answers to the service. The service answers from the index in memory. Search events go into a stream. The nightly job and the stream processor create indexes in object storage, which the service loads. The service also reads the blocked phrases.",
    draw: () => (
      <>
        <Box at={[4, 6]} size={[96, 44]} label="Browser" sub="own history" />
        <TwoWay path={[[102, 28], [169, 28]]} />
        <Box at={[172, 6]} size={[96, 44]} label="CDN" sub="5 minutes" />
        <TwoWay path={[[270, 28], [337, 28]]} />
        <Box at={[340, 6]} size={[96, 44]} label="Service" sub="index in memory" filled />
        <Arrow path={[[52, 52], [52, 97]]} />
        <Label at={[60, 78]} anchor="start" size={12}>events</Label>
        <Store at={[4, 98]} size={[96, 50]} label="Stream" sub="and files" />
        <Arrow path={[[102, 114], [169, 96]]} />
        <Arrow path={[[102, 134], [169, 156]]} />
        <Box at={[172, 74]} size={[96, 42]} label="Nightly job" sub="all phrases" filled />
        <Box at={[172, 136]} size={[96, 42]} label="Trends" sub="every 5 min" filled />
        <Arrow path={[[270, 95], [337, 116]]} />
        <Arrow path={[[270, 157], [337, 140]]} />
        <Store at={[340, 98]} size={[96, 58]} label="Storage" sub="versions" />
        <Arrow path={[[388, 96], [388, 53]]} />
        <Label at={[380, 78]} anchor="end" size={12}>load</Label>
      </>
    ),
  },
  "files-first": {
    height: 96,
    alt: "Two devices send and request changes at the synchronisation service, which uses a database. The contents are exchanged directly with object storage.",
    draw: () => (
      <>
        <Box at={[4, 26]} size={[104, 44]} label="Devices" sub="own copies" />
        <TwoWay path={[[110, 38], [167, 24]]} />
        <TwoWay path={[[110, 58], [329, 76]]} />
        <Label at={[210, 86]} size={12}>blocks</Label>
        <Box at={[170, 2]} size={[104, 44]} label="Sync service" sub="changes" filled />
        <TwoWay path={[[276, 24], [329, 24]]} />
        <Store at={[332, 0]} size={[104, 46]} label="Database" />
        <Store at={[332, 52]} size={[104, 44]} label="Storage" />
      </>
    ),
  },
  "files-three": {
    height: 76,
    alt: "The base has version 7, the server also has version 7, and the local file has a different content. Only the local file has changed.",
    draw: () => (
      <>
        <Box at={[4, 14]} size={[112, 46]} label="Local" sub="new content" filled />
        <TwoWay path={[[118, 37], [161, 37]]} />
        <Label at={[140, 26]} size={13}>≠</Label>
        <Box at={[164, 14]} size={[112, 46]} label="Base" sub="version 7" dashed />
        <TwoWay path={[[278, 37], [321, 37]]} />
        <Label at={[300, 26]} size={13}>=</Label>
        <Box at={[324, 14]} size={[112, 46]} label="Server" sub="version 7" />
      </>
    ),
  },
  "files-commit": sequence(
    "The device sends a change with a list of blocks. The service answers that one block is missing. The device uploads it to the storage and repeats the change, which is then stored as version 8.",
    ["Device", "Service", "Storage"],
    [
      [0, 1, "change, blocks A, C"],
      [1, 0, "C is missing", true],
      [0, 2, "content of C"],
      [0, 1, "change, blocks A, C"],
      [1, 0, "version 8", true],
    ],
  ),
  "files-blocks": {
    height: 128,
    alt: "Fixed blocks: after an insertion, all four blocks are different. Blocks with limits from the content: only the first block is different, and the other three remain the same.",
    draw: () => (
      <>
        <Label at={[4, 16]} anchor="start" size={12}>Fixed size</Label>
        {[0, 1, 2, 3].map((i) => (
          <Box key={i} at={[4 + i * 109, 24]} size={[105, 30]} label="changed" dashed />
        ))}
        <Label at={[4, 82]} anchor="start" size={12}>Limits from the content</Label>
        <Box at={[4, 90]} size={[126, 30]} label="changed" dashed />
        <Box at={[134, 90]} size={[84, 30]} label="same" filled />
        <Box at={[222, 90]} size={[120, 30]} label="same" filled />
        <Box at={[346, 90]} size={[90, 30]} label="same" filled />
      </>
    ),
  },
  "files-design": {
    height: 182,
    alt: "Devices send changes to the synchronisation service, which stores them in 16 databases divided by space. The service informs the gateways, which announce the change number to the devices. The devices exchange blocks with the object storage. Jobs remove old versions and unused blocks.",
    draw: () => (
      <>
        <Box at={[4, 66]} size={[100, 50]} label="Client" sub="files, base" />
        <Box at={[172, 4]} size={[100, 44]} label="Gateways" sub="connections" filled />
        <Arrow path={[[170, 26], [54, 26], [54, 63]]} />
        <Label at={[112, 18]} size={12}>number</Label>
        <TwoWay path={[[106, 91], [169, 91]]} />
        <Label at={[138, 81]} size={12}>changes</Label>
        <Box at={[172, 68]} size={[100, 46]} label="Sync service" filled />
        <Arrow path={[[222, 66], [222, 51]]} />
        <TwoWay path={[[274, 91], [333, 91]]} />
        <Store at={[336, 62]} size={[100, 58]} label="16 databases" sub="by space" />
        <TwoWay path={[[54, 118], [54, 156], [169, 156]]} />
        <Label at={[112, 174]} size={12}>blocks</Label>
        <Store at={[172, 132]} size={[100, 48]} label="Storage" />
        <Box at={[336, 136]} size={[100, 40]} label="Jobs" sub="removal" filled />
        <Arrow path={[[334, 156], [275, 156]]} />
        <Arrow path={[[386, 134], [386, 123]]} />
      </>
    ),
  },
};
