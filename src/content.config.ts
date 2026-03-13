import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const moureCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/moure" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    technicalDefinition: z.string(),
    criolloDefinition: z.string(),
    category: z.enum(['Fundamentos', 'Agentes', 'Producción']),
    mermaidChart: z.string(),
  }),
});

export const collections = {
  moure: moureCollection,
};
