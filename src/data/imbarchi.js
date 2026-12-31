// Pagine dei punti di partenza (16 novembre 2026): /escursioni-la-maddalena-da-palau/ e /escursioni-la-maddalena-da-cannigione/.
// Nate dalle ricerche su Google: "escursioni la maddalena da palau" e simili valgono più di 2.000 ricerche al mese.
// Orari, prezzi e moli arrivano da prenotazioni.js e sito.js: qui non si scrivono a mano.
import { cifra } from './formato.js';

import { offerte, gommoni, regole, portiEsclusive, orarioDi, anticipoDi, prezzoDa } from './prenotazioni.js';
import { escursioni } from './escursioni.js';
import { pagineNoleggioIn } from './noleggio.js';
import { noleggioTesti } from './noleggio-testi.js';
import { pagineApprofondimentoIn } from './approfondimenti.js';
import { approfondimentiTesti } from './approfondimenti-testi.js';
import { sito } from './sito.js';

const breve = (o) => String(o).replace(' – ', '–');

// Escursioni che partono da un imbarco, con gli orari di quell'imbarco.
function escursioniDa(imbarco) {
  return escursioni
    .filter((e) => offerte[e.slug]?.imbarchi.includes(imbarco))
    .map((e) => {
      const turni = offerte[e.slug].turni.filter((t) => !(e.slug === 'tour-privato' && t.id === 'tramonto')).map((t) => {
        const orario = imbarco === 'maddalena' ? t.orario : t.orariImbarco?.[imbarco];
        return { nome: t.nome, orario: t.indicativo ? 'partenza tra le 18:30 e le 19:00' : orario ? breve(orario) : '' };
      });
      return { e, turni };
    });
}

const prezzoMinimo = (lista) => Math.min(...lista.filter((x) => !x.e.prezzoGommone).map((x) => Number(x.e.prezzoAdulti)));

const daPalau = escursioniDa('palau');
const daCannigione = escursioniDa('cannigione');
const honda = gommoni.find((g) => g.base === 'cannigione');
const hondaFlotta = sito.flotta.find((f) => f.id === honda?.id);
// Partenza da Palau al mattino, dal listino (non scriverlo a mano).
const palauMattina = offerte['tour-7-isole'].turni[0].orariImbarco.palau.split('–')[0].trim();

