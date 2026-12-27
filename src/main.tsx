import { createRoot } from "react-dom/client";
import { App } from "./App";
import { currentPage, pageAddress } from "./routes";
import "./style.css";
import "./reader.css";

// Moves an old /#dns-records address to /dns-records/.
const start = currentPage();
if (location.hash && (start >= 0 || location.hash === "#cover"))
  history.replaceState(null, "", pageAddress(start));
createRoot(document.getElementById("root")!).render(<App start={start} />);
