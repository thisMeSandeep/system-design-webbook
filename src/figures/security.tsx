// Diagrams for chapter 12.
import { Arrow, Box, Label, sequence, Store, type Figure } from "./kit";

export const security: Record<string, Figure> = {
  "authn-authz": {
    height: 124,
    alt: "A request passes authentication, which asks who it is, and then authorisation, which asks whether the operation is permitted, before it reaches the order. Authentication can answer 401, and authorisation 403 or 404.",
    draw: () => (
      <>
        <Box at={[4, 22]} size={[70, 48]} label="Request" />
        <Arrow path={[[76, 46], [101, 46]]} />
        <Box at={[104, 22]} size={[116, 48]} label="Authentication" sub="who is this?" filled />
        <Arrow path={[[222, 46], [247, 46]]} />
        <Label at={[235, 14]} size={11.5} soft>customer 51</Label>
        <Box at={[250, 22]} size={[104, 48]} label="Authorisation" sub="may they do this?" filled />
        <Arrow path={[[356, 46], [379, 46]]} />
        <Box at={[382, 22]} size={[54, 48]} label="Order" sub="8812" />
        <Arrow path={[[162, 72], [162, 98]]} dashed />
        <Label at={[162, 116]} size={12}>401</Label>
        <Arrow path={[[302, 72], [302, 98]]} dashed />
        <Label at={[302, 116]} size={12}>403 or 404</Label>
      </>
    ),
  },
  "session-token": {
    height: 142,
    alt: "With a session, the browser sends a random ID, and the service looks it up in the session store. With a token, the browser sends signed content, and the service verifies the signature with its own key.",
    draw: () => (
      <>
        <Label at={[4, 35]} anchor="start" size={13}>Session</Label>
        <Box at={[66, 10]} size={[74, 42]} label="Browser" />
        <Arrow path={[[142, 31], [215, 31]]} />
        <Label at={[178, 24]} size={12}>9f2c71</Label>
        <Box at={[218, 10]} size={[74, 42]} label="Service" filled />
        <Arrow path={[[294, 31], [347, 31]]} />
        <Label at={[320, 24]} size={12}>lookup</Label>
        <Store at={[350, 4]} size={[86, 54]} label="Sessions" />
        <path d="M4 72H436" className="soft" strokeDasharray="2 4" />
        <Label at={[4, 113]} anchor="start" size={13}>Token</Label>
        <Box at={[66, 88]} size={[74, 42]} label="Browser" />
        <Arrow path={[[142, 109], [215, 109]]} />
        <Label at={[178, 102]} size={12}>51, signed</Label>
        <Box at={[218, 88]} size={[74, 42]} label="Service" filled />
        <Label at={[302, 106]} anchor="start" size={12}>verifies the signature</Label>
        <Label at={[302, 122]} anchor="start" size={11.5} soft>no lookup</Label>
      </>
    ),
  },
  "token-refresh": sequence(
    "The client calls the API with an access token that has expired, and the API answers with 401. The client sends its refresh token to the login service, receives new tokens and repeats the call.",
    ["Login service", "Client", "API"],
    [
      [1, 2, "access token"],
      [2, 1, "401 expired", true],
      [1, 0, "refresh token"],
      [0, 1, "new tokens", true],
      [1, 2, "new access token"],
    ],
  ),
  "refresh-reuse": sequence(
    "The customer exchanges token R1 for R2. An attacker then presents the copied token R1. The login service recognises that R1 was already used and revokes the whole family, so R2 is refused as well.",
    ["Customer", "Login service", "Attacker"],
    [
      [0, 1, "R1"],
      [1, 0, "R2", true],
      [2, 1, "copied R1"],
      [1, 1, "R1 already used"],
      [1, 2, "refused", true],
      [0, 1, "R2"],
      [1, 0, "log in again", true],
    ],
  ),
  "rbac-model": {
    height: 146,
    alt: "Asha has the role warehouse, and Ravi has the roles warehouse and support. The role warehouse contains the permissions orders:view-paid and orders:pack. The role support contains customers:view and payments:refund.",
    draw: () => (
      <>
        <Label at={[45, 12]} size={11.5} soft>users</Label>
        <Label at={[190, 12]} size={11.5} soft>roles</Label>
        <Label at={[368, 12]} size={11.5} soft>permissions</Label>
        <Box at={[4, 32]} size={[82, 34]} label="Asha" />
        <Box at={[4, 98]} size={[82, 34]} label="Ravi" />
        <Box at={[140, 32]} size={[100, 34]} label="Warehouse" filled />
        <Box at={[140, 98]} size={[100, 34]} label="Support" filled />
        <Arrow path={[[88, 49], [137, 49]]} />
        <Arrow path={[[88, 108], [137, 60]]} />
        <Arrow path={[[88, 118], [137, 118]]} />
        {["orders:view-paid", "orders:pack", "customers:view", "payments:refund"].map((name, i) => (
          <g key={name}>
            <Box at={[300, 20 + i * 31]} size={[136, 25]} label={name} />
            <Arrow path={[[242, i < 2 ? 49 : 115], [297, 32 + i * 31]]} />
          </g>
        ))}
      </>
    ),
  },
  "connection-ticket": sequence(
    "The client requests a ticket with its access token and receives the ticket t-93, valid for 30 seconds. It opens the WebSocket with this ticket. The service deletes the ticket and accepts the connection. A second attempt with the same ticket is refused.",
    ["Client", "Service"],
    [
      [0, 1, "POST /chat/tickets, access token"],
      [1, 0, "t-93, valid for 30 s", true],
      [0, 1, "wss://.../chat?ticket=t-93"],
      [1, 1, "deletes the ticket"],
      [1, 0, "101", true],
    ],
  ),
  "secret-rotation": {
    height: 134,
    alt: "Password A is valid until the end of the change. Password B becomes valid before the instances change to it. Password A is disabled only after all instances use B.",
    draw: () => (
      <>
        <Label at={[4, 35]} anchor="start" size={12}>Password A</Label>
        <rect x="90" y="20" width="230" height="24" rx="2" className="filled" />
        <Label at={[240, 36]} size={12}>accepted</Label>
        <Label at={[4, 71]} anchor="start" size={12}>Password B</Label>
        <rect x="160" y="56" width="276" height="24" rx="2" className="filled" />
        <Label at={[378, 72]} size={12}>accepted</Label>
        <path d="M160 12V96M320 12V96" strokeDasharray="5 4" />
        <Label at={[160, 110]} size={11.5}>B created</Label>
        <Label at={[240, 100]} size={11.5} soft>instances change</Label>
        <Label at={[320, 110]} size={11.5}>A disabled</Label>
        <Label at={[240, 128]} size={11.5} soft>both are valid</Label>
      </>
    ),
  },
  "envelope-encryption": {
    height: 122,
    alt: "The main key remains in the KMS and encrypts the data key. The data key encrypts the file. The encrypted data key and the encrypted file are stored together.",
    draw: () => (
      <>
        <rect x="4" y="24" width="112" height="66" rx="4" strokeDasharray="5 4" />
        <Label at={[60, 17]} size={11.5} soft>KMS</Label>
        <Box at={[16, 37]} size={[88, 40]} label="Main key" filled />
        <Arrow path={[[118, 57], [201, 57]]} />
        <Label at={[159, 50]} size={12}>encrypts</Label>
        <rect x="192" y="24" width="244" height="66" rx="4" />
        <Label at={[314, 17]} size={11.5} soft>stored together</Label>
        <Box at={[204, 37]} size={[84, 40]} label="Data key" sub="encrypted" />
        <Arrow path={[[290, 57], [345, 57]]} />
        <Label at={[318, 50]} size={12}>encrypts</Label>
        <Box at={[348, 37]} size={[78, 40]} label="File" sub="encrypted" />
        <Label at={[60, 110]} size={11.5} soft>never leaves the KMS</Label>
      </>
    ),
  },
  "tenancy-models": {
    height: 124,
    alt: "In the first model, rows of shops A, B and C are in the same tables of one database. In the second, one database contains a schema for each shop. In the third, each shop has its own database.",
    draw: () => (
      <>
        <Label at={[70, 13]} size={12}>shared tables</Label>
        <rect x="8" y="24" width="124" height="92" rx="4" />
        {["A", "B", "A", "C"].map((name, i) => (
          <Box key={i} at={[22, 32 + i * 19]} size={[96, 19]} label={name} filled={name === "A"} />
        ))}
        <Label at={[220, 13]} size={12}>separate schemas</Label>
        <rect x="158" y="24" width="124" height="92" rx="4" />
        {["A", "B", "C"].map((name, i) => (
          <Box key={name} at={[172, 32 + i * 27]} size={[96, 22]} label={name} filled={name === "A"} />
        ))}
        <Label at={[372, 13]} size={12}>separate databases</Label>
        {["A", "B", "C"].map((name, i) => (
          <Store key={name} at={[308 + i * 44, 42]} size={[38, 56]} label={name} />
        ))}
      </>
    ),
  },
};
