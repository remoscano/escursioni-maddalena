// Blog (Remo, 30 dicembre 2026): i 9 pilastri del piano editoriale e i testi fissi delle pagine del blog, in 5 lingue.
// Gli articoli stanno in src/content/blog/ (vedi src/content.config.ts): ognuno ha la sua `lingua` (italiano se manca).
// Indirizzi: /blog/ (italiano), /en/blog/, /es/blog/, /fr/blog/, /de/blog/; articoli /<lingua>/blog/<indirizzo>/;
// argomenti /<lingua>/blog/<segmento>/<slug dell'argomento>/ (segmento e slug tradotti qui sotto).

// `foto`: foto del sito per gli articoli di quell'argomento senza una foto propria (percorso in src/assets/foto/).
// `escursione`: escursione proposta negli articoli di quell'argomento, se l'articolo non ne sceglie una.
export const pilastri = [
  { id: 'isole', foto: '7-isole/copertina', escursione: 'tour-7-isole' },
  { id: 'spiagge', foto: 'blog/cala-granito', escursione: 'mezza-giornata' },
  { id: 'mare', foto: 'tour-privato/copertina', escursione: 'tour-privato' },
  { id: 'parco', foto: 'mezza-giornata/copertina', escursione: 'tour-7-isole' },
  { id: 'storia', foto: 'blog/centro-storico', escursione: 'tour-7-isole' },
  { id: 'cultura', foto: 'blog/centro-storico', escursione: 'tour-7-isole' },
  { id: 'cibo', foto: 'pranzo/tavola', escursione: 'tramonto' },
  { id: 'trekking', foto: 'blog/spiaggia-macchia', escursione: 'mezza-giornata' },
  { id: 'pratiche', foto: 'home/apertura', escursione: 'tour-7-isole' },
];
export const idPilastri = pilastri.map((p) => p.id);
export const lingueBlog = ['it', 'en', 'es', 'fr', 'de'];

