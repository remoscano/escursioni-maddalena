// Pagine di approfondimento per le ricerche su Google (Remo, 29 dicembre 2026): Spiaggia Rosa, Caprera e Cala Coticcio,
// prezzi delle escursioni, escursioni da Olbia. Fuori dal menu, come pagine d'atterraggio; in 5 lingue.
// Prezzi e porti arrivano da prenotazioni.js; foto e loro testi dalle escursioni della lingua; i testi da approfondimenti-testi.js.
import { offerte, anticipoDi } from './prenotazioni.js';
import { escursioni as escursioniIt } from './escursioni.js';

// "1 maggio – 30 giugno" nella lingua giusta (le date dei listini sono "MM-GG").
export const periodo = (locale, dal, al) => {
  const f = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const d = (s) => f.format(new Date(`2027-${s}T12:00:00Z`));
  return `${d(dal)} – ${d(al)}`;
};

// Il listino completo, nell'ordine delle escursioni (pagina "prezzi").
const listino = [
  { slug: 'tour-7-isole', turno: 'giornata', tipo: 'persona' },
  { slug: 'mezza-giornata', turno: 'mattina', tipo: 'persona' },
  { slug: 'tramonto', turno: 'tramonto', tipo: 'persona' },
  { slug: 'tour-privato', turno: 'giornata', tipo: 'barca' },
  { slug: 'corsica', turno: 'giornata', tipo: 'barca' },
  { slug: 'tour-privato', turno: 'tramonto', tipo: 'barca', sunsetEsclusiva: true },
];
const prezziDi = (slug, turno) => offerte[slug].turni.find((t) => t.id === turno).prezzi;
const min = (slug, turno, k) => Math.min(...prezziDi(slug, turno).map((r) => r[k]));
const max = (slug, turno, k) => Math.max(...prezziDi(slug, turno).map((r) => r[k]));

// Indice di una foto della galleria, cercato sul testo italiano (le lingue hanno gli stessi scatti nello stesso ordine).
const indice = (slug, testo) => escursioniIt.find((e) => e.slug === slug).foto.galleria.indexOf(testo);

export function pagineApprofondimentoIn(c, escursioni, sito) {
  const nota = (slug, i) => { const e = escursioni.find((x) => x.slug === slug); return i < 0 ? e.foto.copertina : e.foto.galleria[i]; };
  const foto = (slug, i) => ({ slug, i, nota: nota(slug, i) });
  const euro = (n) => c.euro(n);
  // Numeri per i testi: prezzo più basso e più alto di ogni escursione.
  const n = {
    euro,
    setteDa: min('tour-7-isole', 'giornata', 'adulto'), setteA: max('tour-7-isole', 'giornata', 'adulto'),
    setteRidDa: min('tour-7-isole', 'giornata', 'bambino'),
    mezzaDa: min('mezza-giornata', 'mattina', 'adulto'), mezzaA: max('mezza-giornata', 'mattina', 'adulto'),
    sunsetDa: min('tramonto', 'tramonto', 'adulto'),
    privatoDa: min('tour-privato', 'giornata', 'barca'), privatoA: max('tour-privato', 'giornata', 'barca'),
    sunsetEsclDa: min('tour-privato', 'tramonto', 'barca'),
    // Partenza da Palau del Tour delle 7 isole e del ritrovo, dal listino.
    oraPalau: offerte['tour-7-isole'].turni.find((t) => t.id === 'giornata').orariImbarco.palau.split(' ')[0],
    anticipo: anticipoDi('palau'),
    // Testi unici del sito: ticket del Parco e pranzo del Tour delle 7 isole.
    ticketParco: sito.regole.ticketParcoInfo,
    pranzo7: sito.pranzo7.nonIncluso,
  };
  const tabelle = listino.map((l) => ({
    ...l,
    righe: prezziDi(l.slug, l.turno).map((r) => ({ periodo: periodo(c.locale, r.dal, r.al), adulto: r.adulto, bambino: r.bambino, barca: r.barca })),
  }));
  const fotoPagine = {
    rosa: [foto('tour-7-isole', indice('tour-7-isole', 'La Spiaggia Rosa dal gommone')), foto('tour-7-isole', indice('tour-7-isole', "Porto della Madonna dall'alto, tra le isole")), foto('tour-7-isole', -1)],
    caprera: [foto('mezza-giornata', -1), foto('mezza-giornata', indice('mezza-giornata', 'Il gommone lungo la costa di Caprera')), foto('tour-7-isole', indice('tour-7-isole', "Una cala di Caprera vista dall'alto"))],
    prezzi: [],
    olbia: [],
  };
  // Pagine del sito che rimandano a questa (escursioni per slug, punti di partenza per id).
  const collegate = { rosa: ['tour-7-isole', 'mezza-giornata'], caprera: ['mezza-giornata', 'tour-7-isole'], prezzi: ['tour-7-isole', 'mezza-giornata', 'tramonto', 'tour-privato', 'corsica'], olbia: ['palau', 'cannigione'] };
  return Object.entries(c.pagine).map(([id, t]) => ({
    id: `approfondimento-${id}`,
    extra: true,
    approfondimento: true,
    href: t.href,
    ...t.testi(n),
    foto: fotoPagine[id],
    tabelle: id === 'prezzi' ? tabelle : null,
    collegate: collegate[id],
    T: c.comuni,
  }));
}

