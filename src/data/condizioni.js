// Condizioni di prenotazione: un'unica fonte per la pagina /condizioni/ e per l'email di conferma.
// La legge chiede di mandare al cliente, dopo l'acquisto, la conferma con tutte le condizioni su un
// "supporto durevole" (art. 51, comma 7, del Codice del consumo): l'email la contiene per intero.
//
// Ogni paragrafo è una lista di pezzi: testo, oppure { manca: 'etichetta' } per un dato non ancora fornito
// (sul sito diventa un segnaposto rosa, nell'email "[etichetta]"). Si compila in sito.js e prenotazioni.js.
//
// Controllate sulle norme l'8 novembre 2026: Codice del consumo (artt. 33, 49, 51, 59, 62, 66-bis),
// D.Lgs. 70/2003 (artt. 7, 12, 13). Ricontrollate il 16 novembre 2026 sulle norme UE in vigore (direttiva 2011/83/UE
// con le modifiche 2023/2673 e 2024/825, regolamento 2024/3228 che ha chiuso la piattaforma ODR, GDPR) e sul sito
// in modalità WhatsApp. Non sono un parere legale.
//
// Con la prenotazione online spenta (regole.attive = false) le condizioni descrivono la prenotazione su WhatsApp
// con link di pagamento; buoni regalo e lista d'attesa spariscono, come nel resto del sito.

import { sito } from './sito.js';
import { escursioni } from './escursioni.js';
import {
  regole, offerte, gommoni, postiMassimi, testoChiusuraOnline, testoDopoChiusura, CARBURANTE_MANCA,
} from './prenotazioni.js';
import { pacchetti } from './lingua.js';
import { testiPrenotaDi } from './prenota-testi.js';
import { linguaValida, percorsoDi } from './percorsi.js';
import { condizioniTradotte } from './condizioni-lingue.js';

const { azienda, contatti } = sito;
const v = (valore, etichetta) => (valore === undefined || valore === null || String(valore).trim() === '' ? { manca: etichetta } : String(valore));

// Elenco all'italiana ("A, B e C"); negli elenchi si usa il nome breve, se c'è (es. "Sunset").
const elenco = (n) => (n.length > 1 ? `${n.slice(0, -1).join(', ')} e ${n.at(-1)}` : n[0] ?? '');
const nome = (e) => e.nomeBreve ?? e.titolo;
const nomiDa = (imbarco) => elenco(escursioni.filter((e) => offerte[e.slug]?.imbarchi.includes(imbarco)).map(nome));
const nomi = (tipo) => elenco(escursioni.filter((e) => offerte[e.slug]?.tipo === tipo).map(nome));
const postiSunset = offerte.tramonto?.postiMax;
const minimo = Math.min(...Object.values(offerte).filter((o) => o.tipo === 'gruppo').map((o) => o.minimo));
const piuPiccolo = Math.min(...gommoni.map((g) => g.posti));
const { bambiniFinoA } = regole.eta;

// Chi organizza (Remo, 4 dicembre 2026): i dati dell'azienda arrivano a gennaio. Finché mancano non si mostrano
// segnaposto: si scrive il nome del sito e solo i dati già inseriti in `sito.azienda`.
const pezziAzienda = {
  it: { da: 'Le escursioni sono organizzate da ', sede: ', con sede in ', piva: ', P. IVA ', rea: ', iscrizione REA ' },
  en: { da: 'The tours are organised by ', sede: ', registered office ', piva: ', VAT number ', rea: ', REA registration ' },
  es: { da: 'Las excursiones las organiza ', sede: ', con sede en ', piva: ', NIF-IVA ', rea: ', inscripción REA ' },
  fr: { da: 'Les excursions sont organisées par ', sede: ', dont le siège est à ', piva: ', n° TVA ', rea: ', inscription REA ' },
  de: { da: 'Die Ausflüge werden veranstaltet von ', sede: ', Sitz ', piva: ', USt-IdNr. ', rea: ', REA-Eintragung ' },
};
const pieno = (x) => (x ?? '').toString().trim();
function organizzatore(lingua) {
  const t = pezziAzienda[lingua];
  let frase = t.da + (pieno(azienda.ragioneSociale) || sito.nome);
  if (pieno(azienda.indirizzo)) frase += t.sede + pieno(azienda.indirizzo);
  if (pieno(azienda.partitaIva)) frase += t.piva + pieno(azienda.partitaIva);
  if (pieno(azienda.rea)) frase += t.rea + pieno(azienda.rea);
  return [frase + '.'];
}