export const pagineImbarco = [
  {
    id: 'palau',
    imbarco: 'Palau', // valore del modulo WhatsApp
    href: '/escursioni-la-maddalena-da-palau/',
    titoloSeo: 'Escursioni La Maddalena da Palau: gite in barca e prezzi',
    titoloPagina: 'Escursioni La Maddalena da Palau',
    // Palau è uno dei tre imbarchi, alla pari (Remo, 3 dicembre 2026): mai "passaggio a Palau".
    titoloElenco: 'Escursioni in barca da Palau: orari e prezzi',
    titoloDomande: 'Escursioni da Palau: le domande',
    titoloRichiesta: 'Sali a bordo a Palau: scegli la data',
    briciola: 'Da Palau',
    descrizioneSeo: `Escursioni La Maddalena da Palau: gite in gommone con skipper, imbarco al porto di Palau. Giro delle isole, mezza giornata, tramonto, Corsica. Da ${cifra(prezzoMinimo(daPalau))} €.`,
    breve: `Da Palau si parte alle ${palauMattina}: comodo se arrivi da Olbia o dormi in Gallura.`,
    intro: `Escursioni in barca da Palau all'arcipelago di La Maddalena, in gommone con skipper: al mattino si parte alle ${palauMattina} e a fine giornata si rientra a Palau.`,
    perche: {
      titolo: 'Perché salire a bordo a Palau',
      punti: [
        `Arrivi da fuori, per esempio da Olbia? Con la partenza alle ${palauMattina} non devi alzarti presto e hai il tempo di parcheggiare.`,
        'Niente traghetto per La Maddalena: sali a bordo direttamente a Palau.',
        'Stesse escursioni e stessi prezzi di chi sale a bordo a La Maddalena.',
        `Ritrovo ${regole.anticipoRitrovo.palau} minuti prima: alle ${sito.imbarchi.palau.ritrovo} per le uscite del mattino. L'orario esatto te lo confermiamo con un messaggio.`,
      ],
    },
    molo: sito.imbarchi.palau,
    escursioni: daPalau,
    nota: 'In esclusiva (tour privato e Corsica) scegli tu da dove partire: La Maddalena, Palau, Cannigione o uno dei porti da Santa Teresa a Porto Cervo.',
    faq: ['palau', 'prezzi', 'pranzo', 'maestrale', 'pagare', 'cancellare', 'minimo', 'bambini'],
  },
  {
    id: 'cannigione',
    imbarco: 'Cannigione',
    href: '/escursioni-la-maddalena-da-cannigione/',
    titoloSeo: 'Escursioni La Maddalena da Cannigione: gite in barca e prezzi',
    titoloPagina: 'Escursioni La Maddalena da Cannigione',
    titoloElenco: 'Escursioni in barca da Cannigione: orari e prezzi',
    titoloDomande: 'Escursioni da Cannigione: le domande',
    titoloRichiesta: 'Escursione da Cannigione: scegli la data',
    briciola: 'Da Cannigione',
    descrizioneSeo: `Escursioni in barca da Cannigione all'arcipelago di La Maddalena: giro delle isole, mezza giornata, tramonto, Corsica e tour privato con skipper. Da ${cifra(prezzoMinimo(daCannigione))} €.`,
    breve: `A Cannigione c'è un nostro gommone, l'${hondaFlotta?.modello ?? ''}: giro delle isole, mezza giornata, tramonto, tour privato e Corsica.`,
    intro: `Escursioni in barca da Cannigione all'arcipelago di La Maddalena, in gommone con skipper. A Cannigione c'è un nostro gommone, l'${hondaFlotta?.modello ?? ''}: fino a ${honda?.posti ?? ''} persone, con l'ombra a bordo e un motore da ${(hondaFlotta?.motori ?? '').replace(/^1 motore Honda da /, '')} che arriva nell'arcipelago senza perdere tempo.`,
    perche: {
      titolo: 'Partire da Cannigione',
      punti: [
        `Giornata intera ${breve(offerte['tour-7-isole'].turni[0].orariImbarco.cannigione)}: Tour delle 7 isole e, in esclusiva, Corsica e tour privato.`,
        `Mezza giornata la mattina (${breve(offerte['mezza-giornata'].turni[0].orariImbarco.cannigione)}) o il pomeriggio (${breve(offerte['mezza-giornata'].turni[1].orariImbarco.cannigione)}).`,
        'Stesse escursioni e stessi prezzi delle partenze da La Maddalena.',
        `Ritrovo ${regole.anticipoRitrovo.cannigione} minuti prima: alle ${sito.imbarchi.cannigione.ritrovo} per le uscite del mattino. L'orario esatto te lo confermiamo con un messaggio.`,
      ],
    },
    molo: sito.imbarchi.cannigione,
    escursioni: daCannigione,
    nota: '',
    faq: ['prezzi', 'maestrale', 'pagare', 'cancellare', 'minimo', 'bambini'],
  },
];

// ---------- Porti delle sole esclusive (28 dicembre 2026) ----------
// Lista confermata dal cliente: da Santa Teresa Gallura a Porto Cervo. Da qui partono solo tour privato e Corsica.
// Parola chiave scelta da Remo: "escursione all'arcipelago della Maddalena con partenza da [porto]".
// Orari flessibili e carburante a parte (Remo, 28 dicembre 2026): niente orari scritti, solo giornata intera o Sunset.
// Testi scritti da Claude solo con fatti noti dei luoghi: niente distanze, tempi di navigazione o prezzi diversi.
const sunset = 'partenza tra le 18:30 e le 19:00';
const prezzoEsclusiva = Math.min(...escursioni.filter((e) => offerte[e.slug]?.tipo === 'esclusiva').map((e) => Number(e.prezzoAdulti)));

function esclusiveDa(id) {
  return escursioni
    .filter((e) => offerte[e.slug]?.tipo === 'esclusiva' && offerte[e.slug].imbarchi.includes(id))
    .map((e) => ({ e, turni: offerte[e.slug].turni.filter((t) => !(e.slug === 'tour-privato' && t.id === 'tramonto')).map((t) => ({ nome: t.nome, orario: orarioDi(t, null, id) ? breve(orarioDi(t, null, id)) : 'orario da concordare' })) }))
    .concat(sunsetEsclusiva());
}
// Sunset in esclusiva, prodotto a sé: un box suo con la fascia indicativa e il suo prezzo.
function sunsetEsclusiva() {
  const e = escursioni.find((x) => x.slug === 'tramonto');
  return [{
    e: { ...e, nomeLink: 'Sunset in esclusiva', breve: "L'aperitivo al tramonto con il gommone in esclusiva e lo skipper: prosecco, tagliere e la sosta che preferite.", prezzoAdulti: String(prezzoDa('tour-privato', ['tramonto']).barca), prezzoGommone: true, prezzoBambini: null, prenota: 'tour-privato&turno=tramonto' },
    turni: [{ nome: 'Sunset in esclusiva', orario: sunset }],
  }];
}

