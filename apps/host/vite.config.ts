import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite"; // ИСПРАВЛЕНО: Добавили плагин Tailwind v4
import federation from "@originjs/vite-plugin-federation";

// Central configuration for the Host container orchestration engine using standard ESM paths
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: "host",
      filename: "remoteEntry.js",
      remotes: {},
      shared: [
        "react",
        "react-dom",
        "react-router-dom",
        "@reduxjs/toolkit",
        "react-redux",
      ],
    }),
  ],
  resolve: {
    alias: {
      "@": new URL("./src", import.meta.url).pathname,
    },
  },
  server: {
    port: 5000,
    strictPort: true,
    host: "127.0.0.1",
  },
  preview: {
    port: 5000,
    strictPort: true,
  },
});
