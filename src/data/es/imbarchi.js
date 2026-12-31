// Spagnolo: pagine dei punti di partenza (Palau, Cannigione). Orari, prezzi e moli dal listino e da sito.js.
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

const nomiTurni = { giornata: 'Día completo', tramonto: 'Al atardecer' };
const nomiTurniPrivato = { giornata: 'Día completo', mattina: 'Medio día, mañana', pomeriggio: 'Medio día, tarde', tramonto: 'Sunset, aperitivo al atardecer' };
const escursioniDa = (imbarco) => escursioniDaImbarco(escursioni, imbarco, nomiTurni, nomiTurniPrivato, 'salida entre las 18:30 y las 19:00');
const daPalau = escursioniDa('palau');
const daCannigione = escursioniDa('cannigione');
const hondaFlotta = sito.flotta.find((f) => f.id === honda?.id);

export const pagineImbarco = [
  {
    id: 'palau',
    imbarco: 'Palau',
    href: '/es/excursiones-la-maddalena-desde-palau/',
    titoloSeo: 'Excursiones La Maddalena desde Palau: barco y precios',
    titoloPagina: 'Excursiones La Maddalena desde Palau',
    titoloElenco: 'Excursiones en barco desde Palau: horarios y precios',
    titoloDomande: 'Excursiones desde Palau: preguntas',
    titoloRichiesta: 'Embarca en Palau: elige la fecha',
    briciola: 'Desde Palau',
    descrizioneSeo: `Excursiones La Maddalena desde Palau: neumática con patrón, embarque en el puerto de Palau. Vuelta a las islas, medio día, atardecer, Córcega. Desde ${cifra(prezzoMinimo(daPalau), 'es')} €.`,
    breve: `Desde Palau salimos a las ${palauMattina}: cómodo si llegas desde Olbia o te alojas en Gallura.`,
    intro: `Excursiones en barco desde Palau por el archipiélago de La Maddalena, en neumática con patrón: por la mañana salimos a las ${palauMattina} y al final del día volvemos a Palau.`,
    perche: {
      titolo: 'Por qué embarcar en Palau',
      punti: [
        `¿Llegas desde fuera, por ejemplo desde Olbia? Con la salida a las ${palauMattina} no tienes que madrugar y tienes tiempo para aparcar.`,
        'Sin ferry a La Maddalena: embarcas directamente en Palau.',
        'Mismas excursiones y mismos precios que embarcando en La Maddalena.',
        `Encuentro ${regole.anticipoRitrovo.palau} minutos antes: a las ${sito.imbarchi.palau.ritrovo} en las salidas de la mañana. La hora exacta te la confirmamos con un mensaje.`,
      ],
    },
    molo: sito.imbarchi.palau,
    escursioni: daPalau,
    nota: 'En exclusiva (tour privado y Córcega) eliges tú desde dónde salir: La Maddalena, Palau o Cannigione.',
    faq: ['palau', 'prezzi', 'pranzo', 'maestrale', 'pagare', 'cancellare', 'minimo', 'bambini'],
  },
  {
    id: 'cannigione',
    imbarco: 'Cannigione',
    href: '/es/excursiones-la-maddalena-desde-cannigione/',
    titoloSeo: 'Excursiones La Maddalena desde Cannigione: precios',
    titoloPagina: 'Excursiones La Maddalena desde Cannigione',
    titoloElenco: 'Excursiones en barco desde Cannigione: horarios y precios',
    titoloDomande: 'Excursiones desde Cannigione: preguntas',
    titoloRichiesta: 'Excursión desde Cannigione: elige la fecha',
    briciola: 'Desde Cannigione',
    descrizioneSeo: `Excursiones en barco desde Cannigione al archipiélago de La Maddalena: vuelta a las islas, medio día, atardecer, Córcega y tour privado con patrón. Desde ${cifra(prezzoMinimo(daCannigione), 'es')} €.`,
    breve: `En Cannigione tenemos una de nuestras neumáticas, la ${hondaFlotta?.modello ?? ''}: vuelta a las islas, medio día, atardecer, tour privado y Córcega.`,
    intro: `Excursiones en barco desde Cannigione al archipiélago de La Maddalena, en neumática con patrón. En Cannigione tenemos una de nuestras neumáticas, la ${hondaFlotta?.modello ?? ''}: hasta ${honda?.posti ?? ''} personas, con sombra a bordo y ${(hondaFlotta?.motori ?? '').replace(/^1 /, 'un ')} que llega al archipiélago sin perder tiempo.`,
    perche: {
      titolo: 'Salir desde Cannigione',
      punti: [
        `Día completo ${breve(offerte['tour-7-isole'].turni[0].orariImbarco.cannigione)}: el Tour de las 7 islas y, en exclusiva, Córcega y el tour privado.`,
        `Medio día por la mañana (${breve(mezzaMattina.orariImbarco.cannigione)}) o por la tarde (${breve(mezzaPomeriggio.orariImbarco.cannigione)}).`,
        'Mismas excursiones y mismos precios que las salidas desde La Maddalena.',
        `Encuentro ${regole.anticipoRitrovo.cannigione} minutos antes: a las ${sito.imbarchi.cannigione.ritrovo} en las salidas de la mañana. La hora exacta te la confirmamos con un mensaje.`,
      ],
    },
    molo: sito.imbarchi.cannigione,
    escursioni: daCannigione,
    nota: '',
    faq: ['prezzi', 'maestrale', 'pagare', 'cancellare', 'minimo', 'bambini'],
  },
];