// Nome, frase breve e indirizzo di ogni argomento, per lingua.
const argomenti = {
  it: {
    isole: ['Isole e geografia', "Le isole dell'Arcipelago, una per una", 'isole'],
    spiagge: ['Spiagge e cale', 'Cale, spiagge e quando andarci', 'spiagge'],
    mare: ['Mare e barche', 'Gommone, snorkeling, vela e sicurezza in mare', 'mare'],
    parco: ['Parco e natura', 'Il Parco Nazionale, la Posidonia e gli animali', 'parco'],
    storia: ['Storia e Garibaldi', 'Garibaldi, fortezze, fari e Marina', 'storia'],
    cultura: ['Cultura e vita locale', "Feste, dialetto e vita sull'isola", 'cultura'],
    cibo: ['Cibo e sapori', 'Piatti tipici, dolci e prodotti della Gallura', 'cibo'],
    trekking: ['Trekking e fuori stagione', "Sentieri, bici e l'Arcipelago fuori stagione", 'trekking'],
    pratiche: ['Guide pratiche', 'Come arrivare, dove dormire, quanto costa', 'pratiche'],
  },
  en: {
    isole: ['Islands', 'The islands of the archipelago, one by one', 'islands'],
    spiagge: ['Beaches and coves', 'Coves, beaches and when to go', 'beaches'],
    mare: ['Sea and boats', 'RIBs, snorkelling, sailing and safety at sea', 'sea'],
    parco: ['Park and nature', 'The National Park, Posidonia and wildlife', 'nature'],
    storia: ['History and Garibaldi', 'Garibaldi, forts, lighthouses and the Navy', 'history'],
    cultura: ['Culture and local life', 'Festivals, dialect and island life', 'culture'],
    cibo: ['Food', 'Local dishes, sweets and Gallura produce', 'food'],
    trekking: ['Hiking and off season', 'Trails, cycling and the archipelago off season', 'hiking'],
    pratiche: ['Practical guides', 'Getting here, where to stay, what it costs', 'practical'],
  },
  es: {
    isole: ['Islas', 'Las islas del archipiélago, una a una', 'islas'],
    spiagge: ['Playas y calas', 'Calas, playas y cuándo ir', 'playas'],
    mare: ['Mar y barcos', 'Neumática, snorkel, vela y seguridad en el mar', 'mar'],
    parco: ['Parque y naturaleza', 'El Parque Nacional, la posidonia y los animales', 'naturaleza'],
    storia: ['Historia y Garibaldi', 'Garibaldi, fuertes, faros y la Marina', 'historia'],
    cultura: ['Cultura y vida local', 'Fiestas, dialecto y vida en la isla', 'cultura'],
    cibo: ['Gastronomía', 'Platos típicos, dulces y productos de Gallura', 'gastronomia'],
    trekking: ['Senderismo y temporada baja', 'Senderos, bici y el archipiélago fuera de temporada', 'senderismo'],
    pratiche: ['Guías prácticas', 'Cómo llegar, dónde dormir, cuánto cuesta', 'guias-practicas'],
  },
  fr: {
    isole: ['Îles', "Les îles de l'archipel, une par une", 'iles'],
    spiagge: ['Plages et criques', 'Criques, plages et quand y aller', 'plages'],
    mare: ['Mer et bateaux', 'Semi-rigide, snorkeling, voile et sécurité en mer', 'mer'],
    parco: ['Parc et nature', 'Le Parc national, la posidonie et la faune', 'nature'],
    storia: ['Histoire et Garibaldi', 'Garibaldi, forts, phares et Marine', 'histoire'],
    cultura: ['Culture et vie locale', "Fêtes, dialecte et vie sur l'île", 'culture'],
    cibo: ['Gastronomie', 'Plats typiques, douceurs et produits de Gallura', 'gastronomie'],
    trekking: ['Randonnée et hors saison', "Sentiers, vélo et l'archipel hors saison", 'randonnee'],
    pratiche: ['Guides pratiques', 'Venir, où dormir, combien ça coûte', 'guides-pratiques'],
  },
  de: {
    isole: ['Inseln', 'Die Inseln des Archipels, eine nach der anderen', 'inseln'],
    spiagge: ['Strände und Buchten', 'Buchten, Strände und die beste Zeit', 'straende'],
    mare: ['Meer und Boote', 'Schlauchboot, Schnorcheln, Segeln und Sicherheit', 'meer'],
    parco: ['Nationalpark und Natur', 'Der Nationalpark, Posidonia und Tierwelt', 'natur'],
    storia: ['Geschichte und Garibaldi', 'Garibaldi, Festungen, Leuchttürme und Marine', 'geschichte'],
    cultura: ['Kultur und Inselleben', 'Feste, Dialekt und Leben auf der Insel', 'kultur'],
    cibo: ['Essen', 'Typische Gerichte, Süßes und Produkte der Gallura', 'essen'],
    trekking: ['Wandern und Nebensaison', 'Wege, Radfahren und der Archipel in der Nebensaison', 'wandern'],
    pratiche: ['Praktische Tipps', 'Anreise, Unterkunft, Kosten', 'praktische-tipps'],
  },
};
const segmento = { it: 'categoria', en: 'category', es: 'categoria', fr: 'categorie', de: 'kategorie' };
const locale = { it: 'it-IT', en: 'en-GB', es: 'es-ES', fr: 'fr-FR', de: 'de-DE' };

export const pilastroDi = (id, lingua = 'it') => {
  const p = pilastri.find((x) => x.id === id);
  if (!p) return undefined;
  const [nome, breve, slug] = argomenti[lingua][id];
  return { ...p, nome, breve, slug };
};
export const pilastriIn = (lingua = 'it') => pilastri.map((p) => pilastroDi(p.id, lingua));

// Indirizzi del blog.
const radice = (lingua) => (lingua === 'it' ? '/blog/' : `/${lingua}/blog/`);
export const urlBlog = (lingua = 'it') => radice(lingua);
export const urlArticolo = (a) => `${radice(a.data.lingua)}${a.data.indirizzo}/`;
export const urlArgomento = (id, lingua = 'it') => `${radice(lingua)}${segmento[lingua]}/${argomenti[lingua][id][2]}/`;
export const segmentoArgomenti = segmento;

