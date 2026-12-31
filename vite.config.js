// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import viteImagemin from "vite-plugin-imagemin";

export default defineConfig({
  plugins: [
    react(),
    viteImagemin({
      // Preserve the restored WordPress media byte-for-byte.
      filter: (file) =>
        !file.replaceAll("\\", "/").includes("/past-works/") &&
        /\.(png|jpeg|gif|jpg|bmp|svg)$/i.test(file),
      optipng: { optimizationLevel: 7 },
      mozjpeg: { quality: 85 },
      svgo: {
        plugins: [
          { name: "removeViewBox", active: false },
          { name: "cleanupIDs", active: true },
        ],
      },
      webp: { quality: 80 },
    }),
  ],
  // …其他 Vite 配置
});
