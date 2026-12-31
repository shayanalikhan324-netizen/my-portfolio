import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/home.css";
import "./styles/sections-a.css";
import "./styles/sections-b.css";
import "./styles/sections-c.css";
import "./styles/pages.css";
import "./styles/responsive.css";
import App from "./App";

const container = document.getElementById("root");

if (!container) {
  throw new Error("Root element #root was not found.");
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
