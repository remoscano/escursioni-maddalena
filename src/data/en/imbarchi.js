// English version of src/data/imbarchi.js: the departure pages (Palau, Cannigione).
// Times, prices and moorings come from prenotazioni.js and sito.js: never typed by hand here.
import { cifra } from '../formato.js';

import { regole, offerte } from '../prenotazioni.js';
import { escursioni } from './escursioni.js';
import { pagineNoleggioIn } from '../noleggio.js';
import { noleggioTesti } from '../noleggio-testi.js';
import { pagineApprofondimentoIn } from '../approfondimenti.js';
import { approfondimentiTesti } from '../approfondimenti-testi.js';
import { sito } from './sito.js';
import { pagineEsclusiveIn } from '../porti-lingue.js';
import { breve, escursioniDaImbarco, prezzoMinimo, honda, palauMattina, mezzaMattina, mezzaPomeriggio } from '../traduzioni.js';

// Names of the time slots (the Italian ones are in prenotazioni.js, "nome" of each turno).
const nomiTurni = { giornata: 'Full day', tramonto: 'At sunset' };
const nomiTurniPrivato = { giornata: 'Full day', mattina: 'Half day, morning', pomeriggio: 'Half day, afternoon', tramonto: 'Sunset aperitivo' };
const escursioniDa = (imbarco) => escursioniDaImbarco(escursioni, imbarco, nomiTurni, nomiTurniPrivato, 'departure between 6:30 and 7 pm');
const daPalau = escursioniDa('palau');
const daCannigione = escursioniDa('cannigione');
const hondaFlotta = sito.flotta.find((f) => f.id === honda?.id);

export const pagineImbarco = [
  {
    id: 'palau',
    imbarco: 'Palau',
    href: '/en/la-maddalena-boat-tours-from-palau/',
    titoloSeo: 'La Maddalena Boat Tours from Palau: Trips and Prices',
    titoloPagina: 'La Maddalena boat tours from Palau',
    titoloElenco: 'Boat tours from Palau: times and prices',
    titoloDomande: 'Boat tours from Palau: questions',
    titoloRichiesta: 'Board in Palau: choose your date',
    briciola: 'From Palau',
    descrizioneSeo: `La Maddalena boat tours from Palau: RIB trips with skipper, boarding at the port of Palau. Island tour, half day, sunset, Corsica. From €${cifra(prezzoMinimo(daPalau), 'en')}.`,
    breve: `From Palau we leave at ${palauMattina}: handy if you're coming from Olbia or staying in Gallura.`,
    intro: `Boat tours from Palau to the La Maddalena archipelago, on a RIB with skipper: we leave at ${palauMattina} in the morning and come back to Palau at the end of the day.`,
    perche: {
      titolo: 'Why board in Palau',
      punti: [
        `Coming from further away, for example from Olbia? With the departure at ${palauMattina} you don't need to get up early and you have time to park.`,
        'No ferry to La Maddalena: you board directly in Palau.',
        'Same tours and same prices as boarding in La Maddalena.',
        `Meet ${regole.anticipoRitrovo.palau} minutes before: at ${sito.imbarchi.palau.ritrovo} for morning tours. We confirm the exact time by message.`,
      ],
    },
    molo: sito.imbarchi.palau,
    escursioni: daPalau,
    nota: 'On private tours (private boat tour and Corsica) you choose where to leave from: La Maddalena, Palau or Cannigione.',
    faq: ['palau', 'prezzi', 'pranzo', 'maestrale', 'pagare', 'cancellare', 'minimo', 'bambini'],
  },
  {
    id: 'cannigione',
    imbarco: 'Cannigione',
    href: '/en/la-maddalena-boat-tours-from-cannigione/',
    titoloSeo: 'La Maddalena Boat Tours from Cannigione: Prices',
    titoloPagina: 'La Maddalena boat tours from Cannigione',
    titoloElenco: 'Boat tours from Cannigione: times and prices',
    titoloDomande: 'Tours from Cannigione: questions',
    titoloRichiesta: 'Tour from Cannigione: choose your date',
    briciola: 'From Cannigione',
    descrizioneSeo: `Boat tours from Cannigione to the La Maddalena archipelago: island tour, half day, sunset, Corsica and private RIB with skipper. From €${cifra(prezzoMinimo(daCannigione), 'en')}.`,
    breve: `One of our RIBs is based in Cannigione, the ${hondaFlotta?.modello ?? ''}: island tour, half day, sunset, private tour and Corsica.`,
    intro: `Boat tours from Cannigione to the La Maddalena archipelago, on a RIB with skipper. One of our RIBs is based in Cannigione, the ${hondaFlotta?.modello ?? ''}: up to ${honda?.posti ?? ''} people, with shade on board and ${(hondaFlotta?.motori ?? '').replace(/^Single Honda /, 'a ')} that reaches the archipelago without wasting time.`,
    perche: {
      titolo: 'Leaving from Cannigione',
      punti: [
        `Full day ${breve(offerte['tour-7-isole'].turni[0].orariImbarco.cannigione)}: the 7 Islands Tour and, as private tours, Corsica and the private boat tour.`,
        `Half day in the morning (${breve(mezzaMattina.orariImbarco.cannigione)}) or afternoon (${breve(mezzaPomeriggio.orariImbarco.cannigione)}).`,
        'Same tours and same prices as departures from La Maddalena.',
        `Meet ${regole.anticipoRitrovo.cannigione} minutes before: at ${sito.imbarchi.cannigione.ritrovo} for morning tours. We confirm the exact time by message.`,
      ],
    },
    molo: sito.imbarchi.cannigione,
    escursioni: daCannigione,
    nota: '',
    faq: ['prezzi', 'maestrale', 'pagare', 'cancellare', 'minimo', 'bambini'],
  },
];

