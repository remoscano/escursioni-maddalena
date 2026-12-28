// Pagine dei porti delle esclusive nelle altre lingue (28 dicembre 2026): stessa struttura delle pagine italiane
// (pagineEsclusive in imbarchi.js), con i testi della lingua passati da src/data/<lingua>/imbarchi.js.
// Prezzi, porti, orari e foto arrivano da prenotazioni.js e imbarchi.js: qui non si scrivono a mano.
import { offerte, portiEsclusive, orarioDi, anticipoDi, prezzoDa } from './prenotazioni.js';
import { riserve } from './imbarchi.js';

const breve = (o) => String(o).replace(' – ', '–');

export function pagineEsclusiveIn(c) {
  const { escursioni } = c;
  const prezzoEsclusiva = Math.min(...escursioni.filter((e) => offerte[e.slug]?.tipo === 'esclusiva').map((e) => Number(e.prezzoAdulti)));
  const notaDi = (slug, i) => { const e = escursioni.find((x) => x.slug === slug); return i < 0 ? e.foto.copertina : e.foto.galleria[i]; };
  const tramonto = escursioni.find((x) => x.slug === 'tramonto');
  const esclusiveDa = (id) => escursioni
    .filter((e) => offerte[e.slug]?.tipo === 'esclusiva' && offerte[e.slug].imbarchi.includes(id))
    .map((e) => ({
      e,
      turni: offerte[e.slug].turni
        .filter((t) => !(e.slug === 'tour-privato' && t.id === 'tramonto'))
        .map((t) => ({ nome: c.turni[t.id] ?? t.nome, orario: orarioDi(t, null, id) ? breve(orarioDi(t, null, id)) : c.daConcordare })),
    }))
    .concat([{
      e: { ...tramonto, nomeLink: c.sunset.nome, breve: c.sunset.breve, prezzoAdulti: String(prezzoDa('tour-privato', ['tramonto']).barca), prezzoGommone: true, prezzoBambini: null, prenota: 'tour-privato&turno=tramonto' },
      turni: [{ nome: c.sunset.nome, orario: c.sunset.orario }],
    }]);

  return portiEsclusive.map((x, k) => {
    const n = x.nome;
    const t = c.porti[x.id];
    const fotoPorto = (i) => {
      const [file, slug, g] = riserve[(k * 3 + i - 1) % riserve.length];
      return {
        porto: { percorso: `porti/${x.id}-${i}`, nota: i < 3 ? c.scatti[x.id][i - 1] : c.notaGommone },
        riserva: { percorso: file, nota: notaDi(slug, g) },
      };
    };
    return {
      id: x.id,
      soloEsclusive: true,
      imbarco: n,
      href: c.href(x.id),
      titoloSeo: c.titoloSeo(n),
      titoloPagina: c.titoloPagina(n),
      titoloElenco: c.titoloElenco(n),
      titoloDomande: c.titoloDomande(n),
      titoloRichiesta: c.titoloRichiesta(n),
      briciola: c.briciola(n),
      descrizioneSeo: c.descrizioneSeo(n, prezzoEsclusiva),
      breve: c.breve(n),
      intro: c.intro(n, t.intro),
      perche: { titolo: c.perche(n), punti: [...t.punti, ...c.puntiFissi(anticipoDi(x.id))] },
      molo: { nome: n, molo: c.molo(n), ritrovo: '', mappa: '' },
      ritrovoTesto: c.ritrovo(anticipoDi(x.id)),
      escursioni: esclusiveDa(x.id),
      nota: c.nota(n),
      domandeExtra: c.domande(n),
      faq: ['porti', 'prezzi', 'pagare', 'cancellare', 'maestrale', 'bambini'],
      foto: [1, 2, 3].map(fotoPorto),
    };
  });
}
