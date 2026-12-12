import React from "react";
import { createRoot } from "react-dom/client";

const root = document.getElementById("root");
const view = new URLSearchParams(location.search).get("view");
if (view === "catalog") {
  import("./Legacy");
} else {
  import("./App").then(({ default: App }) => createRoot(root).render(<App />));
}
