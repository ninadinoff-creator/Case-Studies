import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import ProseCartCaseStudy from "./pages/ProseCartCaseStudy";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ProseCartCaseStudy />
  </StrictMode>
);