// Testi propri di ogni porto: introduzione e due motivi per partire da lì.
const testiPorti = {
  'santa-teresa': {
    intro: "sulla punta più a nord della Sardegna. Si sale a bordo al porto del paese e si parte verso le isole con il gommone in esclusiva: tour privato o giornata in Corsica.",
    punti: [
      "Da Santa Teresa la Corsica è di fronte, oltre le Bocche di Bonifacio: è il porto giusto per la giornata all'isola Lavezzi, a Bonifacio e all'isola Piana.",
      "Se dormi a Santa Teresa o a Capo Testa non devi guidare fino a Palau né prendere il traghetto per La Maddalena.",
    ],
  },
  'porto-pozzo': {
    intro: "il borgo di Santa Teresa Gallura in fondo a una lunga insenatura riparata, tra Santa Teresa e Palau. Il gommone in esclusiva ti aspetta qui, per un tour privato o per la Corsica.",
    punti: [
      "Comodo se sei in vacanza tra Santa Teresa e Palau, nei villaggi e nelle case della zona.",
      "Uscendo dall'insenatura, le isole più vicine sono quelle del nord dell'arcipelago: Spargi, Budelli, Razzoli e Santa Maria.",
    ],
  },
  'porto-rafael': {
    intro: "il borgo di Palau nato alla fine degli anni Cinquanta, con la piazzetta sul mare, di fronte all'arcipelago. Si sale a bordo al pontile dello Yacht Club.",
    punti: [
      "Imbarco al pontile dello Yacht Club di Porto Rafael.",
      "Se hai una villa o una casa tra Porto Rafael e Punta Sardegna, l'imbarco è vicino a te.",
    ],
  },
  'cala-capra': {
    intro: "la marina privata dell'Hotel Capo d'Orso, a Palau, affacciata sull'arcipelago e sulla Costa Smeralda.",
    punti: [
      "Comodo se soggiorni all'Hotel Capo d'Orso o nella zona di Capo d'Orso.",
      "Poco lontano c'è la Roccia dell'Orso, il masso di granito a forma di orso che dà il nome al capo.",
    ],
  },
  'portu-mannu': {
    intro: "nel comune di Palau. Il gommone in esclusiva parte da qui per un tour privato nell'arcipelago o per la giornata in Corsica.",
    punti: [
      "Comodo se dormi nei dintorni di Palau e preferisci non arrivare fino al porto del paese.",
      "Gli stessi programmi in esclusiva di tutti i nostri porti: la giornata intera nell'arcipelago, la Corsica e il Sunset al tramonto.",
    ],
  },
  'le-saline': {
    intro: "nel comune di Palau: si sale a bordo ai suoi pontili. Da qui parte il gommone in esclusiva, per un tour privato o per la Corsica.",
    punti: [
      "Comodo se hai la casa o l'albergo vicino ai pontili Le Saline.",
      "Nessun traghetto e nessun trasferimento a La Maddalena: sali a bordo vicino a dove dormi.",
    ],
  },
  'poltu-quatu': {
    intro: "il piccolo borgo sul mare del comune di Arzachena, in un'insenatura stretta tra rocce di granito rosa, di fronte all'arcipelago. Da qui parte il gommone in esclusiva, per un tour privato o per la Corsica.",
    punti: [
      "La marina dell'Orso guarda verso Caprera e le altre isole del Parco: appena fuori dall'insenatura sei già nell'arcipelago.",
      "Comodo se soggiorni a Poltu Quatu o tra Palau e Baja Sardinia: niente auto fino a Palau e niente traghetto.",
    ],
  },
  'baja-sardinia': {
    intro: "in Costa Smeralda, nel comune di Arzachena. Il gommone in esclusiva attraversa il mare verso Caprera e le altre isole del Parco.",
    punti: [
      "Comodo se soggiorni negli hotel e nei residence di Baja Sardinia o della costa vicina.",
      "Dalla Costa Smeralda si arriva nell'arcipelago senza passare da Palau: niente auto e niente parcheggio da cercare.",
    ],
  },
  'liscia-di-vacca': {
    intro: "in Costa Smeralda, tra Baja Sardinia e Porto Cervo. Il gommone in esclusiva ti porta nell'arcipelago o in Corsica.",
    punti: [
      "Comodo se hai una villa o soggiorni negli hotel tra Liscia di Vacca e Porto Cervo.",
      "L'itinerario lo decidi con lo skipper: Caprera, Santo Stefano, Spargi o le isole del nord, meteo permettendo.",
    ],
  },
  'porto-cervo': {
    intro: "il cuore della Costa Smeralda, nato nei primi anni Sessanta attorno alla sua marina. Da qui il gommone in esclusiva parte verso l'arcipelago o la Corsica.",
    punti: [
      "Per chi è in vacanza a Porto Cervo o nei dintorni: niente auto fino a Palau o a La Maddalena.",
      "Dalla Costa Smeralda verso Caprera, Santo Stefano e le altre isole del Parco: l'itinerario lo decidi con lo skipper.",
    ],
  },
};

