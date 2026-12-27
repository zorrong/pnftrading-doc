import { defineCollection, z } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

// Unified Starlight documentation site mounted under /guide/** (and /en/guide/**).
// NOTE: every page must live inside src/content/docs/guide/ (or en/guide/) — a file
// at src/content/docs/index.md would take over the "/" route and clobber
// src/pages/index.astro.
const docs = defineCollection({
  loader: docsLoader(),
  schema: docsSchema({
    extend: z.object({
      date: z.coerce.date().optional(),
    }),
  }),
});

const i18n = defineCollection({
  loader: i18nLoader(),
  schema: i18nSchema(),
});

export const collections = { docs, i18n };
