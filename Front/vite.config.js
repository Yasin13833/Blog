
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import VitePluginImageTools from "vite-plugin-image-tools";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePluginImageTools({
      convert: {
        enable: true,
        format: "webp",
        deleteOriginImg: false,
      },
      sharpConfig: {
        webp: {
          quality: 80,
        },
      },
    }),
  ],

  server: {
    port: 5000,
  },
});
