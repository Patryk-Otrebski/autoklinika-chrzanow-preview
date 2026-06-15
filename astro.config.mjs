import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://patryk-otrebski.github.io",
  base: "/autoklinika-chrzanow-preview",
  output: "static",
  outDir: "./docs",
  build: {
    format: "file"
  }
});