export const aggiornamento = '16 novembre 2026';
const online = regole.attive;

export const condizioni = [
  {
    titolo: 'Chi organizza',
    paragrafi: [
      organizzatore('it'),
      ['Contatti: WhatsApp e telefono ', v(contatti.telefonoVisibile, 'numero'), ', email ', v(contatti.email, 'email'), '.'],
    ],
  },
  {
    titolo: 'Le escursioni',
    punti: [
      [`Uscite di gruppo (${nomi('gruppo')}): prenoti i posti per le persone del tuo gruppo, a bordo con altri ospiti, fino a ${postiMassimi} persone sul gommone${postiSunset ? ` (${postiSunset} al Sunset)` : ''}.`],
      [`In esclusiva (${nomi('esclusiva')}): il gommone è in esclusiva per il tuo gruppo, fino a ${postiMassimi} persone. In base a quante siete vi assegniamo il gommone da ${piuPiccolo} posti o uno da ${postiMassimi}. Il prezzo è per gommone, non a persona.`],
      [`Partenza da La Maddalena, Palau o Cannigione. Da Cannigione parte un gommone dedicato, solo per ${nomiDa('cannigione')}.`],
      ["Con te c'è sempre lo skipper: non noleggiamo gommoni senza skipper."],
      ['Orari, programma e cosa è compreso sono nella pagina di ogni escursione e nel riepilogo prima di pagare.'],
    ],
  },
  online ? {
    titolo: 'Come si prenota online',
    punti: [
      ["Scegli escursione, giorno, orario, numero di persone e punto d'imbarco, poi inserisci nome, email e telefono."],
      ['Prima di pagare vedi il riepilogo con il totale: puoi correggere ogni scelta tornando ai passi precedenti.'],
      [`Spunta la casella delle condizioni e scegli come pagare. Mentre paghi, i posti restano tenuti per te per ${regole.minutiPerPagare} minuti.`],
      ["La prenotazione è confermata quando il pagamento va a buon fine: vedi subito il codice di prenotazione e ricevi un'email con il riepilogo e una copia di queste condizioni. Conserva il codice: ti serve all'imbarco."],
      [`${testoChiusuraOnline} ${testoDopoChiusura}`],
      ["Il contratto si conclude in italiano. Conserviamo la tua prenotazione: puoi rivederla dal link nell'email di conferma, che è anche il tuo biglietto con il codice QR da mostrare all'imbarco."],
      ["Se prenoti al telefono o su WhatsApp possiamo mandarti un link per pagare online: i posti restano tenuti fino all'ora scritta nel link, poi tornano disponibili."],
      ["Se il giorno che vuoi è pieno puoi entrare in lista d'attesa: se si libera un posto ti avvisiamo per email, ma il posto non è riservato finché non prenoti e paghi."],
    ],
  } : {
    titolo: 'Come si prenota',
    punti: [
      ["Scrivici su WhatsApp, chiamaci o mandaci un'email (anche dalla pagina Richiesta del sito) con escursione, giorno, numero di persone e punto d'imbarco."],
      ["Ti rispondiamo con la disponibilità, il prezzo totale e l'orario di ritrovo. Se ti va bene, ti mandiamo un link per pagare online: nella pagina del link vedi il riepilogo con il totale prima di pagare."],
      ["I posti restano tenuti per te fino all'ora scritta nel link, poi tornano disponibili."],
      ["La prenotazione è confermata, e il contratto è concluso, quando il pagamento va a buon fine. Ti mandiamo la conferma con il codice di prenotazione e una copia di queste condizioni, da conservare. Il codice ti serve all'imbarco."],
      ['Il contratto si conclude in italiano.'],
    ],
  },
  {
    titolo: 'Prezzi e pagamento',
    punti: [
      [online
        ? "I prezzi sono in euro e comprendono l'IVA. Cambiano in base al periodo: quello della tua data lo vedi nel calendario e nel riepilogo."
        : "I prezzi sono in euro e comprendono l'IVA. Cambiano in base al periodo: quello della tua data te lo diciamo con la disponibilità e lo vedi nel riepilogo del link, prima di pagare."],
      [online
        ? 'Si paga tutto al momento della prenotazione, con carta (tramite SumUp) o con PayPal, sulle loro pagine sicure. Non ci sono costi in più per il metodo di pagamento.'
        : 'Si paga tutto con il link che ti mandiamo, con carta (tramite SumUp) o con PayPal, sulle loro pagine sicure. Non ci sono costi in più per il metodo di pagamento.'],
      [`Fino a ${bambiniFinoA} anni c'è il prezzo ridotto.`],
      ['Nelle escursioni in esclusiva il carburante non è compreso nel prezzo e si paga a parte: ', v(regole.carburante, CARBURANTE_MANCA), '.'],
      ['Il ticket del Parco Nazionale è compreso nel prezzo.'],
      ['Possono esserci promozioni (per esempio per chi prenota prima o per i gruppi) e prezzi diversi nel weekend: le vedi nel riepilogo prima di pagare. Promozioni e codici sconto non si sommano: vale quello che conviene di più.'],
      online && ['Puoi aggiungere degli extra a pagamento, quando ci sono: il prezzo è nel riepilogo e si paga insieme alla prenotazione.'],
    ],
  },
  {
    titolo: 'Numero minimo nelle uscite di gruppo',
    paragrafi: [
      [`Le uscite di gruppo partono con almeno ${minimo} persone paganti. Se la sera prima il minimo non è raggiunto ti avvisiamo e scegli tu: un'altra data, un'altra escursione o il rimborso completo.`],
    ],
  },
  {
    titolo: 'Se annulli tu',
    punti: [
      [online
        ? `Fino a ${regole.cancellazioneGratisOre} ore prima della partenza: rimborso completo. Puoi annullare da solo dalla pagina della prenotazione (il link è nell'email di conferma): il rimborso parte subito, in automatico. Oppure scrivici su WhatsApp o per email con il codice di prenotazione.`
        : `Fino a ${regole.cancellazioneGratisOre} ore prima della partenza: rimborso completo. Scrivici su WhatsApp o per email con il codice di prenotazione: il rimborso arriva sullo stesso metodo con cui hai pagato.`],
      ["Dopo, o se non ti presenti all'imbarco, l'importo non è rimborsabile."],
      ['Per le escursioni prenotate per una data precisa la legge non prevede il diritto di recesso di 14 giorni (art. 59, comma 1, lettera n, del Codice del consumo): valgono le regole qui sopra.'],
      ['Il rimborso arriva sullo stesso metodo con cui hai pagato.' + (online ? ' La parte pagata con un buono regalo torna sul buono.' : '')],
    ],
  },
  {
    titolo: 'Maltempo e se annulliamo noi',
    paragrafi: [
      ["La sicurezza viene prima di tutto: è lo skipper a decidere se e dove si può navigare. L'itinerario può cambiare in base a vento e mare, scegliendo le cale più riparate."],
      ["Se mare o vento non permettono di uscire, o se dobbiamo annullare per un altro motivo (per esempio un guasto), scegli tu: rimborso completo o un'altra data. Ti mandiamo un link: scegli il giorno e l'orario tra quelli con posti liberi, allo stesso prezzo che hai pagato, oppure il rimborso, che parte in automatico."],
      ['Per proteggerla, alla Spiaggia Rosa di Budelli il Parco vieta sbarco e bagno: si ammira dal mare.'],
    ],
  },
  {
    titolo: 'Corsica',
    paragrafi: [
      ["Si entra in Francia: ogni partecipante, bambini compresi, deve avere un documento valido per l'espatrio (carta d'identità valida per l'espatrio o passaporto). Chi non ce l'ha non può imbarcarsi, e questo non dà diritto a rimborsi."],
    ],
  },
  {
    titolo: 'A bordo',
    punti: [
      [`Il ritrovo al molo è ${regole.anticipoRitrovo.maddalena} minuti prima della partenza da quel molo. Nelle uscite di gruppo da Palau si parte mezz'ora dopo La Maddalena: per il mattino ritrovo alle ${sito.imbarchi.maddalena.ritrovo} a La Maddalena e alle ${sito.imbarchi.palau.ritrovo} a Palau. Ti confermiamo l'orario con un messaggio prima dell'uscita. L'uscita non può aspettare chi arriva in ritardo.`],
      ["Segui le indicazioni dello skipper, che è responsabile della sicurezza a bordo."],
      ['I minori partecipano accompagnati da un adulto.'],
      ['Gli animali non sono ammessi a bordo.'],
      ['I bambini sono benvenuti a qualsiasi età. I giubbotti di salvataggio a bordo sono in taglia da adulto: per i bambini puoi portare il loro.'],
    ],
  },
  {
    titolo: 'Strutture partner e altre piattaforme',
    paragrafi: [
      ['Se prenoti tramite il tuo hotel o la tua struttura, o dal loro link, il contratto è con noi e valgono queste condizioni. La struttura riceve da noi una provvigione: per te il prezzo non cambia.'],
      ["Se hai prenotato su un'altra piattaforma (per esempio GetYourGuide o Viator), per pagamento e cancellazione valgono le condizioni di quella piattaforma."],
    ],
  },
  online && {
    titolo: 'Buoni regalo',
    punti: [
      [`Il buono regalo vale ${regole.buoni.validitaMesi} mesi dall'acquisto, su tutte le escursioni prenotabili online. La data di scadenza è scritta sul buono.`],
      ["Si usa scrivendo il codice nel riepilogo della prenotazione. Se l'escursione costa di più, la differenza si paga con carta o PayPal; se costa meno, quello che avanza resta sul buono per un'altra prenotazione."],
      ['Il buono non si converte in denaro. Se cambi idea prima di usarlo, entro 14 giorni dall\'acquisto puoi recedere senza dare spiegazioni (art. 52 del Codice del consumo): dalla pagina "Recedi dal contratto qui" del sito (indirizzo /recesso/), oppure scrivendoci. Annulliamo il buono, ti mandiamo la ricevuta per email e ti rimborsiamo per intero entro 14 giorni, sullo stesso metodo di pagamento.'],
      ['Se una prenotazione pagata con il buono viene annullata con diritto al rimborso, la parte del buono torna sul buono.'],
    ],
  },
  {
    titolo: 'Reclami, legge e giudice competente',
    paragrafi: [
      ['Per qualsiasi problema scrivici a ', v(contatti.email, 'email'), ' o su WhatsApp ', v(contatti.telefonoVisibile, 'numero'), ': rispondiamo il prima possibile.'],
      ['Il contratto è regolato dalla legge italiana. Se prenoti come consumatore restano valide le tutele più favorevoli della legge del Paese in cui vivi, e per eventuali cause è competente il giudice del luogo in cui risiedi.'],
    ],
  },
];

