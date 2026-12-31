// Articoli del blog (Remo, 30 dicembre 2026): un file Markdown per articolo in src/content/blog/.
// Le regole per scriverli sono nel documento "Istruzioni per il blog" (https://claude.ai/artifact/ERCDqmGi94S3JpM9iYqVQx).
// I file che iniziano con "_" (come _modello.md) non vengono letti.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { idPilastri, lingueBlog } from './data/blog.js';

const blog = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    // Lingua dell'articolo (it, en, es, fr, de): decide l'indirizzo (/blog/... o /en/blog/...). Italiano se manca.
    lingua: z.enum(lingueBlog).default('it'),
    // Stessa chiave sugli articoli che sono traduzioni l'uno dell'altro (servirà a collegarli tra le lingue).
    chiave: z.string().optional(),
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
    // Escursione da proporre nella pagina (riquadro a lato e modulo in fondo): tour-7-isole, mezza-giornata, tramonto, tour-privato, corsica.
    escursione: z.enum(['tour-7-isole', 'mezza-giornata', 'tramonto', 'tour-privato', 'corsica']).optional(),
    immagine: image().optional(),
    immagineAlt: z.string().optional(),
    // Autore e licenza delle foto non nostre (Creative Commons: il credito è obbligatorio). In fondo all'articolo, in piccolo.
    crediti: z.array(z.object({ titolo: z.string(), autore: z.string(), licenza: z.string(), licenzaUrl: z.string().url(), url: z.string().url() })).default([]),
    domande: z.array(z.object({ domanda: z.string(), risposta: z.string() })).default([]),
    fonti: z.array(z.object({ nome: z.string(), url: z.string().url(), verificato: z.coerce.date() })).default([]),
    verificaAnnuale: z.boolean().default(false),
    bozza: z.boolean().default(false),
  }),
});

export const collections = { blog };
