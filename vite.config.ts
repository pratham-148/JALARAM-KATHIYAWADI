import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./"),
    },
  },
  build: {
    rollupOptions: {
      input: path.resolve(__dirname, "app.html"),
    },
  },
  server: {
    port: 8080,
    host: true,
    open: "/app.html",
  },
});
