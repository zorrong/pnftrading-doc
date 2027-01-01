import { defineCollection, z } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

// Unified Starlight documentation site mounted at root /** (and /en/**).
// Source files stay in docs/guide/ and docs/en/guide/ and are flattened into
// .astro-site/src/content/docs/ by scripts/prepare-site.mjs during build/dev.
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