export const testiBlogIn = {
  it: {
    titoloSeo: "Blog sull'Arcipelago di La Maddalena: guide e consigli",
    descrizione: "Guide pratiche sull'Arcipelago di La Maddalena: isole, cale, Parco Nazionale, storia, come arrivare e cosa sapere prima di partire.",
    occhiello: 'Blog', titolo: "Guide all'Arcipelago di La Maddalena",
    intro: "Isole, cale, regole del Parco, storia e consigli pratici, scritti da chi è in mare tutti i giorni.",
    tutti: 'Tutti', categorie: 'Argomenti', altri: 'Altri articoli', leggi: "Leggi l'articolo",
    categoriaSeo: (nome) => `${nome}: guide all'Arcipelago di La Maddalena`,
    categoriaDescrizione: (nome, breve) => `${breve}: gli articoli del blog di Escursioni La Maddalena su ${nome.toLowerCase()} nell'Arcipelago di La Maddalena.`,
    aggiornato: 'Aggiornato il', inBreve: 'In breve', domande: 'Domande frequenti', fonti: 'Fonti', verificato: 'verificato il',
    correlati: 'Leggi anche', tuttiArticoli: 'Tutti gli articoli', precedente: 'Articolo precedente', successivo: 'Articolo successivo', vicini: 'Altri articoli',
    autore: 'Redazione Escursioni La Maddalena',
    autoreChi: "Organizziamo escursioni in gommone con skipper nell'Arcipelago di La Maddalena, con partenza da La Maddalena, Palau e Cannigione.",
    minuti: (n) => `${n} min di lettura`, indice: 'In questo articolo', seiQui: 'Sei qui', articoli: 'Articoli', foto: 'Foto', fotoRidotte: 'Foto ridimensionate.',
    ctaOcchiello: 'Vivilo dal mare', ctaTitolo: (t) => `Vieni con noi: ${t}`,
    ctaTesto: 'Gommone con skipper, partenza da La Maddalena, Palau o Cannigione. Scegli la data e scrivici: ti rispondiamo con disponibilità e orari.',
    ctaScopri: "Scopri l'escursione", ctaTutte: 'Tutte le escursioni',
  },
  en: {
    titoloSeo: 'La Maddalena Archipelago blog: guides and tips',
    descrizione: 'Practical guides to the La Maddalena Archipelago: islands, coves, the National Park, history, getting here and what to know before you go.',
    occhiello: 'Blog', titolo: 'Guides to the La Maddalena Archipelago',
    intro: 'Islands, coves, National Park rules, history and practical tips, written by people who are out at sea every day.',
    tutti: 'All', categorie: 'Topics', altri: 'More articles', leggi: 'Read the article',
    categoriaSeo: (nome) => `${nome}: La Maddalena Archipelago guides`,
    categoriaDescrizione: (nome, breve) => `${breve}: Escursioni La Maddalena blog articles about ${nome.toLowerCase()} in the La Maddalena Archipelago.`,
    aggiornato: 'Updated', inBreve: 'In short', domande: 'Frequently asked questions', fonti: 'Sources', verificato: 'checked on',
    correlati: 'Read next', tuttiArticoli: 'All articles', precedente: 'Previous article', successivo: 'Next article', vicini: 'More articles',
    autore: 'Escursioni La Maddalena editorial team',
    autoreChi: 'We run RIB tours with skipper in the La Maddalena Archipelago, departing from La Maddalena, Palau and Cannigione.',
    minuti: (n) => `${n} min read`, indice: 'In this article', seiQui: 'You are here', articoli: 'Articles', foto: 'Photos', fotoRidotte: 'Photos resized.',
    ctaOcchiello: 'See it from the sea', ctaTitolo: (t) => `Come with us: ${t}`,
    ctaTesto: 'RIB with skipper, departing from La Maddalena, Palau or Cannigione. Pick your date and message us: we reply with availability and times.',
    ctaScopri: 'See the tour', ctaTutte: 'All tours',
  },
  es: {
    titoloSeo: 'Blog del archipiélago de La Maddalena: guías y consejos',
    descrizione: 'Guías prácticas del archipiélago de La Maddalena: islas, calas, Parque Nacional, historia, cómo llegar y qué saber antes de ir.',
    occhiello: 'Blog', titolo: 'Guías del archipiélago de La Maddalena',
    intro: 'Islas, calas, normas del Parque, historia y consejos prácticos, escritos por quien está en el mar todos los días.',
    tutti: 'Todos', categorie: 'Temas', altri: 'Más artículos', leggi: 'Leer el artículo',
    categoriaSeo: (nome) => `${nome}: guías del archipiélago de La Maddalena`,
    categoriaDescrizione: (nome, breve) => `${breve}: artículos del blog de Escursioni La Maddalena sobre ${nome.toLowerCase()} en el archipiélago de La Maddalena.`,
    aggiornato: 'Actualizado el', inBreve: 'En breve', domande: 'Preguntas frecuentes', fonti: 'Fuentes', verificato: 'comprobado el',
    correlati: 'Lee también', tuttiArticoli: 'Todos los artículos', precedente: 'Artículo anterior', successivo: 'Artículo siguiente', vicini: 'Más artículos',
    autore: 'Redacción de Escursioni La Maddalena',
    autoreChi: 'Organizamos excursiones en neumática con patrón por el archipiélago de La Maddalena, con salida desde La Maddalena, Palau y Cannigione.',
    minuti: (n) => `${n} min de lectura`, indice: 'En este artículo', seiQui: 'Estás aquí', articoli: 'Artículos', foto: 'Fotos', fotoRidotte: 'Fotos redimensionadas.',
    ctaOcchiello: 'Vívelo desde el mar', ctaTitolo: (t) => `Ven con nosotros: ${t}`,
    ctaTesto: 'Neumática con patrón, salida desde La Maddalena, Palau o Cannigione. Elige la fecha y escríbenos: te respondemos con disponibilidad y horarios.',
    ctaScopri: 'Ver la excursión', ctaTutte: 'Todas las excursiones',
  },
  fr: {
    titoloSeo: "Blog sur l'archipel de La Maddalena : guides et conseils",
    descrizione: "Guides pratiques sur l'archipel de La Maddalena : îles, criques, Parc national, histoire, comment venir et ce qu'il faut savoir avant de partir.",
    occhiello: 'Blog', titolo: "Guides de l'archipel de La Maddalena",
    intro: "Îles, criques, règles du Parc, histoire et conseils pratiques, écrits par ceux qui sont en mer tous les jours.",
    tutti: 'Tous', categorie: 'Thèmes', altri: "Plus d'articles", leggi: "Lire l'article",
    categoriaSeo: (nome) => `${nome} : guides de l'archipel de La Maddalena`,
    categoriaDescrizione: (nome, breve) => `${breve} : les articles du blog d'Escursioni La Maddalena sur ${nome.toLowerCase()} dans l'archipel de La Maddalena.`,
    aggiornato: 'Mis à jour le', inBreve: 'En bref', domande: 'Questions fréquentes', fonti: 'Sources', verificato: 'vérifié le',
    correlati: 'À lire aussi', tuttiArticoli: 'Tous les articles', precedente: 'Article précédent', successivo: 'Article suivant', vicini: "Plus d'articles",
    autore: "La rédaction d'Escursioni La Maddalena",
    autoreChi: "Nous organisons des excursions en semi-rigide avec skipper dans l'archipel de La Maddalena, au départ de La Maddalena, Palau et Cannigione.",
    minuti: (n) => `${n} min de lecture`, indice: 'Dans cet article', seiQui: 'Vous êtes ici', articoli: 'Articles', foto: 'Photos', fotoRidotte: 'Photos redimensionnées.',
    ctaOcchiello: 'À vivre depuis la mer', ctaTitolo: (t) => `Venez avec nous : ${t}`,
    ctaTesto: 'Semi-rigide avec skipper, départ de La Maddalena, Palau ou Cannigione. Choisissez la date et écrivez-nous : nous répondons avec les disponibilités et les horaires.',
    ctaScopri: "Voir l'excursion", ctaTutte: 'Toutes les excursions',
  },
  de: {
    titoloSeo: 'Blog zum La-Maddalena-Archipel: Ratgeber und Tipps',
    descrizione: 'Praktische Ratgeber zum La-Maddalena-Archipel: Inseln, Buchten, Nationalpark, Geschichte, Anreise und was Sie vorher wissen sollten.',
    occhiello: 'Blog', titolo: 'Ratgeber zum La-Maddalena-Archipel',
    intro: 'Inseln, Buchten, Regeln des Nationalparks, Geschichte und praktische Tipps, geschrieben von Menschen, die jeden Tag auf dem Meer sind.',
    tutti: 'Alle', categorie: 'Themen', altri: 'Weitere Artikel', leggi: 'Artikel lesen',
    categoriaSeo: (nome) => `${nome}: Ratgeber zum La-Maddalena-Archipel`,
    categoriaDescrizione: (nome, breve) => `${breve}: Artikel aus dem Blog von Escursioni La Maddalena zum Thema ${nome} im La-Maddalena-Archipel.`,
    aggiornato: 'Aktualisiert am', inBreve: 'Kurz gesagt', domande: 'Häufige Fragen', fonti: 'Quellen', verificato: 'geprüft am',
    correlati: 'Lesen Sie auch', tuttiArticoli: 'Alle Artikel', precedente: 'Vorheriger Artikel', successivo: 'Nächster Artikel', vicini: 'Weitere Artikel',
    autore: 'Redaktion Escursioni La Maddalena',
    autoreChi: 'Wir bieten Schlauchboottouren mit Skipper im La-Maddalena-Archipel an, ab La Maddalena, Palau und Cannigione.',
    minuti: (n) => `${n} Min. Lesezeit`, indice: 'In diesem Artikel', seiQui: 'Sie sind hier', articoli: 'Artikel', foto: 'Fotos', fotoRidotte: 'Fotos verkleinert.',
    ctaOcchiello: 'Vom Meer aus erleben', ctaTitolo: (t) => `Kommen Sie mit: ${t}`,
    ctaTesto: 'Schlauchboot mit Skipper, ab La Maddalena, Palau oder Cannigione. Wählen Sie das Datum und schreiben Sie uns: Wir antworten mit Verfügbarkeit und Uhrzeiten.',
    ctaScopri: 'Zum Ausflug', ctaTutte: 'Alle Ausflüge',
  },
};
// Testi italiani (compatibilità).
export const testiBlog = testiBlogIn.it;

