import { defineConfig } from "vite";
import legacy from "@vitejs/plugin-legacy";
import TemplateLoader from "./vite-template-plugin";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "es2017",
    outDir: "build",
  },
  server: {
    port: 3000,
    host: "0.0.0.0",
    hmr: true,
  },
  plugins: [
    TemplateLoader(),
    legacy({
      targets: ["defaults", "not IE 11"],
    }),
  ],
});
