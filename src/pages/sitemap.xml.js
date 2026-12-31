// Mappa del sito per Google: solo le pagine pubbliche (niente aree riservate, esiti, pagamenti).
// Le pagine tradotte hanno anche le versioni nelle altre lingue (hreflang), come nella testata delle pagine.
import { sito } from '../data/sito.js';
import { escursioni } from '../data/escursioni.js';
import { pagineImbarco } from '../data/imbarchi.js';
import { versioni, pagineTradotte } from '../data/lingua.js';
import { regole } from '../data/prenotazioni.js';
import { getCollection } from 'astro:content';
import { pilastriIn, pubblicati, lingueBlog, urlBlog, urlArgomento, urlArticolo } from '../data/blog.js';

// Pagine che restano fuori: prenotazione e buono regalo finché la prenotazione online è spenta (4 dicembre 2026),
// recesso sempre (pagina di servizio, non indicizzata).
const fuori = new Set(['/recesso/', ...(regole.attive ? [] : ['/prenota/', '/buono-regalo/'])]);

const pagine = ['/', '/escursioni/', ...escursioni.map((e) => `/escursioni/${e.indirizzo}/`), ...pagineImbarco.map((p) => p.href), ...['/prenota/', '/buono-regalo/'].filter((p) => !fuori.has(p)), '/gommone/',
  '/info-utili/', '/domande-frequenti/', '/contatti/', '/richiesta/', '/condizioni/', '/privacy/', '/cookie/', ...pagineTradotte.filter((p) => !fuori.has(p.it)).map((p) => p.percorso)];

export async function GET() {
  // Blog: in ogni lingua la pagina, gli argomenti e gli articoli solo quando ci sono articoli pubblicati in quella lingua.
  const tutti = await getCollection('blog');
  const blog = lingueBlog.flatMap((l) => {
    const articoli = pubblicati(tutti, l);
    if (!articoli.length) return [];
    return [...(l === 'it' ? [urlBlog(l)] : []), ...pilastriIn(l).filter((p) => articoli.some((a) => a.data.pilastro === p.id)).map((p) => urlArgomento(p.id, l)), ...articoli.map(urlArticolo)];
  });
  const blogVuoto = new Set(lingueBlog.filter((l) => !pubblicati(tutti, l).length).map(urlBlog));
  const base = sito.url.replace(/\/$/, '');
  const riga = (p) => {
    const v = versioni(p);
    const alternative = v
      ? Object.entries(v).map(([l, u]) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${base}${u}"/>`).join('') +
        `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${base}${v.it}"/>\n  `
      : '';
    return `  <url><loc>${base}${p}</loc>${alternative}</url>`;
  };
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pagine.filter((p) => !blogVuoto.has(p)), ...blog].map(riga).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
