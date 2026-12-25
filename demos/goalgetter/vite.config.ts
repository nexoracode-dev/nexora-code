import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  base: "/nexora-code/demos/goalgetter/",
  build: { outDir: "../dist" },
  resolve: { alias: { "@": "/src", "@shared": "/../shared", "@assets": "C:/Users/loaya/.gemini/antigravity/scratch/nexora-studio/demos/goalgetter/attached_assets" } },
  root: "client",
});




