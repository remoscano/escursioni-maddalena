// Francese: pagine dei punti di partenza (Palau, Cannigione). Orari, prezzi e moli dal listino e da sito.js.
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

const nomiTurni = { giornata: 'Journée entière', tramonto: 'Au coucher du soleil' };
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

// Ports réservés aux sorties privatisées (28 décembre 2026) : une page par port, comme les pages italiennes.
// Uniquement des faits sur les lieux : pas de distances, de temps de navigation ni de prix différents. Le prix est le même depuis tous les ports.
pagineImbarco.push(...pagineEsclusiveIn({
  escursioni,
  href: (id) => `/fr/excursions-la-maddalena-depuis-${id}/`,
  titoloSeo: (n) => `Excursion dans l'archipel de La Maddalena depuis ${n}`,
  titoloPagina: (n) => `Excursion dans l'archipel de La Maddalena depuis ${n}`,
  titoloElenco: (n) => `Privatisé depuis ${n} : horaires et prix`,
  titoloDomande: (n) => `Partir de ${n} : questions`,
  titoloRichiesta: (n) => `Partez de ${n} : choisissez la date`,
  briciola: (n) => `Depuis ${n}`,
  descrizioneSeo: (n, p) => `Excursion dans l'archipel de La Maddalena depuis ${n} : semi-rigide privatisé avec skipper pour la journée ou la Corse. À partir de ${cifra(p, 'fr')} € le bateau.`,
  breve: (n) => `Sortie privée et Corse depuis ${n}.`,
  intro: (n, t) => `Excursion en semi-rigide avec skipper dans l'archipel de La Maddalena au départ de ${n}, ${t}`,
  perche: (n) => `Pourquoi partir de ${n}`,
  puntiFissi: (a) => [
    `Horaires flexibles : nous convenons avec vous du point d'embarquement exact et de l'heure. Rendez-vous ${a} minutes avant le départ.`,
    'Le prix est le même depuis tous nos ports : seul le carburant change, et il est en sus.',
  ],
  molo: (n) => `à ${n}, au point convenu avec vous`,
  ritrovo: (a) => `Rendez-vous ${a} minutes avant le départ convenu`,
  nota: (n) => `Depuis ${n}, seules les sorties privatisées partent : sortie privée à la journée, Corse et Sunset privatisé. Les horaires sont flexibles et le carburant est en sus.`,
  domande: (n) => [
    { domanda: `Peut-on faire une excursion dans l'archipel de La Maddalena au départ de ${n} ?`, risposta: `Oui, en privatisé : sortie privée à la journée, Corse et Sunset privatisé, avec semi-rigide et skipper. Nous convenons avec vous du point d'embarquement à ${n} et de l'heure. Le prix est le même que depuis tous nos ports : seul le carburant change, et il est en sus.` },
    { domanda: `Y a-t-il des sorties en groupe depuis ${n} ?`, risposta: `Non : depuis ${n}, seules les sorties privatisées partent. Les sorties en groupe (Tour des 7 îles, demi-journée, Sunset) partent de La Maddalena, Palau et Cannigione.` },
  ],
  turni: { giornata: 'Journée entière' },
  daConcordare: 'horaire à convenir',
  sunset: { nome: 'Sunset privatisé', breve: "L'apéritif au coucher du soleil sur un semi-rigide privatisé avec skipper : prosecco, planche à partager et l'escale de votre choix.", orario: 'départ entre 18h30 et 19h' },
  notaGommone: "Le semi-rigide privatisé dans l'archipel",
  porti: {
    'santa-teresa': {
      intro: "à la pointe la plus au nord de la Sardaigne. On embarque au port du village et on part vers les îles en semi-rigide privatisé : sortie privée ou journée en Corse.",
      punti: [
        "Depuis Santa Teresa, la Corse est juste en face, de l'autre côté des Bouches de Bonifacio : c'est le bon port pour la journée à l'île Lavezzi, à Bonifacio et à l'île Piana.",
        "Si vous logez à Santa Teresa ou à Capo Testa, inutile de rouler jusqu'à Palau ou de prendre le ferry pour La Maddalena.",
      ],
    },
    'porto-pozzo': {
      intro: "le village de Santa Teresa Gallura au fond d'une longue anse abritée, entre Santa Teresa et Palau. Le semi-rigide privatisé vous attend ici, pour une sortie privée ou pour la Corse.",
      punti: [
        "Pratique si vous êtes en vacances entre Santa Teresa et Palau, dans les villages de vacances et les maisons du coin.",
        "En sortant de l'anse, les îles les plus proches sont celles du nord de l'archipel : Spargi, Budelli, Razzoli et Santa Maria.",
      ],
    },
    'porto-rafael': {
      intro: "le village de Palau né à la fin des années cinquante, avec sa petite place au bord de la mer, face à l'archipel. On embarque au ponton du Yacht Club.",
      punti: [
        "Embarquement au ponton du Yacht Club de Porto Rafael.",
        "Si vous avez une villa ou une maison entre Porto Rafael et Punta Sardegna, l'embarquement est tout près.",
      ],
    },
    'cala-capra': {
      intro: "la marina privée de l'Hôtel Capo d'Orso, à Palau, face à l'archipel et à la Costa Smeralda.",
      punti: [
        "Pratique si vous séjournez à l'Hôtel Capo d'Orso ou dans le secteur de Capo d'Orso.",
        "Tout près se trouve le Rocher de l'Ours, le bloc de granit en forme d'ours qui donne son nom au cap.",
      ],
    },
    'portu-mannu': {
      intro: "sur la commune de Palau. Le semi-rigide privatisé part d'ici pour une sortie privée dans l'archipel ou pour la journée en Corse.",
      punti: [
        "Pratique si vous logez aux alentours de Palau et préférez ne pas aller jusqu'au port du village.",
        "Les mêmes programmes privatisés que depuis tous nos ports : la journée dans l'archipel, la Corse et le Sunset au coucher du soleil.",
      ],
    },
    'le-saline': {
      intro: "sur la commune de Palau : on embarque à ses pontons. Le semi-rigide privatisé part d'ici, pour une sortie privée ou pour la Corse.",
      punti: [
        "Pratique si votre maison ou votre hôtel est près des pontons de Le Saline.",
        "Ni ferry ni transfert à La Maddalena : vous embarquez près de chez vous.",
      ],
    },
    'poltu-quatu': {
      intro: "le petit village marin de la commune d'Arzachena, dans une crique étroite entre des rochers de granit rose, face à l'archipel. Le semi-rigide privatisé part d'ici, pour une sortie privée ou pour la Corse.",
      punti: [
        "La Marina dell'Orso regarde vers Caprera et les autres îles du Parc : à peine sorti de la crique, vous êtes déjà dans l'archipel.",
        "Pratique si vous logez à Poltu Quatu ou entre Palau et Baja Sardinia : pas de voiture jusqu'à Palau ni de ferry.",
      ],
    },
    'baja-sardinia': {
      intro: "sur la Costa Smeralda, sur la commune d'Arzachena. Le semi-rigide privatisé traverse la mer vers Caprera et les autres îles du Parc.",
      punti: [
        "Pratique si vous séjournez dans les hôtels et résidences de Baja Sardinia ou de la côte voisine.",
        "Depuis la Costa Smeralda, on rejoint l'archipel sans passer par Palau : pas de voiture, pas de place de parking à chercher.",
      ],
    },
    'liscia-di-vacca': {
      intro: "sur la Costa Smeralda, entre Baja Sardinia et Porto Cervo. Le semi-rigide privatisé vous emmène dans l'archipel ou en Corse.",
      punti: [
        "Pratique si vous avez une villa ou séjournez dans les hôtels entre Liscia di Vacca et Porto Cervo.",
        "L'itinéraire, vous le choisissez avec le skipper : Caprera, Santo Stefano, Spargi ou les îles du nord, si la météo le permet.",
      ],
    },
    'porto-cervo': {
      intro: "le cœur de la Costa Smeralda, né au début des années soixante autour de sa marina. D'ici, le semi-rigide privatisé part vers l'archipel ou la Corse.",
      punti: [
        "Pour qui est en vacances à Porto Cervo ou aux alentours : pas de route jusqu'à Palau ou La Maddalena.",
        "De la Costa Smeralda vers Caprera, Santo Stefano et les autres îles du Parc : l'itinéraire, vous le choisissez avec le skipper.",
      ],
    },
  },
  scatti: {
    'santa-teresa': ["Une plage de sable blanc et d'eau turquoise à Santa Teresa Gallura", "Les rochers de granit de Capo Testa et une crique d'eau transparente"],
    'porto-pozzo': ["Rochers de granit et eau transparente sur la côte de Porto Pozzo", "L'anse de Porto Pozzo avec ses pontons, vue d'en haut"],
    'porto-rafael': ["La crique de Porto Rafael avec ses pontons et ses maisons dans le granit", "La petite place de Porto Rafael au bord de la mer, avec des tables à l'ombre"],
    'cala-capra': ["La marina de Cala Capra avec ses pontons et des bateaux sur la mer turquoise", "Le Rocher de l'Ours, le bloc de granit en forme d'ours au-dessus de Palau"],
    'portu-mannu': ["Un long ponton sur une baie turquoise, avec des maisons dans le maquis", "Palau vu d'en haut, avec une plage et les îles de l'archipel"],
    'le-saline': ["Un ponton en bois sur une mer calme, avec des voiliers au mouillage", "Le phare blanc et vert parmi les rochers de granit, à Palau"],
    'poltu-quatu': ["La marina de Poltu Quatu dans sa crique entre les rochers de granit", "Le village de Poltu Quatu avec ses maisons sur la colline au-dessus du port", "Les maisons blanches du village en terrasses, entre bougainvilliers et granit"],
    'baja-sardinia': ["Le petit port avec des bateaux et la mer de l'archipel en arrière-plan", "La plage de Baja Sardinia avec l'eau turquoise et des bateaux au mouillage"],
    'liscia-di-vacca': ["Une plage avec des pontons sur la mer turquoise et des maisons dans la verdure", "Un semi-rigide au mouillage dans une crique entre les rochers de granit"],
    'porto-cervo': ["La marina de Porto Cervo vue d'en haut, avec des voiliers et des yachts amarrés", "Le village de Porto Cervo et le port avec les yachts, vus d'en haut"],
  },
}));

// Noleggio gommone con skipper, una pagina per porto (29 dicembre 2026): testi in noleggio-testi.js.
pagineImbarco.push(...pagineNoleggioIn(noleggioTesti.fr, sito));
// Pagine di approfondimento (29 dicembre 2026): Spiaggia Rosa, Caprera, prezzi, da Olbia. Testi in approfondimenti-testi.js.
pagineImbarco.push(...pagineApprofondimentoIn(approfondimentiTesti.fr, escursioni, sito));
