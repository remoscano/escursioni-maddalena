// Conti della stagione: archivio di scontrini e fatture, lettura automatica (Cloudflare Workers AI) e conteggi della dashboard.
import { gommoni } from '../../src/data/prenotazioni.js';
import {
  COMUNE, categorieSpesa, categorieEntrata, aliquoteIva, ivaDi, ivaDetraibile, stimaCommissioniPiattaforme, canaliSenzaCommissione, periodoStagione,
} from '../../src/data/conti.js';
import { tutte, prima, esegui } from './db.js';
import { Errore } from './util.js';

export const barcheConti = () => [...gommoni.map((g) => ({ id: g.id, nome: g.nome })), { id: COMUNE, nome: 'Spese comuni' }];
export const nomeBarca = (id) => (id === COMUNE ? 'Spese comuni' : gommoni.find((g) => g.id === id)?.nome ?? id);
export const barcaValida = (id) => id === COMUNE || gommoni.some((g) => g.id === id);

// ---------- Archivio dei documenti ----------
// I file stanno nel database (colonna "contenuto", fino a 1,8 MB: il browser riduce le foto prima di mandarle).
// Se un giorno si collega un archivio R2 con il nome DOCUMENTI in wrangler.toml, i file nuovi vanno lì.
export const MAX_FILE = 1_800_000;
export const TIPI_AMMESSI = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

export async function salvaDocumento(env, file, chi) {
  if (!file || typeof file.arrayBuffer !== 'function') throw new Errore(400, 'Nessun file ricevuto.');
  const tipo = file.type || 'application/octet-stream';
  if (!TIPI_AMMESSI.includes(tipo)) throw new Errore(415, 'Carica una foto (JPG, PNG) o un PDF.');
  if (file.size > MAX_FILE) throw new Errore(413, 'Il file è troppo grande: massimo 1,8 MB. Per i PDF lunghi carica solo la pagina col totale.');
  const byte = new Uint8Array(await file.arrayBuffer());
  const nome = String(file.name || 'documento').replace(/[^\p{L}\p{N}._ -]/gu, '').slice(0, 120) || 'documento';
  let chiave = null, contenuto = byte;
  if (env.DOCUMENTI) {
    chiave = `conti/${Date.now()}-${crypto.randomUUID()}`;
    await env.DOCUMENTI.put(chiave, byte, { httpMetadata: { contentType: tipo } });
    contenuto = null;
  }
  const r = await esegui(env.DB, `INSERT INTO documenti (nome, tipo, dimensione, contenuto, chiave, caricato_da)
                                  VALUES (:nome, :tipo, :dim, :contenuto, :chiave, :chi)`, { nome, tipo, dim: byte.length, contenuto, chiave, chi });
  return { id: r.meta.last_row_id, nome, tipo, byte };
}

export async function leggiFileDocumento(env, d) {
  if (d.chiave && env.DOCUMENTI) {
    const o = await env.DOCUMENTI.get(d.chiave);
    return o ? new Uint8Array(await o.arrayBuffer()) : null;
  }
  if (d.contenuto == null) return null;
  return d.contenuto instanceof Uint8Array ? d.contenuto : new Uint8Array(d.contenuto);
}

// ---------- Lettura automatica ----------
// Modello con la vista di Workers AI. Le foto vanno al modello così come sono; i PDF prima diventano testo (toMarkdown).
const MODELLO = '@cf/google/gemma-4-26b-a4b-it';

const ISTRUZIONI = `Sei un contabile italiano. Leggi questo scontrino, ricevuta o fattura e rispondi SOLO con un oggetto JSON con queste chiavi:
"data" (AAAA-MM-GG, la data del documento),
"totale" (numero, il totale pagato IVA inclusa, in euro, con il punto per i decimali),
"aliquota_iva" (numero: 22, 10, 5, 4 oppure 0; se ci sono più aliquote metti quella dell'importo più grande),
"fornitore" (nome del negozio o dell'azienda che ha emesso il documento),
"descrizione" (cosa è stato comprato, al massimo 8 parole),
"categoria" (una tra: ${categorieSpesa.map((c) => c.id).join(', ')}),
"litri" (numero, solo se è un rifornimento di carburante, altrimenti null).
Le categorie: carburante = benzina, gasolio, distributori; bevande = bar, supermercato, cibo e bevande per gli ospiti;
manutenzione = ricambi, officina, cantiere, pulizia della barca; posto = porto, ormeggio; marketing = pubblicità, stampa, volantini;
commercialista = consulenze; varie = tutto il resto. Se un dato non si legge, metti null. Non scrivere nient'altro oltre al JSON.`;

