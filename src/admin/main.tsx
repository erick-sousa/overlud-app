import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import Admin from "./Admin";
import "../shared/tailwind.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Admin />
  </StrictMode>,
);
