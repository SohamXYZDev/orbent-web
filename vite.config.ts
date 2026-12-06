import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "node:fs";
import path from "node:path";

export default defineConfig({
  base: "/",
  plugins: [
    react(),
    {
      name: "copy-spa-fallback",
      writeBundle() {
        const distIndex = path.resolve(__dirname, "dist/index.html");
        const dist404 = path.resolve(__dirname, "dist/404.html");
        if (fs.existsSync(distIndex)) {
          fs.copyFileSync(distIndex, dist404);
        }
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
