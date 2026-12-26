import { defineConfig } from "vite";
import mdx from "@mdx-js/rollup";
import remarkGfm from "remark-gfm";
import { rehypeBlocks } from "./scripts/rehype-blocks.mjs";

export default defineConfig({
  plugins: [
    {
      enforce: "pre",
      ...mdx({ remarkPlugins: [remarkGfm], rehypePlugins: [rehypeBlocks] }),
    },
  ],
});
