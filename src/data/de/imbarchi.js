// Tedesco: pagine dei punti di partenza (Palau, Cannigione). Orari, prezzi e moli dal listino e da sito.js.
import { cifra } from '../formato.js';
import { regole, offerte } from '../prenotazioni.js';
import { escursioni } from './escursioni.js';
import { sito } from './sito.js';
import { breve, escursioniDaImbarco, prezzoMinimo, honda, palauMattina, mezzaMattina, mezzaPomeriggio } from '../traduzioni.js';

const nomiTurni = { giornata: 'Ganzer Tag', mattina: 'Vormittag', pomeriggio: 'Nachmittag', tramonto: 'Bei Sonnenuntergang' };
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
