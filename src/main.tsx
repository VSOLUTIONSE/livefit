import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Agentation } from "agentation";
import App from "./App";
import "./styles.css";

if (import.meta.env.DEV) {
  document.documentElement.classList.add("is-dev");
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    {import.meta.env.DEV ? <Agentation appName="LivFit Redesign" /> : null}
  </StrictMode>
);