// Puertos solo para salidas en exclusiva (28 de diciembre de 2026): una página por puerto, como las italianas.
// Solo hechos de los lugares: sin distancias, tiempos de navegación ni precios distintos. El precio es el mismo desde todos los puertos.
pagineImbarco.push(...pagineEsclusiveIn({
  escursioni,
  href: (id) => `/es/excursiones-la-maddalena-desde-${id}/`,
  titoloSeo: (n) => `Excursión al archipiélago de La Maddalena desde ${n}`,
  titoloPagina: (n) => `Excursión al archipiélago de La Maddalena desde ${n}`,
  titoloElenco: (n) => `En exclusiva desde ${n}: horarios y precios`,
  titoloDomande: (n) => `Salir desde ${n}: preguntas`,
  titoloRichiesta: (n) => `Sal desde ${n}: elige la fecha`,
  briciola: (n) => `Desde ${n}`,
  descrizioneSeo: (n, p) => `Excursión al archipiélago de La Maddalena desde ${n}: neumática en exclusiva con patrón para el día completo o Córcega. Desde ${cifra(p, 'es')} € por barco.`,
  breve: (n) => `Tour privado y Córcega desde ${n}.`,
  intro: (n, t) => `Excursión en neumática con patrón al archipiélago de La Maddalena desde ${n}, ${t}`,
  perche: (n) => `Por qué salir desde ${n}`,
  puntiFissi: (a) => [
    `Horarios flexibles: el punto exacto de embarque y la hora los acordamos contigo. Encuentro ${a} minutos antes de la salida.`,
    'El precio es el mismo desde todos nuestros puertos: solo cambia el combustible, que se paga aparte.',
  ],
  molo: (n) => `en ${n}, en el punto que acordemos contigo`,
  ritrovo: (a) => `Encuentro ${a} minutos antes de la salida acordada`,
  nota: (n) => `Desde ${n} salen solo las excursiones en exclusiva: tour privado de día completo, Córcega y Sunset en exclusiva. Los horarios son flexibles y el combustible se paga aparte.`,
  domande: (n) => [
    { domanda: `¿Se puede hacer una excursión al archipiélago de La Maddalena saliendo desde ${n}?`, risposta: `Sí, en exclusiva: tour privado de día completo, Córcega y Sunset en exclusiva, con neumática y patrón. El punto de embarque en ${n} y la hora los acordamos contigo. El precio es el mismo que desde todos nuestros puertos: solo cambia el combustible, que se paga aparte.` },
    { domanda: `¿Hay salidas en grupo desde ${n}?`, risposta: `No: desde ${n} salen solo las excursiones en exclusiva. Las salidas en grupo (Tour de las 7 islas, medio día, Sunset) salen desde La Maddalena, Palau y Cannigione.` },
  ],
  turni: { giornata: 'Día completo' },
  daConcordare: 'hora a acordar',
  sunset: { nome: 'Sunset en exclusiva', breve: 'El aperitivo al atardecer con la neumática en exclusiva y patrón: prosecco, tabla para compartir y la parada que prefiráis.', orario: 'salida entre las 18:30 y las 19:00' },
  notaGommone: 'La neumática en exclusiva en el archipiélago',
  porti: {
    'santa-teresa': {
      intro: 'en la punta más al norte de Cerdeña. Se embarca en el puerto del pueblo y se sale hacia las islas con la neumática en exclusiva: tour privado o un día en Córcega.',
      punti: [
        'Desde Santa Teresa, Córcega está enfrente, al otro lado de las Bocas de Bonifacio: es el puerto ideal para el día en la isla Lavezzi, Bonifacio y la isla Piana.',
        'Si te alojas en Santa Teresa o en Capo Testa, no tienes que conducir hasta Palau ni tomar el ferry a La Maddalena.',
      ],
    },
    'porto-pozzo': {
      intro: 'el pueblo de Santa Teresa Gallura al fondo de una larga ensenada resguardada, entre Santa Teresa y Palau. La neumática en exclusiva te espera aquí, para un tour privado o para Córcega.',
      punti: [
        'Cómodo si estás de vacaciones entre Santa Teresa y Palau, en los complejos y casas de la zona.',
        'Al salir de la ensenada, las islas más cercanas son las del norte del archipiélago: Spargi, Budelli, Razzoli y Santa Maria.',
      ],
    },
    'porto-rafael': {
      intro: 'el pueblo de Palau nacido a finales de los años cincuenta, con su placita junto al mar, frente al archipiélago. Se embarca en el pantalán del Yacht Club.',
      punti: [
        'Embarque en el pantalán del Yacht Club de Porto Rafael.',
        'Si tienes una villa o una casa entre Porto Rafael y Punta Sardegna, el embarque está cerca de ti.',
      ],
    },
    'cala-capra': {
      intro: 'el puerto deportivo privado del Hotel Capo d\'Orso, en Palau, asomado al archipiélago y a la Costa Esmeralda.',
      punti: [
        'Cómodo si te alojas en el Hotel Capo d\'Orso o en la zona de Capo d\'Orso.',
        'Muy cerca está la Roca del Oso, el bloque de granito con forma de oso que da nombre al cabo.',
      ],
    },
    'portu-mannu': {
      intro: 'en el municipio de Palau. La neumática en exclusiva sale desde aquí para un tour privado por el archipiélago o para el día en Córcega.',
      punti: [
        'Cómodo si te alojas en los alrededores de Palau y prefieres no llegar hasta el puerto del pueblo.',
        'Los mismos programas en exclusiva que en todos nuestros puertos: el día completo en el archipiélago, Córcega y el Sunset al atardecer.',
      ],
    },
    'le-saline': {
      intro: 'en el municipio de Palau: se embarca en sus pantalanes. Desde aquí sale la neumática en exclusiva, para un tour privado o para Córcega.',
      punti: [
        'Cómodo si tu casa o tu hotel está cerca de los pantalanes de Le Saline.',
        'Sin ferry y sin traslado a La Maddalena: embarcas cerca de donde te alojas.',
      ],
    },
    'poltu-quatu': {
      intro: "el pequeño pueblo marinero del municipio de Arzachena, en una ensenada estrecha entre rocas de granito rosa, frente al archipiélago. Desde aquí sale la neumática en exclusiva, para un tour privado o para Córcega.",
      punti: [
        "La Marina dell'Orso mira hacia Caprera y las demás islas del Parque: nada más salir de la ensenada ya estás en el archipiélago.",
        "Cómodo si te alojas en Poltu Quatu o entre Palau y Baja Sardinia: sin coche hasta Palau y sin ferry.",
      ],
    },
    'baja-sardinia': {
      intro: 'en la Costa Esmeralda, en el municipio de Arzachena. La neumática en exclusiva cruza el mar hacia Caprera y las demás islas del Parque.',
      punti: [
        'Cómodo si te alojas en los hoteles y residencias de Baja Sardinia o de la costa cercana.',
        'Desde la Costa Esmeralda se llega al archipiélago sin pasar por Palau: sin coche y sin buscar aparcamiento.',
      ],
    },
    'liscia-di-vacca': {
      intro: 'en la Costa Esmeralda, entre Baja Sardinia y Porto Cervo. La neumática en exclusiva te lleva al archipiélago o a Córcega.',
      punti: [
        'Cómodo si tienes una villa o te alojas en los hoteles entre Liscia di Vacca y Porto Cervo.',
        'La ruta la decides con el patrón: Caprera, Santo Stefano, Spargi o las islas del norte, si el tiempo lo permite.',
      ],
    },
    'porto-cervo': {
      intro: 'el corazón de la Costa Esmeralda, nacido a principios de los años sesenta alrededor de su puerto deportivo. Desde aquí la neumática en exclusiva sale hacia el archipiélago o Córcega.',
      punti: [
        'Para quien está de vacaciones en Porto Cervo o cerca: sin conducir hasta Palau o La Maddalena.',
        'Desde la Costa Esmeralda hacia Caprera, Santo Stefano y las demás islas del Parque: la ruta la decides con el patrón.',
      ],
    },
  },
  scatti: {
    'santa-teresa': ['Una playa de arena blanca con agua turquesa en Santa Teresa Gallura', 'Las rocas de granito de Capo Testa y una calita de agua transparente'],
    'porto-pozzo': ['Rocas de granito y agua transparente en la costa de Porto Pozzo', 'La ensenada de Porto Pozzo con los pantalanes, vista desde arriba'],
    'porto-rafael': ['La cala de Porto Rafael con los pantalanes y las casas entre el granito', 'La placita de Porto Rafael junto al mar, con mesas a la sombra'],
    'cala-capra': ['El puerto de Cala Capra con pantalanes y barcos en el mar turquesa', 'La Roca del Oso, el bloque de granito con forma de oso sobre Palau'],
    'portu-mannu': ['Un largo pantalán en una bahía turquesa, con casas entre el monte bajo', 'Palau desde arriba, con una playa y las islas del archipiélago'],
    'le-saline': ['Un pantalán de madera sobre el mar en calma, con veleros fondeados', 'El faro blanco y verde entre las rocas de granito, en Palau'],
    'poltu-quatu': ["El puerto deportivo de Poltu Quatu en su ensenada entre rocas de granito", "El pueblo de Poltu Quatu con las casas en la colina sobre el puerto", "Las casas blancas del pueblo en terrazas, entre buganvillas y granito"],
    'baja-sardinia': ['El pequeño puerto con barcos y el mar del archipiélago al fondo', 'La playa de Baja Sardinia con agua turquesa y barcos fondeados'],
    'liscia-di-vacca': ['Una playa con pantalanes en el mar turquesa y casas entre el verde', 'Una neumática fondeada en una cala entre rocas de granito'],
    'porto-cervo': ['El puerto deportivo de Porto Cervo desde arriba, con veleros y yates amarrados', 'El pueblo de Porto Cervo y el puerto con los yates, desde arriba'],
  },
}));

// Noleggio gommone con skipper, una pagina per porto (29 dicembre 2026): testi in noleggio-testi.js.
pagineImbarco.push(...pagineNoleggioIn(noleggioTesti.es, sito));
// Pagine di approfondimento (29 dicembre 2026): Spiaggia Rosa, Caprera, prezzi, da Olbia. Testi in approfondimenti-testi.js.
pagineImbarco.push(...pagineApprofondimentoIn(approfondimentiTesti.es, escursioni, sito));
