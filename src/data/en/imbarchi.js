// English version of src/data/imbarchi.js: the departure pages (Palau, Cannigione).
// Times, prices and moorings come from prenotazioni.js and sito.js: never typed by hand here.
import { cifra } from '../formato.js';

import { regole, offerte } from '../prenotazioni.js';
import { escursioni } from './escursioni.js';
import { sito } from './sito.js';
import { breve, escursioniDaImbarco, prezzoMinimo, honda, palauMattina, mezzaMattina, mezzaPomeriggio } from '../traduzioni.js';

// Names of the time slots (the Italian ones are in prenotazioni.js, "nome" of each turno).
const nomiTurni = { giornata: 'Full day', mattina: 'Morning', pomeriggio: 'Afternoon', tramonto: 'At sunset' };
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
