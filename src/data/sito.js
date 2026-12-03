// Dati generali del sito.
// I valori vuoti ('') vengono mostrati sul sito come segnaposto rosa, es. [+39 numero].
// Basta compilarli qui e si aggiornano in tutte le pagine.

export const sito = {
  nome: 'Escursioni La Maddalena', // nome scelto da Remo il 13 novembre 2026 (prima 'Escursioni Maddalena')

  // Indirizzo definitivo del sito (serve per i link canonici).
  // Da cambiare quando si collega il dominio.
  url: 'https://escursioni-maddalena.pages.dev',

  // Finché è true, Google non indicizza il sito (ci sono ancora segnaposto).
  // Mettere false solo quando tutti i dati sono stati inseriti.
  inCostruzione: true,

  contatti: {
    // Solo cifre, con prefisso internazionale e senza "+": es. '393331234567'
    whatsapp: '393315055736',
    // Come va mostrato a video: es. '+39 333 123 4567'
    telefonoVisibile: '+39 331 505 5736',
    email: 'maddalena.escursioni@gmail.com',
    orariRisposta: 'tutti i giorni dalle 7:30 alle 22:30, dal 1° maggio al 31 ottobre',
  },

  // Dati obbligatori per legge sul sito e nelle condizioni (Codice del consumo art. 49, D.Lgs. 70/2003 art. 7).
  azienda: {
    ragioneSociale: '',
    partitaIva: '',
    indirizzo: '', // sede: via, numero, CAP, comune
    rea: '', // numero di iscrizione al Registro delle imprese / REA (es. 'SS-123456')
  },

  // Profili social (Remo, 3 dicembre 2026): icone nel piè di pagina di tutte le pagine e "sameAs" per Google.
  // Facebook: link di condivisione dato dal cliente; meglio sostituirlo con l'indirizzo della pagina (facebook.com/nomepagina).
  social: {
    instagram: 'https://www.instagram.com/escursioni.maddalena/',
    facebook: 'https://www.facebook.com/share/1KMWwkEKHG/',
  },

  recensioniGoogle: '', // link alla scheda Google con le recensioni

  imbarchi: {
    palau: {
      nome: 'Palau',
      molo: 'Porto di Palau, molo 5, Piazza del Molo, 07020 Palau (SS)', // Remo, 1 dicembre 2026: il molo numero 5 del porto, davanti al bar
      ritrovo: '10:45', // uscite di gruppo del mattino: il gommone passa alle 11:00 (Remo, 16 novembre 2026)
      mappa: 'https://maps.app.goo.gl/z3jWAfUpGFiH86sd9', // molo 5 (link di Remo, 1 dicembre 2026)
    },
    // Cannigione: molo del quarto gommone (Honda 9.50): mezze giornate, tramonto ed esclusive.
    cannigione: {
      nome: 'Cannigione',
      molo: 'Pontile La Sciumara, Via Lungomare A. Doria 7, 07021 Cannigione (SS)',
      ritrovo: '9:15', // partenza 9:30 (orari confermati da Remo, 13 novembre 2026)
      mappa: 'https://share.google/pqI5W7O5CTVevSFsE',
    },
    maddalena: {
      nome: 'La Maddalena',
      molo: 'Il Porticciolo, Via Padule, 07024 La Maddalena', // molo principale, dove i gommoni passano la notte
      ritrovo: '10:15', // uscite di gruppo del mattino: partenza alle 10:30 (Remo, 16 novembre 2026)
      mappa: 'https://maps.app.goo.gl/ipWyZCHfEdG4hvKQA',
    },
  },

  // Come si nominano i porti (Remo, 18 novembre 2026): La Maddalena è il porto principale (3 gommoni su 4);
  // Palau è un servizio in più, il gommone passa a prendere chi non vuole o non può arrivare a La Maddalena:
  // non compare mai prima di La Maddalena. Cannigione, più a sud, è il porto del solo Honda 9.50.
  partenze: {
    breve: 'La Maddalena (passaggio a Palau) e Cannigione',
    frase: 'partenza da La Maddalena, con passaggio a Palau, e da Cannigione',
    seo: 'da La Maddalena (con passaggio a Palau) e Cannigione',
  },

  // I gommoni (Remo, 8 novembre 2026). "id" collega ogni gommone a quello del sistema di prenotazione
  // (src/data/prenotazioni.js), da cui arrivano i posti.
  // Descrizioni dei gommoni scritte da Claude (11 novembre 2026) dalle schede dei modelli (Joker Boat, BWA) e dai dati di Remo: da far controllare.
  flotta: [
    { id: 'gruppo-1', modello: 'Joker Clubman 28', motori: '2 motori Suzuki da 200 cv', dotazioni: 'bagno, T-top', descrizione: "Il gommone delle uscite di gruppo: 8,5 metri, un grande prendisole a prua e il divanetto a U a poppa, dove si sta comodi anche in dodici. Ombra del T-top e bagno a bordo." },
    { id: 'gruppo-2', modello: 'BWA 30', motori: '2 motori Mercury da 250 cv', dotazioni: 'bagno, cabina, T-top', descrizione: "Più ampio, con cabina e bagno sotto coperta: comodo per cambiarsi con calma dopo il tuffo. A prua c'è il prendisole, e il T-top fa ombra mentre si naviga." },
    { id: 'esclusiva', modello: 'Joker 35', motori: '2 motori Suzuki da 300 cv', dotazioni: 'cabina, bagno, ombra', descrizione: "Il più grande della flotta, oltre 10 metri, riservato alle esclusive con al massimo 6 persone: spazio per tutti. Cabina con letto matrimoniale, bagno separato e un prendisole a prua dove ci si sdraia in più di quattro." },
    { id: 'cannigione', modello: 'Honda 9.50', motori: '1 motore Honda da 350 cv', dotazioni: 'T-top', descrizione: "Il gommone di chi parte da Cannigione, con un motore Honda da 350 cavalli: arriva nell'arcipelago senza perdere tempo. Porta fino a 12 persone, con l'ombra a bordo." },
  ],
  gommone: {
    // Scritta da Claude su richiesta di Remo (11 novembre 2026), solo con i dati della flotta già confermati.
    descrizione: "Gommoni grandi e stabili, con lo skipper sempre a bordo: arrivi nelle cale più belle senza fatica e ti godi il mare in sicurezza. Ombra a bordo e al massimo 12 persone: lo spazio giusto per famiglie con bambini e gruppi di amici.", // due righe di presentazione della flotta
  },

  // Pranzo del Tour delle 7 isole: UN SOLO testo, usato da pagina escursione, sezione pranzo, "non incluso" e domande
  // frequenti (Remo, 16 novembre 2026). Si cambia qui e cambia ovunque.
  pranzo7: {
    breve: 'Pranzo libero a La Maddalena',
    arrivo: '12:30', // entro quest'ora si è al porto di La Maddalena, per trovare posto e pranzare con calma
    ripartenza: '14:00',
    testo: "Arriviamo al porto di La Maddalena entro le 12:30, così trovi posto e pranzi con calma: si riparte alle 14:00. Se vuoi, il nostro skipper, maddalenino, ti accompagna nei ristoranti dei suoi amici convenzionati con noi, dove si mangia la cucina tipica del posto, con tariffe trasparenti ed eque. Se preferisci, porta il pranzo al sacco.",
    nonIncluso: 'Pranzo: libero a La Maddalena, nei ristoranti convenzionati (tariffe trasparenti ed eque) oppure al sacco',
  },

  // Tagliere di Sunset ed esclusive: un solo testo (Remo, 16 novembre 2026: niente più taralli e ciliege).
  tagliere: 'Tagliere con salsiccia e formaggio, oppure spiedini di frutta',

  // Prenotazione su WhatsApp (Remo, 16 novembre 2026): dopo la conferma l'ufficio manda un link di pagamento SumUp o PayPal.
  pagamentoLink: {
    breve: 'Paghi dopo la conferma, con il link che ti mandiamo',
    testo: 'Quando ti confermiamo la disponibilità su WhatsApp, ti mandiamo un link per pagare online, con carta (SumUp) o con PayPal.',
  },

  // Esclusive: i clienti possono chiedere piccole modifiche all'orario (Remo, 16 novembre 2026).
  notaOrariEsclusiva: "Gli orari sono indicativi: se ti serve, chiedici una piccola modifica quando prenoti.",

  skipper: {
    nome: '',
    descrizione: '', // anni di mare, lingue parlate
  },

  // "Cosa portare": un'unica lista per home, Info utili e pagine escursione (Remo, 13 novembre 2026:
  // niente acqua né contanti: da bere lo diamo noi, il resto sta in "Incluso" e "Non incluso" di ogni escursione).
  cosaPortare: [
    'Costume, telo e un cambio',
    'Crema solare, cappello e occhiali',
    'La voglia di divertirti e passare una giornata indimenticabile',
  ],

  regole: {
    maltempo: "Se mare o vento non sono sicuri annulliamo noi e scegli tu: rimborso completo o un'altra data.", // rimborso o cambio data
    ticketParco: 'Sì, è incluso nel prezzo di tutte le escursioni.',
    ticketParcoInfo: 'Il ticket del Parco è incluso nel prezzo di tutte le escursioni.', // Info utili e riquadri; quello sopra risponde alla domanda frequente
    pagamento: 'Online al momento della prenotazione, con carta o PayPal. Nei tour in esclusiva il carburante è a parte.', // a bordo, contanti o carta?
    bambini: "Sì, a qualsiasi età. Fino a 10 anni pagano il ridotto. A bordo i giubbotti di salvataggio sono obbligatori, ma sono in taglia da adulto: se vuoi stare più tranquillo, porta un giubbotto della misura giusta per i tuoi bambini.", // età minima, giubbotti, prezzo ridotto
    animali: 'No, gli animali non sono ammessi a bordo.',
  },
};

// Le recensioni vanno copiate da Google o TripAdvisor: solo recensioni vere.
export const recensioni = [
  // { testo: '...', autore: 'Nome, città', data: 'agosto 2026' },
];
