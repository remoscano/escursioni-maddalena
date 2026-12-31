// /llms.txt: riassunto del sito per gli assistenti AI (ChatGPT, Claude, Perplexity...), nel formato proposto su llmstxt.org.
// Tutto arriva dai file in src/data (escursioni, porti, regole): se cambia un prezzo o un porto, cambia anche qui.
import { sito } from '../data/sito.js';
import { escursioni } from '../data/escursioni.js';
import { pagineImbarco } from '../data/imbarchi.js';
import { lingueSito } from '../data/lingua.js';
import { regole, portiEsclusive } from '../data/prenotazioni.js';
import { cifra } from '../data/formato.js';
import { getCollection } from 'astro:content';
import { pubblicati, urlArticolo } from '../data/blog.js';

export async function GET() {
  // Blog: una riga per ogni articolo pubblicato (regola di Remo: llms.txt sempre aggiornato).
  const articoli = pubblicati(await getCollection('blog'), null);
  const base = sito.url.replace(/\/$/, '');
  const link = (titolo, percorso, nota) => `- [${titolo}](${base}${percorso})${nota ? `: ${nota}` : ''}`;
  const principali = pagineImbarco.filter((p) => !p.soloEsclusive && !p.noleggio && !p.approfondimento);
  const noleggio = pagineImbarco.filter((p) => p.noleggio);
  const esclusive = pagineImbarco.filter((p) => p.soloEsclusive);
  const approfondimenti = pagineImbarco.filter((p) => p.approfondimento);
  // Listino completo, dalla pagina dei prezzi (stessi numeri di prenotazioni.js).
  const tabelle = approfondimenti.find((p) => p.tabelle)?.tabelle ?? [];
  const nomeDi = (t) => (t.sunsetEsclusiva ? 'Sunset in esclusiva' : escursioni.find((e) => e.slug === t.slug)?.titolo);
  const riga = (t, r) => (t.tipo === 'persona'
    ? `${r.periodo}: ${cifra(r.adulto)} € intero, ${cifra(r.bambino)} € ridotto (0-10 anni)`
    : `${r.periodo}: ${cifra(r.barca)} € per tutto il gommone, carburante a parte`);
  const prenotare = regole.attive
    ? link('Prenota online', '/prenota/', "scegli escursione, punto d'imbarco, giorno e persone, e paghi con carta o PayPal")
    : link('Richiesta su WhatsApp', '/richiesta/', "scegli escursione, giorno, persone e punto d'imbarco: il messaggio è già pronto da inviare");

  const testo = `# ${sito.nome}

> Escursioni in gommone con skipper nell'Arcipelago di La Maddalena (Sardegna, Parco Nazionale): giro delle isole (Tour delle 7 isole), mezza giornata, aperitivo al tramonto (Sunset), tour privato in esclusiva e Corsica. Si parte da La Maddalena, Palau e Cannigione; le escursioni in esclusiva partono anche da ${portiEsclusive.map((p) => p.nome).join(', ')}. Stagione dal ${regole.stagione.dal} al ${regole.stagione.al}.

Fatti utili:
- ${sito.regole.ticketParcoInfo}
- Alla Spiaggia Rosa di Budelli non si sbarca e non si fa il bagno: si vede dal mare.
- Tour delle 7 isole: ${sito.pranzo7.breve} (non incluso nel prezzo).
- Nelle escursioni in esclusiva (tour privato, Corsica, Sunset in esclusiva) il carburante è a parte.
- Bambini di qualsiasi età; fino a 10 anni pagano il ridotto nelle uscite di gruppo.
- La Corsica si fa solo in esclusiva e serve un documento valido per l'espatrio.
- ${sito.regole.maltempo}

## Escursioni

${escursioni.map((e) => link(e.titoloPagina ?? e.titolo, `/escursioni/${e.indirizzo}/`, e.descrizioneSeo)).join('\n')}

## Punti d'imbarco

${principali.map((p) => link(p.titoloPagina, p.href, p.breve)).join('\n')}

## Porti delle escursioni in esclusiva

${esclusive.map((p) => link(p.titoloPagina, p.href, p.breve)).join('\n')}

## Noleggio gommone con skipper

${noleggio.map((p) => link(p.titoloPagina, p.href, p.descrizioneSeo)).join('\n')}

## Guide e prezzi

${approfondimenti.map((p) => link(p.titoloPagina, p.href, p.descrizioneSeo)).join('\n')}

${articoli.length ? `## Blog\n\n${articoli.map((a) => link(`${a.data.titolo}${a.data.lingua === 'it' ? '' : ` (${a.data.lingua.toUpperCase()})`}`, urlArticolo(a), a.data.descrizione)).join('\n')}\n\n` : ''}## Listino 2027 (stesso prezzo da tutti i porti; ticket del Parco incluso)

${tabelle.map((t) => `- ${nomeDi(t)}: ${t.righe.map((r) => riga(t, r)).join('; ')}`).join('\n')}

## Prenotare e informazioni

${prenotare}
${link('Tutte le escursioni', '/escursioni/')}
${link('I gommoni e lo skipper', '/gommone/')}
${link('Info utili', '/info-utili/', 'moli, ritrovo, cosa portare, regole del Parco')}
${link('Domande frequenti', '/domande-frequenti/', 'prezzi, pranzo, maltempo, cancellazione, bambini')}
${link('Condizioni di prenotazione', '/condizioni/')}
${link('Contatti', '/contatti/', `WhatsApp e telefono ${sito.contatti.telefonoVisibile}, email ${sito.contatti.email}; rispondiamo ${sito.contatti.orariRisposta}`)}

## Altre lingue

${lingueSito.filter((l) => l.codice !== 'it').map((l) => link(l.nome, l.home)).join('\n')}
`;
  return new Response(testo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
