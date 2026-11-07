import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import federation from "@originjs/vite-plugin-federation";

// Central configuration for the Shop remote micro-frontend module
export default defineConfig({
  cacheDir: "node_modules/.cacheDir",
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: "orders", // FIXED: Identity must represent the domain remote module name
      filename: "remoteEntry.js",
      // Explicit paths exposed directly to the Host shell gateway orchestrator
      exposes: {
        "./ordersRouter": "./src/app/providers/router.provider.tsx",
      },
      shared: [
        "react",
        "react-dom",
        "react-router-dom",
        "@reduxjs/toolkit",
        "react-redux",
        "@tanstack/react-query", // FIXED: Shared network cache query context instance
      ],
    }),
  ],
  resolve: {
    alias: {
      "@": new URL("./src", import.meta.url).pathname,
    },
  },
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
});
