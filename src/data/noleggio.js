// Pagine "Noleggio gommone con skipper a [porto]" (Remo, 29 dicembre 2026): una per porto, in 5 lingue.
// È il tour privato in esclusiva visto come noleggio: gommone, skipper, prezzi per periodo, cosa è incluso.
// Prezzi, orari, posti e gommoni arrivano da prenotazioni.js e sito.js; i testi da noleggio-testi.js.
import { offerte, gommoni, portiEsclusive, orarioDi, anticipoDi, regole } from './prenotazioni.js';

// I tre imbarchi principali e i porti delle sole esclusive, nell'ordine di sempre.
export const portiNoleggio = [
  { id: 'maddalena', slug: 'la-maddalena', nome: 'La Maddalena', principale: true },
  { id: 'palau', slug: 'palau', nome: 'Palau', principale: true },
  { id: 'cannigione', slug: 'cannigione', nome: 'Cannigione', principale: true },
  ...portiEsclusive.map((x) => ({ id: x.id, slug: x.id, nome: x.nome, principale: false })),
];

const giornata = offerte['tour-privato'].turni.find((t) => t.id === 'giornata');
const sunset = offerte['tour-privato'].turni.find((t) => t.id === 'tramonto');
const breve = (o) => String(o).replace(' – ', '–');
const postiMax = Math.max(...gommoni.map((g) => g.posti));
const postiMin = Math.min(...gommoni.map((g) => g.posti));

// "1 maggio – 30 giugno" nella lingua giusta (le date dei listini sono "MM-GG").
const periodo = (locale, dal, al) => {
  const f = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const d = (s) => f.format(new Date(`2027-${s}T12:00:00Z`));
  return `${d(dal)} – ${d(al)}`;
};

export function pagineNoleggioIn(c, sito) {
  const prezzi = giornata.prezzi.map((r, i) => ({ periodo: periodo(c.locale, r.dal, r.al), giornata: r.barca, sunset: sunset.prezzi[i]?.barca }));
  const prezzoDa = Math.min(...prezzi.map((r) => r.giornata));
  const prezzoA = Math.max(...prezzi.map((r) => r.giornata));
  const flotta = sito.flotta.map((f) => ({ ...f, posti: gommoni.find((g) => g.id === f.id)?.posti }));
  return portiNoleggio.map((x) => {
    const n = x.nome;
    const orario = x.principale ? breve(orarioDi(giornata, null, x.id)) : '';
    const anticipo = x.principale ? regole.anticipoRitrovo?.[x.id] : anticipoDi(x.id);
    const molo = x.principale ? sito.imbarchi?.[x.id] : null;
    return {
      id: `noleggio-${x.slug}`,
      noleggio: true,
      porto: x.id,
      principale: x.principale,
      imbarco: n,
      href: c.href(x.slug),
      titoloSeo: c.titoloSeo(n),
      titoloPagina: c.titoloPagina(n),
      briciola: c.briciola(n),
      descrizioneSeo: c.descrizioneSeo(n, prezzoDa),
      intro: c.intro(n, x.principale),
      imbarcoTesto: molo?.molo ? c.moloPrincipale(n, molo.molo) : c.moloConcordato(n),
      mappa: molo?.mappa ?? '',
      orarioTesto: orario ? c.orario(orario, anticipo) : c.orarioConcordato(anticipo),
      prezzi,
      prezzoDa,
      postiMax,
      flotta,
      inclusi: c.inclusi,
      aParte: c.aParte,
      itinerari: c.itinerari,
      passi: c.passi(n, x.principale),
      domandeExtra: c.domande(n, prezzoDa, prezzoA, postiMin, postiMax),
      faq: ['porti', 'pagare', 'cancellare', 'maestrale', 'bambini'],
      T: c.testi,
    };
  });
}
