// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync } from 'node:fs';
import { readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';

// Pagine 404 tradotte: Cloudflare Pages mostra il 404.html più vicino all'indirizzo chiesto,
// quindi /en/404/index.html diventa /en/404.html (per /en/... la pagina "not found" è in inglese), e così per le altre lingue.
const lingue404 = ['en', 'es', 'fr', 'de'];
const pagine404 = {
  name: 'pagine-404',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      for (const lingua of lingue404) {
        const cartella = new URL(`${lingua}/`, dir);
        await rename(new URL('404/index.html', cartella), new URL('404.html', cartella));
        await rm(new URL('404/', cartella), { recursive: true });
      }
    },
  },
};

// Link tra articoli del blog non ancora usciti: finché la pagina di arrivo non esiste resta solo il testo,
// e il link compare da solo alla prima pubblicazione dopo la data dell'articolo collegato.
const linkArticoli = {
  name: 'link-articoli',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const link = /<a href="(\/(?:(?:en|es|fr|de)\/)?blog\/[a-z0-9-]+\/)(?:#[^"]*)?"[^>]*>([\s\S]*?)<\/a>/g;
      for (const base of ['blog/', 'en/blog/', 'es/blog/', 'fr/blog/', 'de/blog/']) {
        const cartella = new URL(base, dir);
        if (!existsSync(cartella)) continue;
        for (const voce of await readdir(cartella, { withFileTypes: true })) {
          const file = new URL(`${voce.name}/index.html`, cartella);
          if (!voce.isDirectory() || !existsSync(file)) continue;
          const html = await readFile(file, 'utf8');
          const nuovo = html.replace(link, (tutto, percorso, testo) => (existsSync(new URL(`.${percorso}index.html`, dir)) ? tutto : testo));
          if (nuovo !== html) await writeFile(file, nuovo);
        }
      }
    },
  },
};

export default defineConfig({
  // Indirizzo del sito: da aggiornare anche in src/data/sito.js quando si collega il dominio.
  site: 'https://escursionimaddalena.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [pagine404, linkArticoli],
});
