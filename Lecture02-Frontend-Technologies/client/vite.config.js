import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The proxy sends every request that starts with /api to our Express server.
// So React can call fetch("/api/health") without worrying about ports or CORS.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});
