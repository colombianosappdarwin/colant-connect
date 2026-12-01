import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  json: {
    stringify: true,
  },

  build: {
    sourcemap: true,
    minify: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            const parts = id.split("node_modules/");
            const name = parts[parts.length - 1].split("/");
            return name[0].startsWith("@")
              ? name.slice(0, 2).join("-")
              : name[0];
          }
        },
      },
    },
  },

  server: {
    host: "0.0.0.0",
  },

  preview: {
    host: "0.0.0.0",
    allowedHosts: [
      "cooperative-acceptance-production-1b19.up.railway.app",
    ],
  },
});