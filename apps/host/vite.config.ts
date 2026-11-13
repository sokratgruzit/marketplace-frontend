import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import federation from "@originjs/vite-plugin-federation";

// Central configuration for the Host container orchestration engine using standard ESM paths
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, new URL(".", import.meta.url).pathname, "");

  return {
    plugins: [
      react(),
      tailwindcss(),
      federation({
        name: "host",
        filename: "remoteEntry.js",
        // Connects our independent remote micro-frontends via absolute runtime URL addresses
        remotes: {
          shop:
            env.VITE_SHOP_REMOTE_URL ||
            "http://localhost:5001/assets/remoteEntry.js",
          orders:
            env.VITE_ORDERS_REMOTE_URL ||
            "http://localhost:5002/assets/remoteEntry.js",
          admin:
            env.VITE_ADMIN_REMOTE_URL ||
            "http://localhost:5003/assets/remoteEntry.js",
        },
        shared: [
          "react",
          "react-dom",
          "react-router-dom",
          "@reduxjs/toolkit",
          "react-redux",
          "@tanstack/react-query", // Shared network state layer across the entire tabs window instance
        ],
      }),
    ],
    build: {
      modulePreload: false,
      target: "esnext",
      minify: false,
      cssCodeSplit: false,
    },
    resolve: {
      alias: {
        "@": new URL("./src", import.meta.url).pathname,
      },
    },
  };
});
