// Conti della stagione (scheda "Conti" della gestione, 8 dicembre 2026): categorie, IVA, commissioni e obiettivi.
import { canaliEsterni } from './prenotazioni.js';
// Importi in euro, IVA inclusa. Gli obiettivi qui sotto servono solo a riempire la prima volta la tabella `obiettivi`
// del database (migrazione 0008): dopo si cambiano dalla gestione, scheda Conti → Obiettivi.

// "comune" = spese di tutta l'attività, non di un gommone (marketing, commercialista, ufficio...).
export const COMUNE = 'comune';

// Categorie delle spese. "iva": se l'IVA pagata si può detrarre (di solito sì con fattura; no per stipendi,
// assicurazioni, tasse ed enti pubblici). Si può cambiare movimento per movimento.
export const categorieSpesa = [
  { id: 'comandanti', nome: 'Comandanti (stipendi, bonus, contributi)', iva: false },
  { id: 'carburante', nome: 'Carburante', iva: true },
  { id: 'bevande', nome: 'Bevande, cibo e aperitivi', iva: true },
  { id: 'manutenzione', nome: 'Manutenzione e rimessaggio', iva: true },
  { id: 'posto', nome: 'Posto barca', iva: true },
  { id: 'assicurazione', nome: 'Assicurazione', iva: false },
  { id: 'parco', nome: 'Parco e permessi', iva: false },
  { id: 'commissioni', nome: 'Commissioni (piattaforme, strutture, pagamenti)', iva: false },
  { id: 'marketing', nome: 'Marketing', iva: true },
  { id: 'commercialista', nome: 'Commercialista e consulenze', iva: true },
  { id: 'ufficio', nome: 'Ufficio prenotazioni', iva: false },
  { id: 'varie', nome: 'Imprevisti e varie', iva: true },
];

// Entrate scritte a mano (quelle delle prenotazioni del sistema entrano da sole).
export const categorieEntrata = [
  { id: 'escursione', nome: 'Escursione fuori dal sistema' },
  { id: 'carburante-esclusiva', nome: 'Carburante pagato dal cliente (esclusive)' },
  { id: 'extra', nome: 'Extra venduti a bordo' },
  { id: 'altro', nome: 'Altro incasso' },
];

export const aliquoteIva = [22, 10, 5, 4, 0];

// Commissioni dei canali di vendita: una percentuale per canale, sul totale delle prenotazioni di quel canale.
// Si cambiano dalla gestione (scheda Conti → Commissioni) e stanno nella tabella `commissioni` del database.
// Finché non si cambiano valgono queste: 25% per le piattaforme è solo un punto di partenza, da sostituire con la
// percentuale dei contratti veri. Le strutture partner hanno la loro provvigione già scritta in ogni prenotazione.
export const canaliSenzaCommissione = ['Telefono o WhatsApp', 'Al molo', 'Altro'];
export const canaliCommissione = [
  { id: 'sito', nome: 'Sito (pagamenti con carta o PayPal)' },
  ...canaliEsterni.map((c) => ({ id: c, nome: c })),
];
export const commissionePredefinita = (canale) => (canale === 'sito' || canaliSenzaCommissione.includes(canale) ? 0 : 25);

// I conti si fanno per stagione: la stagione 2027 va dal 1 novembre 2026 al 31 ottobre 2027, così le spese
// dell'inverno (rimessaggio, lavori, assicurazioni, marketing) contano per la stagione che stanno preparando.
export const periodoStagione = (anno) => ({ dal: `${anno - 1}-11-01`, al: `${anno}-10-31` });
export const stagioneDi = (data) => (Number(data.slice(5, 7)) >= 11 ? Number(data.slice(0, 4)) + 1 : Number(data.slice(0, 4)));
export const ordineMesi = [11, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Mesi della stagione (maggio–ottobre).
export const mesiStagione = [5, 6, 7, 8, 9, 10];
export const NOMI_MESI = ['', 'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];

export const nomeCategoria = (id) => categorieSpesa.find((c) => c.id === id)?.nome ?? categorieEntrata.find((c) => c.id === id)?.nome ?? id;
export const ivaDetraibile = (id) => categorieSpesa.find((c) => c.id === id)?.iva ?? false;

// IVA contenuta in un importo lordo (in centesimi) con una certa aliquota.
export const ivaDi = (lordo, aliquota) => (aliquota > 0 ? Math.round((lordo * aliquota) / (100 + aliquota)) : 0);

// Obiettivi 2027 dal "Business Plan Escursioni La Maddalena — Flotta 2027" (8 dicembre 2026). Ipotesi di Claude
// sul listino vero del sito: vanno corretti con i dati reali.
// ricavi: per mese da maggio a ottobre; spese: budget della stagione per categoria.
export const obiettiviIniziali = {
  anno: 2027,
  gommoni: {
    'gruppo-1': {
      ricavi: [10314, 23258, 39546, 43251, 28240, 6896], uscite: 161, passeggeri: 1457,
      spese: { comandanti: 31005, carburante: 19510, bevande: 5302, manutenzione: 7000, posto: 4200, assicurazione: 1800, parco: 800, commissioni: 20453 },
    },
    'gruppo-2': {
      ricavi: [9624, 20329, 32637, 37437, 24860, 6207], uscite: 139, passeggeri: 1253,
      spese: { comandanti: 28691, carburante: 19960, bevande: 4658, manutenzione: 7500, posto: 4500, assicurazione: 2000, parco: 800, commissioni: 17698 },
    },
    esclusiva: {
      ricavi: [5360, 11640, 22350, 27840, 15090, 2680], uscite: 75, passeggeri: 375,
      spese: { comandanti: 11908, carburante: 0, bevande: 5050, manutenzione: 8000, posto: 5500, assicurazione: 2500, parco: 800, commissioni: 11470 },
    },
    cannigione: {
      // Con Tour delle 7 isole e Corsica anche da Cannigione (8 dicembre 2026, migrazione 0010).
      ricavi: [8126, 21356, 40890, 45640, 22426, 4618], uscite: 164, passeggeri: 1490,
      spese: { comandanti: 29159, carburante: 15310, bevande: 5233, manutenzione: 5000, posto: 4200, assicurazione: 1600, parco: 800, commissioni: 19313 },
    },
    comune: {
      ricavi: [0, 0, 0, 0, 0, 0], uscite: 0, passeggeri: 0,
      spese: { marketing: 8000, commercialista: 4000, ufficio: 9000, varie: 3000 },
    },
  },
};
