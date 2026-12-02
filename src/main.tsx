import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { validateAssets } from "./config/validateAssets";

if (import.meta.env.DEV) validateAssets();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
