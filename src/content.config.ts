// Articoli del blog (Remo, 30 dicembre 2026): un file Markdown per articolo in src/content/blog/.
// Le regole per scriverli sono nel documento "Istruzioni per il blog" (https://claude.ai/artifact/ERCDqmGi94S3JpM9iYqVQx).
// I file che iniziano con "_" (come _modello.md) non vengono letti.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { idPilastri } from './data/blog.js';

const blog = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    titolo: z.string(),
    titoloSeo: z.string().max(65).optional(),
    descrizione: z.string().max(160),
    indirizzo: z.string().regex(/^[a-z0-9-]+$/),
    pilastro: z.enum(idPilastri),
    numero: z.number().int().optional(),
    parolaChiave: z.string(),
    varianti: z.array(z.string()).default([]),
    pubblicato: z.coerce.date(),
    aggiornato: z.coerce.date().optional(),
    risposta: z.string(),
    immagine: image().optional(),
    immagineAlt: z.string().optional(),
    domande: z.array(z.object({ domanda: z.string(), risposta: z.string() })).default([]),
    fonti: z.array(z.object({ nome: z.string(), url: z.string().url(), verificato: z.coerce.date() })).default([]),
    verificaAnnuale: z.boolean().default(false),
    bozza: z.boolean().default(false),
  }),
});

export const collections = { blog };