const testoRisposta = (r) => {
  if (!r) return '';
  if (typeof r === 'string') return r;
  if (typeof r.response === 'string') return r.response;
  if (r.response && typeof r.response === 'object') return JSON.stringify(r.response);
  const c = r.choices?.[0]?.message?.content;
  if (typeof c === 'string') return c;
  if (Array.isArray(c)) return c.map((x) => x.text || '').join('');
  return '';
};

function base64(byte) {
  let s = '';
  for (let i = 0; i < byte.length; i += 0x8000) s += String.fromCharCode(...byte.subarray(i, i + 0x8000));
  return btoa(s);
}

// Pulisce quello che il modello ha letto: si tiene solo ciò che ha senso, il resto lo scrive la persona.
export function pulisciLettura(grezzo) {
  const testo = String(grezzo || '');
  const m = testo.match(/\{[\s\S]*\}/);
  if (!m) return null;
  let o;
  try { o = JSON.parse(m[0]); } catch { return null; }
  const numero = (v) => {
    if (v === null || v === undefined || v === '') return null;
    const n = Number(String(v).replace(/[^\d,.-]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'));
    return Number.isFinite(n) && n >= 0 && n < 100000 ? Math.round(n * 100) / 100 : null;
  };
  const data = typeof o.data === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.data.trim()) ? o.data.trim() : null;
  const aliquota = aliquoteIva.includes(Number(o.aliquota_iva)) ? Number(o.aliquota_iva) : null;
  const categoria = categorieSpesa.some((c) => c.id === o.categoria) ? o.categoria : null;
  const corto = (v, n) => (typeof v === 'string' && v.trim() ? v.trim().replace(/\s+/g, ' ').slice(0, n) : null);
  return {
    data, totale: numero(o.totale), aliquota, categoria,
    fornitore: corto(o.fornitore, 120), descrizione: corto(o.descrizione, 200), litri: numero(o.litri),
  };
}

export async function leggiDocumento(env, { tipo, byte, nome }) {
  if (!env.AI) return { stato: 'non-attiva', messaggio: 'La lettura automatica non è attiva: compila i campi a mano.' };
  try {
    let risposta;
    if (tipo === 'application/pdf') {
      const [md] = await env.AI.toMarkdown([{ name: nome || 'documento.pdf', blob: new Blob([byte], { type: tipo }) }]);
      const testo = String(md?.data || '').slice(0, 12000);
      if (!testo.trim()) return { stato: 'vuota', messaggio: 'Nel PDF non c\'è testo da leggere: compila i campi a mano.' };
      risposta = await env.AI.run(MODELLO, { messages: [{ role: 'user', content: `${ISTRUZIONI}\n\nDocumento:\n${testo}` }], max_tokens: 400, temperature: 0 });
    } else {
      const url = `data:${tipo};base64,${base64(byte)}`;
      risposta = await env.AI.run(MODELLO, {
        messages: [{ role: 'user', content: [{ type: 'text', text: ISTRUZIONI }, { type: 'image_url', image_url: { url } }] }],
        max_tokens: 400, temperature: 0,
      });
    }
    const lettura = pulisciLettura(testoRisposta(risposta));
    if (!lettura || (lettura.totale === null && !lettura.data && !lettura.fornitore)) {
      return { stato: 'vuota', messaggio: 'Non sono riuscito a leggere il documento: compila i campi a mano.' };
    }
    return { stato: 'ok', lettura };
  } catch (e) {
    console.error('Lettura automatica non riuscita', e?.message || e);
    return { stato: 'errore', messaggio: 'La lettura automatica non ha funzionato questa volta: compila i campi a mano.' };
  }
}

// ---------- Movimenti ----------
const centesimi = (v, campo) => {
  const n = Number(String(v ?? '').replace(/\s/g, '').replace(',', '.'));
  if (!Number.isFinite(n) || n <= 0 || n > 200000) throw new Errore(400, `Importo non valido: ${campo}.`);
  return Math.round(n * 100);
};

export function datiMovimento(b) {
  const tipo = b.tipo === 'entrata' ? 'entrata' : b.tipo === 'spesa' ? 'spesa' : null;
  if (!tipo) throw new Errore(400, 'Scegli se è un\'entrata o una spesa.');
  const categorie = tipo === 'spesa' ? categorieSpesa : categorieEntrata;
  if (!categorie.some((c) => c.id === b.categoria)) throw new Errore(400, 'Scegli la categoria.');
  if (!barcaValida(b.barca)) throw new Errore(400, 'Scegli il gommone (o "Spese comuni").');
  if (tipo === 'entrata' && b.barca === COMUNE) throw new Errore(400, 'Le entrate vanno su un gommone.');
  const aliquota = Number(b.aliquota_iva ?? 22);
  if (!aliquoteIva.includes(aliquota)) throw new Errore(400, 'Aliquota IVA non valida.');
  const corto = (v, n) => (typeof v === 'string' ? v.trim().replace(/\s+/g, ' ').slice(0, n) : '') || null;
  return {
    tipo, categoria: b.categoria, barca: b.barca, importo: centesimi(b.importo, 'importo'), aliquota,
    detraibile: tipo === 'spesa' && (b.iva_detraibile === undefined ? ivaDetraibile(b.categoria) : Boolean(b.iva_detraibile)) && aliquota > 0 ? 1 : 0,
    descrizione: corto(b.descrizione, 300), fornitore: corto(b.fornitore, 120),
    documento: Number(b.documento_id) || null,
    nelRendiconto: tipo === 'spesa' && Boolean(b.nel_rendiconto) ? 1 : 0,
  };
}

export const vistaMovimento = (m) => ({
  id: m.id, tipo: m.tipo, data: m.data, barca: m.barca, gommone: nomeBarca(m.barca), categoria: m.categoria,
  descrizione: m.descrizione, fornitore: m.fornitore, importo: m.importo / 100, aliquotaIva: m.aliquota_iva,
  ivaDetraibile: Boolean(m.iva_detraibile), nelRendiconto: Boolean(m.nel_rendiconto), documentoId: m.documento_id, documentoNome: m.documento_nome ?? null,
  creatoDa: m.creato_da, creatoDaNome: m.creato_da_nome, creatoIl: m.creato_il,
});

// ---------- Conteggi della dashboard ----------
// Tutto in centesimi. "fatto" = escursioni con data fino a oggi; "prenotato" = confermate con data futura.
export async function conteggi(db, { anno, oggi }) {
  const { dal, al } = periodoStagione(anno);
  const [pren, rend, mov, obiettivi] = await Promise.all([
    tutte(db, `SELECT data, barca, escursione, turno, canale, adulti, bambini, neonati, totale, rimborsato, provvigione
               FROM prenotazioni WHERE data BETWEEN :dal AND :al AND stato IN ('confermata', 'da_verificare')`, { dal, al }),
    tutte(db, 'SELECT data, barca, carburante, bevande, cibo, altro FROM rendiconti WHERE data BETWEEN :dal AND :al', { dal, al }),
    tutte(db, 'SELECT tipo, data, barca, categoria, importo, aliquota_iva, iva_detraibile FROM movimenti WHERE data BETWEEN :dal AND :al AND nel_rendiconto = 0', { dal, al }),
    tutte(db, 'SELECT barca, voce, mese, valore FROM obiettivi WHERE anno = :anno', { anno }),
  ]);

  const vuoto = () => ({ ricavi: 0, prenotato: 0, uscite: new Set(), passeggeri: 0, spese: 0, ivaDetraibile: 0, perCategoria: {}, perMese: {} });
  const barche = new Map(barcheConti().map((b) => [b.id, vuoto()]));
  const di = (id) => { if (!barche.has(id)) barche.set(id, vuoto()); return barche.get(id); };
  const mese = (data) => Number(data.slice(5, 7));
  const perMese = (b, m) => (b.perMese[m] ??= { ricavi: 0, prenotato: 0, spese: 0 });
  const spesa = (id, data, categoria, importo, iva) => {
    if (!importo) return;
    const b = di(id);
    b.spese += importo; b.ivaDetraibile += iva;
    b.perCategoria[categoria] = (b.perCategoria[categoria] || 0) + importo;
    perMese(b, mese(data)).spese += importo;
  };

  for (const p of pren) {
    const b = di(p.barca);
    const importo = p.totale - (p.rimborsato || 0);
    const persone = p.adulti + p.bambini + p.neonati;
    if (p.data <= oggi) {
      b.ricavi += importo; b.passeggeri += persone; b.uscite.add(`${p.data}|${p.escursione}|${p.turno}`);
      perMese(b, mese(p.data)).ricavi += importo;
    } else {
      b.prenotato += importo; perMese(b, mese(p.data)).prenotato += importo;
    }
    // Commissioni: provvigione vera delle strutture; stima per le piattaforme inserite a mano.
    let comm = p.provvigione || 0;
    const esterno = !['sito', 'struttura', 'link-struttura'].includes(p.canale) && !canaliSenzaCommissione.includes(p.canale);
    if (esterno) comm += Math.round((importo * stimaCommissioniPiattaforme) / 100);
    if (p.data <= oggi) spesa(p.barca, p.data, 'commissioni', comm, 0);
  }
  // Spese di bordo scritte dagli skipper: carburante; bevande e cibo; altro. IVA al 22% detraibile (scontrini e fatture).
  for (const r of rend) {
    spesa(r.barca, r.data, 'carburante', r.carburante, ivaDi(r.carburante, 22));
    spesa(r.barca, r.data, 'bevande', r.bevande + r.cibo, ivaDi(r.bevande + r.cibo, 22));
    spesa(r.barca, r.data, 'varie', r.altro, ivaDi(r.altro, 22));
  }
  for (const m of mov) {
    if (m.tipo === 'spesa') spesa(m.barca, m.data, m.categoria, m.importo, m.iva_detraibile ? ivaDi(m.importo, m.aliquota_iva) : 0);
    else { const b = di(m.barca); b.ricavi += m.importo; perMese(b, mese(m.data)).ricavi += m.importo; }
  }

  // Obiettivi.
  const ob = new Map();
  for (const o of obiettivi) {
    const x = ob.get(o.barca) ?? { ricaviMese: {}, uscite: 0, passeggeri: 0, spese: {} };
    if (o.voce === 'ricavi') x.ricaviMese[o.mese] = o.valore;
    else if (o.voce === 'uscite') x.uscite = o.valore;
    else if (o.voce === 'passeggeri') x.passeggeri = o.valore;
    else if (o.voce.startsWith('spesa:')) x.spese[o.voce.slice(6)] = o.valore;
    ob.set(o.barca, x);
  }
  return { barche, obiettivi: ob };
}

// EBITDA (netto IVA): ricavi senza IVA meno spese senza l'IVA che si recupera. Le escursioni si considerano al 22%.
export const ebitda = (ricavi, spese, ivaDetraibileSpese) => ricavi - ivaDi(ricavi, 22) - (spese - ivaDetraibileSpese);

export async function salvaObiettivi(db, anno, barca, dati) {
  const righe = [];
  const intero = (v, max) => { const n = Math.round(Number(String(v ?? 0).replace(',', '.'))); return Number.isFinite(n) && n >= 0 && n <= max ? n : null; };
  for (const [m, v] of Object.entries(dati.ricaviMese || {})) {
    const mese = Number(m), n = intero(v, 10_000_000);
    if (mese >= 1 && mese <= 12 && n !== null) righe.push(['ricavi', mese, n * 100]);
  }
  for (const voce of ['uscite', 'passeggeri']) { const n = intero(dati[voce], 100000); if (n !== null) righe.push([voce, 0, n]); }
  for (const [c, v] of Object.entries(dati.spese || {})) {
    const n = intero(v, 10_000_000);
    if (categorieSpesa.some((x) => x.id === c) && n !== null) righe.push([`spesa:${c}`, 0, n * 100]);
  }
  for (const [voce, mese, valore] of righe) {
    await esegui(db, `INSERT INTO obiettivi (anno, barca, voce, mese, valore) VALUES (:anno, :barca, :voce, :mese, :valore)
                      ON CONFLICT (anno, barca, voce, mese) DO UPDATE SET valore = :valore`, { anno, barca, voce, mese, valore });
  }
  return righe.length;
}

export const documentoDi = (db, id) => prima(db, 'SELECT * FROM documenti WHERE id = :id', { id });
