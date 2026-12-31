// Tedesco: pagine dei punti di partenza (Palau, Cannigione). Orari, prezzi e moli dal listino e da sito.js.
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

const nomiTurni = { giornata: 'Ganzer Tag', tramonto: 'Bei Sonnenuntergang' };
const nomiTurniPrivato = { giornata: 'Ganzer Tag', mattina: 'Halber Tag, Vormittag', pomeriggio: 'Halber Tag, Nachmittag', tramonto: 'Sunset, Aperitif bei Sonnenuntergang' };
const escursioniDa = (imbarco) => escursioniDaImbarco(escursioni, imbarco, nomiTurni, nomiTurniPrivato, 'Abfahrt zwischen 18:30 und 19:00 Uhr');
const daPalau = escursioniDa('palau');
const daCannigione = escursioniDa('cannigione');
const hondaFlotta = sito.flotta.find((f) => f.id === honda?.id);

export const pagineImbarco = [
  {
    id: 'palau',
    imbarco: 'Palau',
    href: '/de/bootstouren-la-maddalena-ab-palau/',
    titoloSeo: 'Bootstouren La Maddalena ab Palau: Ausflüge und Preise',
    titoloPagina: 'Bootstouren La Maddalena ab Palau',
    titoloElenco: 'Bootsausflüge ab Palau: Zeiten und Preise',
    titoloDomande: 'Bootsausflüge ab Palau: Fragen',
    titoloRichiesta: 'In Palau einsteigen: Datum wählen',
    briciola: 'Ab Palau',
    descrizioneSeo: `Bootstouren La Maddalena ab Palau: Schlauchboot mit Skipper, Einstieg im Hafen von Palau. Inselrundfahrt, Halbtagestour, Sonnenuntergang, Korsika. Ab ${cifra(prezzoMinimo(daPalau), 'de')} €.`,
    breve: `Ab Palau geht es um ${palauMattina} Uhr los: praktisch, wenn Sie aus Olbia kommen oder in der Gallura wohnen.`,
    intro: `Bootsausflüge ab Palau in den La-Maddalena-Archipel, im Schlauchboot mit Skipper: Abfahrt morgens um ${palauMattina} Uhr, am Ende des Tages zurück nach Palau.`,
    perche: {
      titolo: 'Warum in Palau einsteigen',
      punti: [
        `Sie kommen von weiter her, zum Beispiel aus Olbia? Mit der Abfahrt um ${palauMattina} Uhr müssen Sie nicht früh aufstehen und haben Zeit zum Parken.`,
        'Keine Fähre nach La Maddalena: Sie steigen direkt in Palau ein.',
        'Dieselben Ausflüge und dieselben Preise wie beim Einstieg in La Maddalena.',
        `Treffpunkt ${regole.anticipoRitrovo.palau} Minuten vorher: um ${sito.imbarchi.palau.ritrovo} Uhr bei den Vormittagsausflügen. Die genaue Uhrzeit bestätigen wir Ihnen per Nachricht.`,
      ],
    },
    molo: sito.imbarchi.palau,
    escursioni: daPalau,
    nota: 'Bei Privattouren (private Bootstour und Korsika) wählen Sie, wo Sie starten: La Maddalena, Palau oder Cannigione.',
    faq: ['palau', 'prezzi', 'pranzo', 'maestrale', 'pagare', 'cancellare', 'minimo', 'bambini'],
  },
  {
    id: 'cannigione',
    imbarco: 'Cannigione',
    href: '/de/bootstouren-la-maddalena-ab-cannigione/',
    titoloSeo: 'Bootstouren La Maddalena ab Cannigione: Preise',
    titoloPagina: 'Bootstouren La Maddalena ab Cannigione',
    titoloElenco: 'Bootsausflüge ab Cannigione: Zeiten und Preise',
    titoloDomande: 'Ausflüge ab Cannigione: Fragen',
    titoloRichiesta: 'Ausflug ab Cannigione: Datum wählen',
    briciola: 'Ab Cannigione',
    descrizioneSeo: `Bootsausflüge ab Cannigione in den La-Maddalena-Archipel: Inselrundfahrt, Halbtagestour, Sonnenuntergang, Korsika und Privattour mit Skipper. Ab ${cifra(prezzoMinimo(daCannigione), 'de')} €.`,
    breve: `Eines unserer Boote liegt in Cannigione, die ${hondaFlotta?.modello ?? ''}: Inselrundfahrt, Halbtagestour, Sonnenuntergang, Privattour und Korsika.`,
    intro: `Bootsausflüge ab Cannigione in den La-Maddalena-Archipel, im Schlauchboot mit Skipper. Eines unserer Boote liegt in Cannigione, die ${hondaFlotta?.modello ?? ''}: bis zu ${honda?.posti ?? ''} Personen, mit Schatten an Bord und ${(hondaFlotta?.motori ?? '').replace(/^1 /, 'einem ').replace('Honda-Motor', 'Honda-Motor')}, der den Archipel ohne Zeitverlust erreicht.`,
    perche: {
      titolo: 'Ab Cannigione starten',
      punti: [
        `Ganzer Tag ${breve(offerte['tour-7-isole'].turni[0].orariImbarco.cannigione)}: die 7-Inseln-Tour und, exklusiv, Korsika und die private Bootstour.`,
        `Halbtagestour am Vormittag (${breve(mezzaMattina.orariImbarco.cannigione)}) oder am Nachmittag (${breve(mezzaPomeriggio.orariImbarco.cannigione)}).`,
        'Dieselben Ausflüge und dieselben Preise wie bei Abfahrten ab La Maddalena.',
        `Treffpunkt ${regole.anticipoRitrovo.cannigione} Minuten vorher: um ${sito.imbarchi.cannigione.ritrovo} Uhr bei den Vormittagsausflügen. Die genaue Uhrzeit bestätigen wir Ihnen per Nachricht.`,
      ],
    },
    molo: sito.imbarchi.cannigione,
    escursioni: daCannigione,
    nota: '',
    faq: ['prezzi', 'maestrale', 'pagare', 'cancellare', 'minimo', 'bambini'],
  },
];

