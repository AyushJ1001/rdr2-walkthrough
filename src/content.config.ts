import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const guideDocs = defineCollection({
  loader: glob({
    base: "./docs",
    pattern: "**/*.md",
  }),
  schema: z.object({
    title: z.string().optional(),
  }),
});

const guideRoot = defineCollection({
  loader: glob({
    base: ".",
    pattern: "README.md",
    generateId: ({ entry }) => entry.replace(/\.md$/i, ""),
  }),
  schema: z.object({
    title: z.string().optional(),
  }),
});

export const collections = {
  guideDocs,
  guideRoot,
};