// Foto delle pagine dei porti (28 dicembre 2026): 1 il porto, 2 un luogo del posto, 3 il gommone in esclusiva.
// Il file src/assets/foto/porti/<id>-<n>.jpg, quando c'è, prende il posto della foto di riserva (presa dalle escursioni in esclusiva).
// Qui solo i percorsi: le foto le cerca la pagina (Imbarco.astro), perché questo file lo usano anche le funzioni del server.
// Testi alternativi delle foto date da Remo il 28 dicembre 2026, scritti su quello che si vede negli scatti.
const scatti = {
  'santa-teresa': ['Una spiaggia di sabbia bianca con l\'acqua turchese a Santa Teresa Gallura', 'Le rocce di granito di Capo Testa e una caletta di acqua trasparente'],
  'porto-pozzo': ['Scogli di granito e acqua trasparente sulla costa di Porto Pozzo', "L'insenatura di Porto Pozzo con i pontili, vista dall'alto"],
  'porto-rafael': ['La caletta di Porto Rafael con i pontili e le case tra il granito', 'La piazzetta di Porto Rafael sul mare, con i tavolini all\'ombra'],
  'cala-capra': ['La marina di Cala Capra con i pontili e le barche sul mare turchese', "La Roccia dell'Orso, il masso di granito a forma di orso sopra Palau"],
  'portu-mannu': ['Un lungo pontile su una baia turchese, con le case tra la macchia', 'Palau dall\'alto, con una spiaggia e le isole dell\'arcipelago'],
  'le-saline': ['Un pontile di legno sul mare calmo, con barche a vela all\'ancora', 'Il faro bianco e verde tra le rocce di granito, a Palau'],
  'poltu-quatu': ["La marina di Poltu Quatu nell'insenatura tra le rocce di granito", "Il borgo di Poltu Quatu con le case sulla collina sopra il porto", "Le case bianche del borgo a terrazze, tra le bouganville e il granito"],
  'baja-sardinia': ['Il porticciolo con le barche e il mare dell\'arcipelago sullo sfondo', 'La spiaggia di Baja Sardinia con l\'acqua turchese e le barche in rada'],
  'liscia-di-vacca': ['Una spiaggia con i pontili sul mare turchese e le case tra il verde', 'Un gommone ancorato in una caletta tra le rocce di granito'],
  'porto-cervo': ['La marina di Porto Cervo dall\'alto, con le barche a vela e gli yacht ormeggiati', 'Il borgo di Porto Cervo e il porto con gli yacht, dall\'alto'],
};
// Foto di riserva, diverse da una pagina all'altra: [cartella/file, slug dell'escursione, indice della galleria (-1 = copertina)].
export const riserve = [
  ['tour-privato/copertina', 'tour-privato', -1], ['corsica/galleria-2', 'corsica', 1], ['tour-privato/galleria-3', 'tour-privato', 2],
  ['tour-privato/galleria-2', 'tour-privato', 1], ['corsica/galleria-3', 'corsica', 2], ['tour-privato/galleria-1', 'tour-privato', 0],
  ['corsica/copertina', 'corsica', -1], ['tramonto/galleria-4', 'tramonto', 3], ['tour-privato/galleria-5', 'tour-privato', 4],
];
const notaDi = (slug, i) => { const e = escursioni.find((x) => x.slug === slug); return i < 0 ? e.foto.copertina : e.foto.galleria[i]; };
function fotoPorto(id, n) {
  const k = portiEsclusive.findIndex((x) => x.id === id);
  const [file, slug, i] = riserve[(k * 3 + n - 1) % riserve.length];
  return {
    porto: { percorso: `porti/${id}-${n}`, nota: scatti[id][n - 1] ?? 'Il gommone in esclusiva nell\'arcipelago' },
    riserva: { percorso: file, nota: notaDi(slug, i) },
  };
}

