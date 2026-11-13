import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AppRouterProvider } from "./providers/router.provider";
import "./index.css"; // Global Tailwind v4 styles container invocation node

// Locating our root physical DOM node target anchor
const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error(
    "Critical Bootstrap Failure: Root target element container missing in DOM ledger.",
  );
}

/**
 * High-performance isolated developer initialization chain.
 * This execution sequence is skipped completely when mounted natively inside the Host shell.
 */
createRoot(rootElement).render(
  <StrictMode>
    <AppRouterProvider />
  </StrictMode>,
);
