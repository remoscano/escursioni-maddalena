// Spagnolo: pagine dei punti di partenza (Palau, Cannigione). Orari, prezzi e moli dal listino e da sito.js.
import { cifra } from '../formato.js';
import { regole, offerte } from '../prenotazioni.js';
import { escursioni } from './escursioni.js';
import { sito } from './sito.js';
import { breve, escursioniDaImbarco, prezzoMinimo, honda, palauMattina, mezzaMattina, mezzaPomeriggio } from '../traduzioni.js';

const nomiTurni = { giornata: 'Día completo', mattina: 'Mañana', pomeriggio: 'Tarde', tramonto: 'Al atardecer' };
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