// Sezioni e punti che valgono solo con la prenotazione online accesa sono "false" quando è spenta: si tolgono qui.
for (let i = condizioni.length - 1; i >= 0; i--) {
  if (!condizioni[i]) condizioni.splice(i, 1);
  else if (condizioni[i].punti) condizioni[i].punti = condizioni[i].punti.filter(Boolean);
}

// ---------- Le altre lingue (23 novembre 2026) ----------
// Traduzioni in src/data/condizioni-lingue.js, con gli stessi dati dell'italiano. L'italiano resta il testo che vale.
const congiunzione = { en: 'and', es: 'y', fr: 'et', de: 'und' };
const etichettaAggiornamento = { it: 'Ultimo aggiornamento', en: 'Last updated', es: 'Última actualización', fr: 'Dernière mise à jour', de: 'Letzte Aktualisierung' };
const dataAggiornamento = '2026-11-16'; // la stessa di "aggiornamento" qui sopra

function datiPer(lingua) {
  const L = pacchetti[lingua];
  const T = testiPrenotaDi(lingua);
  const elencoIn = (n) => (n.length > 1 ? `${n.slice(0, -1).join(', ')} ${congiunzione[lingua]} ${n.at(-1)}` : n[0] ?? '');
  const nomeIn = (slug) => { const e = L.trovaEscursione(slug); return e?.nomeBreve ?? e?.titolo ?? slug; };
  const nomiTipo = (tipo) => elencoIn(escursioni.filter((e) => offerte[e.slug]?.tipo === tipo).map((e) => nomeIn(e.slug)));
  const valori = { ragioneSociale: azienda.ragioneSociale, indirizzo: azienda.indirizzo, partitaIva: azienda.partitaIva, rea: azienda.rea, telefono: contatti.telefonoVisibile, email: contatti.email };
  return {
    online,
    v: (campo, etichetta) => v(valori[campo], etichetta),
    organizzatore: organizzatore(lingua),
    nomiGruppo: nomiTipo('gruppo'),
    nomiEsclusiva: nomiTipo('esclusiva'),
    nomiCannigione: elencoIn(escursioni.filter((e) => offerte[e.slug]?.imbarchi.includes('cannigione')).map((e) => nomeIn(e.slug))),
    postiMassimi, postiSunset, piuPiccolo, minimo, bambiniFinoA,
    minutiPerPagare: regole.minutiPerPagare,
    ore: regole.cancellazioneGratisOre,
    anticipo: regole.anticipoRitrovo.maddalena,
    ritrovoMaddalena: sito.imbarchi.maddalena.ritrovo,
    ritrovoPalau: sito.imbarchi.palau.ritrovo,
    chiusura: T.pagina.chiusura(regole.chiusuraOnline.ora),
    dopoChiusura: `${T.pagina.dopo(postiMassimi)} ${T.pagina.scrivici}.`,
    carburante: v(L.sito.carburante, CARBURANTE_MANCA),
    validitaMesi: regole.buoni.validitaMesi,
    recesso: percorsoDi(lingua, 'recesso'),
  };
}

