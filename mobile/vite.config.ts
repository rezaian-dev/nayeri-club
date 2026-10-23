import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative asset paths let the bundle load from Capacitor's local WebView origin.
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: {
    // Dev only: the sandbox preview is served from *.e2b.app.
    allowedHosts: [".e2b.app", "localhost"],
  },
  build: { outDir: "dist", target: "es2022", sourcemap: false },
});
