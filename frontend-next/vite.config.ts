import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/myday/next/",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: true,
    manifest: true,
    rollupOptions: {
      input: {main: new URL("./index.html", import.meta.url).pathname, tusnya: new URL("./tusnya.html", import.meta.url).pathname, hub: new URL("./hub.html", import.meta.url).pathname, hubTv: new URL("./hub-tv.html", import.meta.url).pathname},
    },
  },
  server: {
    port: 5173,
    strictPort: true,
  },
});