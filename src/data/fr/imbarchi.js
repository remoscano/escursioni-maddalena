// Francese: pagine dei punti di partenza (Palau, Cannigione). Orari, prezzi e moli dal listino e da sito.js.
import { cifra } from '../formato.js';
import { regole, offerte } from '../prenotazioni.js';
import { escursioni } from './escursioni.js';
import { sito } from './sito.js';
import { breve, escursioniDaImbarco, prezzoMinimo, honda, palauMattina, mezzaMattina, mezzaPomeriggio } from '../traduzioni.js';

const nomiTurni = { giornata: 'Journée entière', mattina: 'Matin', pomeriggio: 'Après-midi', tramonto: 'Au coucher du soleil' };
const nomiTurniPrivato = { giornata: 'Journée entière', mattina: 'Demi-journée, matin', pomeriggio: 'Demi-journée, après-midi', tramonto: 'Sunset, apéritif au coucher du soleil' };
const escursioniDa = (imbarco) => escursioniDaImbarco(escursioni, imbarco, nomiTurni, nomiTurniPrivato, 'départ entre 18h30 et 19h');
const daPalau = escursioniDa('palau');
const daCannigione = escursioniDa('cannigione');
const hondaFlotta = sito.flotta.find((f) => f.id === honda?.id);

export const pagineImbarco = [
  {
    id: 'palau',
    imbarco: 'Palau',
    href: '/fr/excursions-la-maddalena-depuis-palau/',
    titoloSeo: 'Excursions La Maddalena depuis Palau : bateau et prix',
    titoloPagina: 'Excursions La Maddalena depuis Palau',
    titoloElenco: 'Excursions en bateau depuis Palau : horaires et prix',
    titoloDomande: 'Excursions depuis Palau : les questions',
    titoloRichiesta: 'Embarquez à Palau : choisissez la date',
    briciola: 'Depuis Palau',
    descrizioneSeo: `Excursions La Maddalena depuis Palau : semi-rigide avec skipper, embarquement au port de Palau. Tour des îles, demi-journée, coucher de soleil, Corse. Dès ${cifra(prezzoMinimo(daPalau), 'fr')} €.`,
    breve: `Depuis Palau, départ à ${palauMattina} : pratique si vous arrivez d'Olbia ou logez en Gallura.`,
    intro: `Excursions en bateau depuis Palau dans l'archipel de La Maddalena, en semi-rigide avec skipper : départ le matin à ${palauMattina} et retour à Palau en fin de journée.`,
    perche: {
      titolo: 'Pourquoi embarquer à Palau',
      punti: [
        `Vous venez de plus loin, par exemple d'Olbia ? Avec le départ à ${palauMattina}, pas besoin de vous lever tôt et vous avez le temps de vous garer.`,
        'Pas de ferry pour La Maddalena : vous embarquez directement à Palau.',
        "Mêmes excursions et mêmes prix qu'en embarquant à La Maddalena.",
        `Rendez-vous ${regole.anticipoRitrovo.palau} minutes avant : à ${sito.imbarchi.palau.ritrovo} pour les sorties du matin. Nous vous confirmons l'heure exacte par message.`,
      ],
    },
    molo: sito.imbarchi.palau,
    escursioni: daPalau,
    nota: 'En sortie privatisée (sortie privée et Corse), vous choisissez d\'où partir : La Maddalena, Palau ou Cannigione.',
    faq: ['palau', 'prezzi', 'pranzo', 'maestrale', 'pagare', 'cancellare', 'minimo', 'bambini'],
  },
  {
    id: 'cannigione',
    imbarco: 'Cannigione',
    href: '/fr/excursions-la-maddalena-depuis-cannigione/',
    titoloSeo: 'Excursions La Maddalena depuis Cannigione : prix',
    titoloPagina: 'Excursions La Maddalena depuis Cannigione',
    titoloElenco: 'Excursions en bateau depuis Cannigione : horaires et prix',
    titoloDomande: 'Excursions depuis Cannigione : les questions',
    titoloRichiesta: 'Excursion depuis Cannigione : choisissez la date',
    briciola: 'Depuis Cannigione',
    descrizioneSeo: `Excursions en bateau de Cannigione vers l'archipel de La Maddalena : tour des îles, demi-journée, coucher de soleil, Corse et sortie privatisée. Dès ${cifra(prezzoMinimo(daCannigione), 'fr')} €.`,
    breve: `L'un de nos semi-rigides est basé à Cannigione, le ${hondaFlotta?.modello ?? ''} : tour des îles, demi-journée, coucher de soleil, sortie privatisée et Corse.`,
    intro: `Excursions en bateau de Cannigione vers l'archipel de La Maddalena, en semi-rigide avec skipper. L'un de nos semi-rigides est basé à Cannigione, le ${hondaFlotta?.modello ?? ''} : jusqu'à ${honda?.posti ?? ''} personnes, avec de l'ombre à bord et ${(hondaFlotta?.motori ?? '').replace(/^1 /, 'un ')} qui rejoint l'archipel sans perdre de temps.`,
    perche: {
      titolo: 'Partir de Cannigione',
      punti: [
        `Journée entière ${breve(offerte['tour-7-isole'].turni[0].orariImbarco.cannigione)} : le Tour des 7 îles et, en privatisé, la Corse et la sortie privée.`,
        `Demi-journée le matin (${breve(mezzaMattina.orariImbarco.cannigione)}) ou l'après-midi (${breve(mezzaPomeriggio.orariImbarco.cannigione)}).`,
        'Mêmes excursions et mêmes prix que les départs de La Maddalena.',
        `Rendez-vous ${regole.anticipoRitrovo.cannigione} minutes avant : à ${sito.imbarchi.cannigione.ritrovo} pour les sorties du matin. Nous vous confirmons l'heure exacte par message.`,
      ],
    },
    molo: sito.imbarchi.cannigione,
    escursioni: daCannigione,
    nota: '',
    faq: ['prezzi', 'maestrale', 'pagare', 'cancellare', 'minimo', 'bambini'],
  },
];