// Ports for private tours only (28 December 2026): one page per port, same structure as the Italian pages.
// Facts only about the places: no distances, sailing times or different prices. Price is the same from every port.
pagineImbarco.push(...pagineEsclusiveIn({
  escursioni,
  href: (id) => `/en/la-maddalena-boat-tours-from-${id}/`,
  titoloSeo: (n) => `La Maddalena Archipelago Boat Tour from ${n}`,
  titoloPagina: (n) => `La Maddalena Archipelago boat tour from ${n}`,
  titoloElenco: (n) => `Private tours from ${n}: times and prices`,
  titoloDomande: (n) => `Leaving from ${n}: questions`,
  titoloRichiesta: (n) => `Leave from ${n}: choose your date`,
  briciola: (n) => `From ${n}`,
  descrizioneSeo: (n, p) => `La Maddalena Archipelago boat tour from ${n}: private RIB with skipper for a full day or a trip to Corsica. From €${cifra(p, 'en')} per boat.`,
  breve: (n) => `Private tour and Corsica from ${n}.`,
  intro: (n, t) => `Boat tour on a RIB with skipper to the La Maddalena archipelago from ${n}, ${t}`,
  perche: (n) => `Why leave from ${n}`,
  puntiFissi: (a) => [
    `Flexible times: we agree the exact boarding point and time with you. Meet ${a} minutes before departure.`,
    'The price is the same from all our ports: only the fuel changes, and it is charged separately.',
  ],
  molo: (n) => `in ${n}, at the point we agree with you`,
  ritrovo: (a) => `Meet ${a} minutes before the agreed departure`,
  nota: (n) => `Only private tours leave from ${n}: full-day private tour, Corsica and Private Sunset. Times are flexible and fuel is extra.`,
  domande: (n) => [
    { domanda: `Can I take a boat tour to the La Maddalena archipelago from ${n}?`, risposta: `Yes, as a private tour: full-day private tour, Corsica and Private Sunset, with RIB and skipper. We agree the boarding point in ${n} and the time with you. The price is the same as from all our ports: only the fuel changes, and it is charged separately.` },
    { domanda: `Are there group tours from ${n}?`, risposta: `No: only private tours leave from ${n}. Group tours (7 Islands Tour, half day, Sunset) leave from La Maddalena, Palau and Cannigione.` },
  ],
  turni: { giornata: 'Full day' },
  daConcordare: 'time to be agreed',
  sunset: { nome: 'Private Sunset', breve: 'The sunset aperitivo on a private RIB with skipper: prosecco, a sharing board and the stop you prefer.', orario: 'departure between 6:30 and 7 pm' },
  notaGommone: 'The private RIB in the archipelago',
  porti: {
    'santa-teresa': {
      intro: 'on the northernmost tip of Sardinia. You board at the harbour in town and head for the islands on a private RIB: private tour or a day in Corsica.',
      punti: [
        'From Santa Teresa, Corsica lies just across the Strait of Bonifacio: it is the right harbour for the day trip to Lavezzi island, Bonifacio and Piana island.',
        'If you are staying in Santa Teresa or at Capo Testa, you don\'t need to drive to Palau or take the ferry to La Maddalena.',
      ],
    },
    'porto-pozzo': {
      intro: 'the village of Santa Teresa Gallura at the end of a long, sheltered inlet, between Santa Teresa and Palau. The private RIB waits for you here, for a private tour or for Corsica.',
      punti: [
        'Handy if you are on holiday between Santa Teresa and Palau, in the holiday villages and houses of the area.',
        'Out of the inlet, the nearest islands are those in the north of the archipelago: Spargi, Budelli, Razzoli and Santa Maria.',
      ],
    },
    'porto-rafael': {
      intro: 'the village in Palau built at the end of the 1950s, with its little square on the sea, facing the archipelago. You board at the Yacht Club pier.',
      punti: [
        'Boarding at the Porto Rafael Yacht Club pier.',
        'If you have a villa or a house between Porto Rafael and Punta Sardegna, the boarding point is close to you.',
      ],
    },
    'cala-capra': {
      intro: 'the private marina of Hotel Capo d\'Orso, in Palau, looking out over the archipelago and the Costa Smeralda.',
      punti: [
        'Handy if you are staying at Hotel Capo d\'Orso or in the Capo d\'Orso area.',
        'Not far away is the Bear Rock, the granite boulder shaped like a bear that gives the cape its name.',
      ],
    },
    'portu-mannu': {
      intro: 'in the municipality of Palau. The private RIB leaves from here for a private tour of the archipelago or a day in Corsica.',
      punti: [
        'Handy if you are staying around Palau and would rather not drive into the town harbour.',
        'The same private programmes as from all our ports: a full day in the archipelago, Corsica and the Sunset.',
      ],
    },
    'le-saline': {
      intro: 'in the municipality of Palau: you board at its piers. The private RIB leaves from here, for a private tour or for Corsica.',
      punti: [
        'Handy if your house or hotel is close to the Le Saline piers.',
        'No ferry and no transfer to La Maddalena: you board close to where you are staying.',
      ],
    },
    'poltu-quatu': {
      intro: "the small seaside village in the municipality of Arzachena, in a narrow inlet between pink granite rocks, facing the archipelago. The private RIB leaves from here, for a private tour or for Corsica.",
      punti: [
        "The Marina dell'Orso looks out towards Caprera and the other islands of the National Park: just outside the inlet you are already in the archipelago.",
        "Handy if you are staying in Poltu Quatu or between Palau and Baja Sardinia: no driving to Palau and no ferry.",
      ],
    },
    'baja-sardinia': {
      intro: 'on the Costa Smeralda, in the municipality of Arzachena. The private RIB crosses the sea towards Caprera and the other islands of the National Park.',
      punti: [
        'Handy if you are staying in the hotels and residences of Baja Sardinia or the nearby coast.',
        'From the Costa Smeralda you reach the archipelago without going through Palau: no car and no parking to look for.',
      ],
    },
    'liscia-di-vacca': {
      intro: 'on the Costa Smeralda, between Baja Sardinia and Porto Cervo. The private RIB takes you to the archipelago or to Corsica.',
      punti: [
        'Handy if you have a villa or are staying in the hotels between Liscia di Vacca and Porto Cervo.',
        'You decide the route with the skipper: Caprera, Santo Stefano, Spargi or the northern islands, weather permitting.',
      ],
    },
    'porto-cervo': {
      intro: 'the heart of the Costa Smeralda, built in the early 1960s around its marina. From here the private RIB heads for the archipelago or Corsica.',
      punti: [
        'For anyone on holiday in Porto Cervo or nearby: no driving to Palau or La Maddalena.',
        'From the Costa Smeralda to Caprera, Santo Stefano and the other islands of the National Park: you decide the route with the skipper.',
      ],
    },
  },
  scatti: {
    'santa-teresa': ['A white sand beach with turquoise water in Santa Teresa Gallura', 'The granite rocks of Capo Testa and a cove with clear water'],
    'porto-pozzo': ['Granite rocks and clear water on the coast of Porto Pozzo', 'The Porto Pozzo inlet with its piers, seen from above'],
    'porto-rafael': ['The Porto Rafael cove with its piers and houses among the granite', 'The little square of Porto Rafael by the sea, with tables in the shade'],
    'cala-capra': ['The Cala Capra marina with piers and boats on the turquoise sea', 'The Bear Rock, the bear-shaped granite boulder above Palau'],
    'portu-mannu': ['A long pier on a turquoise bay, with houses among the scrub', 'Palau from above, with a beach and the islands of the archipelago'],
    'le-saline': ['A wooden pier on calm sea, with sailing boats at anchor', 'The white and green lighthouse among the granite rocks, in Palau'],
    'poltu-quatu': ["The Poltu Quatu marina in its inlet between granite rocks", "The village of Poltu Quatu with its houses on the hill above the harbour", "The white terraced houses of the village, among bougainvillea and granite"],
    'baja-sardinia': ['The small harbour with boats and the sea of the archipelago in the background', 'The beach of Baja Sardinia with turquoise water and boats at anchor'],
    'liscia-di-vacca': ['A beach with piers on the turquoise sea and houses among the greenery', 'A RIB at anchor in a cove among granite rocks'],
    'porto-cervo': ['The Porto Cervo marina from above, with sailing boats and yachts moored', 'The village of Porto Cervo and the harbour with yachts, from above'],
  },
}));

// Noleggio gommone con skipper, una pagina per porto (29 dicembre 2026): testi in noleggio-testi.js.
pagineImbarco.push(...pagineNoleggioIn(noleggioTesti.en, sito));
// Pagine di approfondimento (29 dicembre 2026): Spiaggia Rosa, Caprera, prezzi, da Olbia. Testi in approfondimenti-testi.js.
pagineImbarco.push(...pagineApprofondimentoIn(approfondimentiTesti.en, escursioni, sito));