// Häfen nur für Privattouren (28. Dezember 2026): eine Seite pro Hafen, wie die italienischen Seiten.
// Nur Fakten zu den Orten: keine Entfernungen, Fahrzeiten oder anderen Preise. Der Preis ist ab allen Häfen gleich.
pagineImbarco.push(...pagineEsclusiveIn({
  escursioni,
  href: (id) => `/de/bootstouren-la-maddalena-ab-${id}/`,
  titoloSeo: (n) => `Bootstour im La-Maddalena-Archipel ab ${n}`,
  titoloPagina: (n) => `Bootstour im La-Maddalena-Archipel ab ${n}`,
  titoloElenco: (n) => `Exklusiv ab ${n}: Zeiten und Preise`,
  titoloDomande: (n) => `Abfahrt ab ${n}: Fragen`,
  titoloRichiesta: (n) => `Ab ${n}: Datum wählen`,
  briciola: (n) => `Ab ${n}`,
  descrizioneSeo: (n, p) => `Bootstour im La-Maddalena-Archipel ab ${n}: exklusives Schlauchboot mit Skipper für den ganzen Tag oder nach Korsika. Ab ${cifra(p, 'de')} € pro Boot.`,
  breve: (n) => `Privattour und Korsika ab ${n}.`,
  intro: (n, t) => `Bootstour im Schlauchboot mit Skipper in den La-Maddalena-Archipel ab ${n}, ${t}`,
  perche: (n) => `Warum ab ${n}`,
  puntiFissi: (a) => [
    `Flexible Zeiten: Den genauen Einstiegspunkt und die Uhrzeit vereinbaren wir mit Ihnen. Treffpunkt ${a} Minuten vor der Abfahrt.`,
    'Der Preis ist ab allen unseren Häfen gleich: Nur der Treibstoff ändert sich, er wird extra berechnet.',
  ],
  molo: (n) => `in ${n}, an dem Punkt, den wir mit Ihnen vereinbaren`,
  ritrovo: (a) => `Treffpunkt ${a} Minuten vor der vereinbarten Abfahrt`,
  nota: (n) => `Ab ${n} starten nur die exklusiven Touren: ganztägige Privattour, Korsika und exklusiver Sunset. Die Zeiten sind flexibel, der Treibstoff wird extra berechnet.`,
  domande: (n) => [
    { domanda: `Kann man ab ${n} eine Bootstour in den La-Maddalena-Archipel machen?`, risposta: `Ja, exklusiv: ganztägige Privattour, Korsika und exklusiver Sunset, mit Schlauchboot und Skipper. Den Einstiegspunkt in ${n} und die Uhrzeit vereinbaren wir mit Ihnen. Der Preis ist derselbe wie ab allen unseren Häfen: Nur der Treibstoff ändert sich, er wird extra berechnet.` },
    { domanda: `Gibt es ab ${n} auch Gruppenausflüge?`, risposta: `Nein: Ab ${n} starten nur die exklusiven Touren. Die Gruppenausflüge (7-Inseln-Tour, halber Tag, Sunset) starten ab La Maddalena, Palau und Cannigione.` },
  ],
  turni: { giornata: 'Ganzer Tag' },
  daConcordare: 'Uhrzeit nach Absprache',
  sunset: { nome: 'Exklusiver Sunset', breve: 'Der Aperitif bei Sonnenuntergang im exklusiven Schlauchboot mit Skipper: Prosecco, Brettchen zum Teilen und der Stopp Ihrer Wahl.', orario: 'Abfahrt zwischen 18:30 und 19:00 Uhr' },
  notaGommone: 'Das exklusive Schlauchboot im Archipel',
  porti: {
    'santa-teresa': {
      intro: 'an der nördlichsten Spitze Sardiniens. Sie steigen im Hafen des Ortes ein und fahren mit dem exklusiven Schlauchboot zu den Inseln: Privattour oder ein Tag auf Korsika.',
      punti: [
        'Von Santa Teresa aus liegt Korsika direkt gegenüber, jenseits der Straße von Bonifacio: der richtige Hafen für den Tag auf der Insel Lavezzi, in Bonifacio und auf der Insel Piana.',
        'Wenn Sie in Santa Teresa oder am Capo Testa wohnen, müssen Sie weder nach Palau fahren noch die Fähre nach La Maddalena nehmen.',
      ],
    },
    'porto-pozzo': {
      intro: 'der Ortsteil von Santa Teresa Gallura am Ende einer langen, geschützten Bucht zwischen Santa Teresa und Palau. Hier wartet das exklusive Schlauchboot auf Sie, für eine Privattour oder für Korsika.',
      punti: [
        'Praktisch, wenn Sie zwischen Santa Teresa und Palau Urlaub machen, in den Feriendörfern und Häusern der Gegend.',
        'Am Ausgang der Bucht liegen die nächsten Inseln im Norden des Archipels: Spargi, Budelli, Razzoli und Santa Maria.',
      ],
    },
    'porto-rafael': {
      intro: 'der Ortsteil von Palau, entstanden Ende der 1950er-Jahre, mit seiner kleinen Piazza am Meer, gegenüber dem Archipel. Sie steigen am Steg des Yacht Clubs ein.',
      punti: [
        'Einstieg am Steg des Yacht Clubs von Porto Rafael.',
        'Wenn Sie eine Villa oder ein Haus zwischen Porto Rafael und Punta Sardegna haben, ist der Einstieg ganz in der Nähe.',
      ],
    },
    'cala-capra': {
      intro: 'die private Marina des Hotels Capo d\'Orso in Palau, mit Blick auf den Archipel und die Costa Smeralda.',
      punti: [
        'Praktisch, wenn Sie im Hotel Capo d\'Orso oder in der Gegend von Capo d\'Orso wohnen.',
        'Ganz in der Nähe liegt der Bärenfelsen, der Granitblock in Form eines Bären, der dem Kap seinen Namen gibt.',
      ],
    },
    'portu-mannu': {
      intro: 'in der Gemeinde Palau. Das exklusive Schlauchboot startet hier zu einer Privattour im Archipel oder zum Tag auf Korsika.',
      punti: [
        'Praktisch, wenn Sie in der Umgebung von Palau wohnen und nicht bis zum Hafen des Ortes fahren möchten.',
        'Die gleichen exklusiven Programme wie ab allen unseren Häfen: der ganze Tag im Archipel, Korsika und der Sunset bei Sonnenuntergang.',
      ],
    },
    'le-saline': {
      intro: 'in der Gemeinde Palau: Sie steigen an den Stegen ein. Von hier startet das exklusive Schlauchboot, für eine Privattour oder für Korsika.',
      punti: [
        'Praktisch, wenn Ihr Haus oder Hotel in der Nähe der Stege von Le Saline liegt.',
        'Keine Fähre und kein Transfer nach La Maddalena: Sie steigen in der Nähe Ihrer Unterkunft ein.',
      ],
    },
    'poltu-quatu': {
      intro: "das kleine Hafendorf in der Gemeinde Arzachena, in einer schmalen Bucht zwischen rosa Granitfelsen, gegenüber dem Archipel. Von hier startet das exklusive Schlauchboot, für eine Privattour oder für Korsika.",
      punti: [
        "Die Marina dell'Orso blickt auf Caprera und die anderen Inseln des Nationalparks: Gleich nach der Bucht sind Sie schon im Archipel.",
        "Praktisch, wenn Sie in Poltu Quatu oder zwischen Palau und Baja Sardinia wohnen: keine Autofahrt nach Palau und keine Fähre.",
      ],
    },
    'baja-sardinia': {
      intro: 'an der Costa Smeralda, in der Gemeinde Arzachena. Das exklusive Schlauchboot fährt übers Meer nach Caprera und zu den anderen Inseln des Nationalparks.',
      punti: [
        'Praktisch, wenn Sie in den Hotels und Residenzen von Baja Sardinia oder an der nahen Küste wohnen.',
        'Von der Costa Smeralda erreichen Sie den Archipel, ohne über Palau zu fahren: kein Auto und keine Parkplatzsuche.',
      ],
    },
    'liscia-di-vacca': {
      intro: 'an der Costa Smeralda, zwischen Baja Sardinia und Porto Cervo. Das exklusive Schlauchboot bringt Sie in den Archipel oder nach Korsika.',
      punti: [
        'Praktisch, wenn Sie eine Villa haben oder in den Hotels zwischen Liscia di Vacca und Porto Cervo wohnen.',
        'Die Route legen Sie mit dem Skipper fest: Caprera, Santo Stefano, Spargi oder die nördlichen Inseln, wenn das Wetter es erlaubt.',
      ],
    },
    'porto-cervo': {
      intro: 'das Herz der Costa Smeralda, Anfang der 1960er-Jahre rund um seine Marina entstanden. Von hier startet das exklusive Schlauchboot in den Archipel oder nach Korsika.',
      punti: [
        'Für alle, die in Porto Cervo oder Umgebung Urlaub machen: keine Autofahrt nach Palau oder La Maddalena.',
        'Von der Costa Smeralda nach Caprera, Santo Stefano und zu den anderen Inseln des Nationalparks: Die Route legen Sie mit dem Skipper fest.',
      ],
    },
  },
  scatti: {
    'santa-teresa': ['Ein weißer Sandstrand mit türkisfarbenem Wasser in Santa Teresa Gallura', 'Die Granitfelsen von Capo Testa und eine kleine Bucht mit klarem Wasser'],
    'porto-pozzo': ['Granitfelsen und klares Wasser an der Küste von Porto Pozzo', 'Die Bucht von Porto Pozzo mit den Stegen, von oben'],
    'porto-rafael': ['Die Bucht von Porto Rafael mit den Stegen und den Häusern zwischen dem Granit', 'Die kleine Piazza von Porto Rafael am Meer, mit Tischen im Schatten'],
    'cala-capra': ['Die Marina von Cala Capra mit Stegen und Booten auf dem türkisfarbenen Meer', 'Der Bärenfelsen, der Granitblock in Bärenform oberhalb von Palau'],
    'portu-mannu': ['Ein langer Steg in einer türkisfarbenen Bucht, mit Häusern in der Macchia', 'Palau von oben, mit einem Strand und den Inseln des Archipels'],
    'le-saline': ['Ein Holzsteg auf ruhigem Meer, mit ankernden Segelbooten', 'Der weiß-grüne Leuchtturm zwischen den Granitfelsen in Palau'],
    'poltu-quatu': ["Die Marina von Poltu Quatu in ihrer Bucht zwischen Granitfelsen", "Das Dorf Poltu Quatu mit den Häusern auf dem Hügel über dem Hafen", "Die weißen Terrassenhäuser des Dorfes zwischen Bougainvillea und Granit"],
    'baja-sardinia': ['Der kleine Hafen mit Booten und dem Meer des Archipels im Hintergrund', 'Der Strand von Baja Sardinia mit türkisfarbenem Wasser und ankernden Booten'],
    'liscia-di-vacca': ['Ein Strand mit Stegen am türkisfarbenen Meer und Häusern im Grünen', 'Ein Schlauchboot ankert in einer Bucht zwischen Granitfelsen'],
    'porto-cervo': ['Die Marina von Porto Cervo von oben, mit Segelbooten und Yachten', 'Der Ort Porto Cervo und der Hafen mit den Yachten, von oben'],
  },
}));

// Noleggio gommone con skipper, una pagina per porto (29 dicembre 2026): testi in noleggio-testi.js.
pagineImbarco.push(...pagineNoleggioIn(noleggioTesti.de, sito));
// Pagine di approfondimento (29 dicembre 2026): Spiaggia Rosa, Caprera, prezzi, da Olbia. Testi in approfondimenti-testi.js.
pagineImbarco.push(...pagineApprofondimentoIn(approfondimentiTesti.de, escursioni, sito));
