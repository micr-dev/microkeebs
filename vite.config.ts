// microkeebs/vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";

export default defineConfig({
  base: "/",
  plugins: [
    react(),
    mdx({
      jsxImportSource: "react",
      providerImportSource: "@mdx-js/react",
      remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter],
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        // Libraries change rarely, builds.json changes often: keep the libraries in their
        // own file so returning visitors only re-download the small app chunk
        manualChunks: (id) =>
          /node_modules\/(react|react-dom|scheduler|gsap|framer-motion|motion|motion-dom|motion-utils|tailwind-merge)\//.test(id)
            ? "vendor"
            : undefined,
      },
    },
  },
  assetsInclude: ['**/*.glb'],
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