const pagineEsclusive = portiEsclusive.map((x) => {
  const t = testiPorti[x.id];
  return {
    id: x.id,
    soloEsclusive: true,
    imbarco: x.nome, // valore del modulo WhatsApp
    href: `/escursioni-la-maddalena-da-${x.id}/`,
    titoloSeo: `Escursione all'arcipelago della Maddalena da ${x.nome}`,
    titoloPagina: `Escursione all'arcipelago della Maddalena con partenza da ${x.nome}`,
    titoloElenco: `In esclusiva da ${x.nome}: orari e prezzi`,
    titoloDomande: `Partire da ${x.nome}: le domande`,
    titoloRichiesta: `Parti da ${x.nome}: scegli la data`,
    briciola: `Da ${x.nome}`,
    descrizioneSeo: `Escursione all'arcipelago della Maddalena con partenza da ${x.nome}: gommone in esclusiva con skipper per la giornata intera o la Corsica. Da ${cifra(prezzoEsclusiva)} € a gommone.`,
    breve: `Tour privato e Corsica con partenza da ${x.nome}.`,
    intro: `Escursione in gommone con skipper all'arcipelago della Maddalena con partenza da ${x.nome}, ${t.intro}`,
    perche: {
      titolo: `Perché partire da ${x.nome}`,
      punti: [
        ...t.punti,
        `Orari flessibili: il punto esatto d'imbarco e l'ora li concordiamo con te. Ritrovo ${anticipoDi(x.id)} minuti prima della partenza.`,
        'Il prezzo è lo stesso da tutti i nostri porti: cambia solo il carburante, che è a parte.',
      ],
    },
    molo: { nome: x.nome, molo: `a ${x.nome}, nel punto che concordiamo con te`, ritrovo: '', mappa: '' },
    ritrovoTesto: `Ritrovo ${anticipoDi(x.id)} minuti prima della partenza concordata`,
    escursioni: esclusiveDa(x.id),
    nota: `Da ${x.nome} partono solo le escursioni in esclusiva: tour privato di una giornata, Corsica e Sunset in esclusiva. Gli orari sono flessibili e il carburante è a parte.`,
    // Domande sul porto, con le parole delle ricerche ("escursione arcipelago della Maddalena da ...").
    domandeExtra: [
      {
        domanda: `Si può fare un'escursione all'arcipelago della Maddalena partendo da ${x.nome}?`,
        risposta: `Sì, in esclusiva: tour privato di una giornata, Corsica e Sunset in esclusiva, con gommone e skipper. Il punto d'imbarco a ${x.nome} e l'orario li concordiamo con te. Il prezzo è lo stesso di tutti i nostri porti: cambia solo il carburante, che è a parte.`,
      },
      {
        domanda: `Da ${x.nome} ci sono anche le uscite di gruppo?`,
        risposta: `No: da ${x.nome} partono solo le escursioni in esclusiva. Le uscite di gruppo (Tour delle 7 isole, mezza giornata, Sunset) partono da La Maddalena, Palau e Cannigione.`,
      },
    ],
    faq: ['porti', 'prezzi', 'pagare', 'cancellare', 'maestrale', 'bambini'],
    foto: [1, 2, 3].map((n) => fotoPorto(x.id, n)),
  };
});

pagineImbarco.push(...pagineEsclusive);

// Noleggio gommone con skipper, una pagina per porto (29 dicembre 2026): testi in noleggio-testi.js.
pagineImbarco.push(...pagineNoleggioIn(noleggioTesti.it, sito));
// Pagine di approfondimento (29 dicembre 2026): Spiaggia Rosa, Caprera, prezzi, da Olbia. Testi in approfondimenti-testi.js.
pagineImbarco.push(...pagineApprofondimentoIn(approfondimentiTesti.it, escursioni, sito));
