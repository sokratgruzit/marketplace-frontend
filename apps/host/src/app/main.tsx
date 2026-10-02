import React from "react";
import ReactDOM from "react-dom/client";
import { AppProvider } from "./providers/app.provider";
import { AppRouterProvider } from "./providers/router.provider";
import "./index.css";

/**
 * Root Application Shell entry component.
 * Integrates global context layers with declarative high-performance data routing.
 */
const App = () => {
  return (
    <AppProvider>
      <AppRouterProvider />
    </AppProvider>
  );
};

// Runtime application bootstrap engine binding to the physical DOM node
const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error(
    "Critical Initialization Error: Failed to find target application root node.",
  );
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