// Le condizioni nella lingua chiesta (italiano se non c'è la traduzione).
export function condizioniDi(lingua = 'it') {
  const l = linguaValida(lingua);
  if (l === 'it' || !condizioniTradotte[l]) return condizioni;
  return condizioniTradotte[l](datiPer(l)).filter(Boolean).map((s) => (s.punti ? { ...s, punti: s.punti.filter(Boolean) } : s));
}

// Data dell'ultimo aggiornamento nella lingua chiesta.
export const aggiornamentoDi = (lingua = 'it') => {
  const l = linguaValida(lingua);
  return l === 'it' ? aggiornamento : new Intl.DateTimeFormat(testiPrenotaDi(l).locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${dataAggiornamento}T12:00:00Z`));
};
export const etichettaAggiornamentoDi = (lingua = 'it') => etichettaAggiornamento[linguaValida(lingua)];

// Versione in testo semplice, per l'email di conferma e per il file /condizioni.txt (da mandare su WhatsApp).
const riga = (pezzi) => pezzi.map((x) => (typeof x === 'string' ? x : `[${x.manca}]`)).join('');
export function condizioniInTesto(lingua = 'it') {
  return condizioniDi(lingua)
    .map((s) => [s.titolo.toUpperCase(), ...(s.paragrafi ?? []).map(riga), ...(s.punti ?? []).map((p) => `- ${riga(p)}`)].join('\n'))
    .join('\n\n') + `\n\n${etichettaAggiornamentoDi(lingua)}: ${aggiornamentoDi(lingua)}`;
}