// Minuti di lettura (circa 200 parole al minuto).
export const minutiLettura = (testo = '') => Math.max(1, Math.round(testo.split(/\s+/).filter(Boolean).length / 200));

// "Leggi anche": prima gli articoli dello stesso argomento, poi i più recenti, fino a `quanti`.
export const correlati = (a, tutti, quanti = 3) => {
  const altri = tutti.filter((x) => x.id !== a.id);
  const stesso = altri.filter((x) => x.data.pilastro === a.data.pilastro);
  return [...stesso, ...altri.filter((x) => x.data.pilastro !== a.data.pilastro)].slice(0, quanti);
};

// Articoli da mostrare in una lingua (tutte se `lingua` è null): non bozze e con data di pubblicazione già arrivata
// (al momento della costruzione del sito), dal più recente.
export const pubblicati = (articoli, lingua = 'it') => articoli
  .filter((a) => !a.data.bozza && a.data.pubblicato <= new Date() && (lingua === null || a.data.lingua === lingua))
  .sort((a, b) => b.data.pubblicato - a.data.pubblicato);

export const dataIn = (d, lingua = 'it') => new Intl.DateTimeFormat(locale[lingua], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Rome' }).format(d);
export const dataIt = (d) => dataIn(d, 'it');

// Foto della pagina Blog (Remo, 30 dicembre 2026), file in src/assets/foto/blog/, di Remo o del cliente: nessun credito da scrivere.
// Testo alternativo per lingua.
export const fotoBlog = [
  { file: 'cala-granito', alt: {
    it: "Una cala di acqua turchese tra rocce di granito e macchia mediterranea nell'Arcipelago",
    en: 'A turquoise cove between granite rocks and Mediterranean scrub in the archipelago',
    es: 'Una cala de agua turquesa entre rocas de granito y monte mediterráneo en el archipiélago',
    fr: "Une crique turquoise entre rochers de granit et maquis méditerranéen dans l'archipel",
    de: 'Eine türkisfarbene Bucht zwischen Granitfelsen und Macchia im Archipel' } },
  { file: 'centro-storico', alt: {
    it: 'Una via lastricata del centro storico, con case rosa, persiane verdi e scalini di granito',
    en: 'A paved street in the old town, with pink houses, green shutters and granite steps',
    es: 'Una calle empedrada del casco antiguo, con casas rosas, persianas verdes y escalones de granito',
    fr: 'Une rue pavée du centre historique, maisons roses, volets verts et marches en granit',
    de: 'Eine gepflasterte Gasse der Altstadt mit rosa Häusern, grünen Fensterläden und Granitstufen' } },
  { file: 'spiaggia-macchia', alt: {
    it: 'Spiaggia di sabbia chiara e scogli di granito, con sentieri tra la macchia',
    en: 'A pale sandy beach and granite rocks, with paths through the scrub',
    es: 'Playa de arena clara y rocas de granito, con senderos entre el monte bajo',
    fr: 'Plage de sable clair et rochers de granit, avec des sentiers dans le maquis',
    de: 'Heller Sandstrand und Granitfelsen, mit Pfaden durch die Macchia' } },
];
