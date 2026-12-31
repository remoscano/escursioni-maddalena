// Blog (Remo, 30 dicembre 2026): i 9 pilastri del piano editoriale e i testi fissi delle pagine del blog.
// Per ora solo in italiano. Gli articoli stanno in src/content/blog/ (vedi src/content.config.ts).
export const pilastri = [
  { id: 'isole', nome: 'Isole e geografia', breve: "Le isole dell'Arcipelago, una per una" },
  { id: 'spiagge', nome: 'Spiagge e cale', breve: 'Cale, spiagge e quando andarci' },
  { id: 'mare', nome: 'Mare e barche', breve: 'Gommone, snorkeling, vela e sicurezza in mare' },
  { id: 'parco', nome: 'Parco e natura', breve: 'Il Parco Nazionale, la Posidonia e gli animali' },
  { id: 'storia', nome: 'Storia e Garibaldi', breve: 'Garibaldi, fortezze, fari e Marina' },
  { id: 'cultura', nome: 'Cultura e vita locale', breve: "Feste, dialetto e vita sull'isola" },
  { id: 'cibo', nome: 'Cibo e sapori', breve: 'Piatti tipici, dolci e prodotti della Gallura' },
  { id: 'trekking', nome: 'Trekking e fuori stagione', breve: "Sentieri, bici e l'Arcipelago fuori stagione" },
  { id: 'pratiche', nome: 'Guide pratiche', breve: 'Come arrivare, dove dormire, quanto costa' },
];
export const idPilastri = pilastri.map((p) => p.id);
export const pilastroDi = (id) => pilastri.find((p) => p.id === id);

export const testiBlog = {
  titoloSeo: "Blog sull'Arcipelago di La Maddalena: guide e consigli",
  descrizione: "Guide pratiche sull'Arcipelago di La Maddalena: isole, cale, Parco Nazionale, storia, come arrivare e cosa sapere prima di partire.",
  occhiello: 'Blog',
  titolo: "Guide all'Arcipelago di La Maddalena",
  intro: "Isole, cale, regole del Parco, storia e consigli pratici, scritti da chi è in mare tutti i giorni. Ogni dato ha la sua fonte e la data in cui l'abbiamo controllato.",
  vuoto: 'I primi articoli arrivano a gennaio 2027. Intanto trovi le risposte più chieste nelle domande frequenti.',
  tutti: 'Tutti',
  categoriaSeo: (nome) => `${nome}: guide all'Arcipelago di La Maddalena`,
  categoriaDescrizione: (nome, breve) => `${breve}: gli articoli del blog di Escursioni La Maddalena su ${nome.toLowerCase()} nell'Arcipelago di La Maddalena.`,
  pubblicato: 'Pubblicato il',
  aggiornato: 'Aggiornato il',
  inBreve: 'In breve',
  domande: 'Domande frequenti',
  fonti: 'Fonti',
  verificato: 'verificato il',
  correlati: 'Leggi anche',
  autore: 'Redazione Escursioni La Maddalena',
  autoreChi: 'Organizziamo escursioni in gommone con skipper nell\'Arcipelago di La Maddalena, con partenza da La Maddalena, Palau e Cannigione.',
  categorie: 'Argomenti',
};

// Articoli da mostrare: non bozze e con data di pubblicazione già arrivata (al momento della costruzione del sito).
export const pubblicati = (articoli) => articoli
  .filter((a) => !a.data.bozza && a.data.pubblicato <= new Date())
  .sort((a, b) => b.data.pubblicato - a.data.pubblicato);

export const dataIt = (d) => new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Rome' }).format(d);

// Foto della pagina Blog (Remo, 30 dicembre 2026), file in src/assets/foto/blog/. Usabili anche come immagine degli articoli.
// `credito`: autore e licenza come chiesti dalla licenza (CC BY-SA vuole il nome dell'autore e la licenza accanto alla foto).
// Vuoto = da chiedere a Remo prima di pubblicare.
export const fotoBlog = [
  { file: 'porto-la-maddalena', alt: 'Il porto di La Maddalena con barche, gommoni e le case colorate sul lungomare', credito: 'Foto: Gianni Careddu, CC BY-SA 3.0' },
  { file: 'cala-granito', alt: "Una cala di acqua turchese tra rocce di granito e macchia mediterranea nell'Arcipelago", credito: '' },
  { file: 'centro-storico', alt: 'Una via lastricata del centro storico, con case rosa, persiane verdi e scalini di granito', credito: '' },
  { file: 'spiaggia-macchia', alt: 'Spiaggia di sabbia chiara e scogli di granito, con sentieri tra la macchia', credito: '' },
];
