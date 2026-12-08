// Entrate e spese scritte a mano (con o senza scontrino).
// GET    /api/conti/movimenti?anno=&barca=&tipo= → elenco della stagione (1 novembre dell'anno prima – 31 ottobre) (la gestione vede tutto; skipper e altri solo i propri degli ultimi 30 giorni)
// POST   /api/conti/movimenti { id?, tipo, data, barca, categoria, importo, aliquota_iva, iva_detraibile, fornitore, descrizione, documento_id, nel_rendiconto }
// DELETE /api/conti/movimenti?id=
import { regole } from '../../../src/data/prenotazioni.js';
import { tutte, prima, esegui, registra } from '../../_lib/db.js';
import { richiedi } from '../../_lib/accessi.js';
import { datiMovimento, vistaMovimento } from '../../_lib/conti.js';
import { periodoStagione, stagioneDi } from '../../../src/data/conti.js';
import { Errore, json, leggiJson, controllaOrigine, dataValida, oraRoma, aggiungiGiorni } from '../../_lib/util.js';

const RUOLI = ['gestione', 'skipper'];
const chiDi = (u) => `${u.ruolo}:${u.id}`;
const limite = () => aggiungiGiorni(oraRoma().data, -regole.spese.giorniModifica);

function controllaData(u, data) {
  if (!dataValida(data)) throw new Errore(400, 'Data non valida.');
  if (data > aggiungiGiorni(oraRoma().data, u.ruolo === 'gestione' ? 400 : 0)) throw new Errore(400, 'La data è nel futuro.');
  if (u.ruolo !== 'gestione' && data < limite()) throw new Errore(403, `Puoi scrivere solo gli ultimi ${regole.spese.giorniModifica} giorni: per date più vecchie chiedi all'ufficio.`);
}

export async function onRequestGet({ request, env }) {
  const u = await richiedi(env.DB, request, RUOLI);
  const q = new URL(request.url).searchParams;
  const anno = Number(q.get('anno')) || stagioneDi(oraRoma().data);
  const filtri = { ...periodoStagione(anno), barca: q.get('barca') || '', tipo: q.get('tipo') || '', chi: chiDi(u) };
  if (u.ruolo !== 'gestione') { filtri.dal = limite(); filtri.al = oraRoma().data; }
  const righe = await tutte(env.DB, `SELECT m.*, d.nome AS documento_nome FROM movimenti m LEFT JOIN documenti d ON d.id = m.documento_id
      WHERE m.data BETWEEN :dal AND :al AND (:barca = '' OR m.barca = :barca) AND (:tipo = '' OR m.tipo = :tipo)
        ${u.ruolo === 'gestione' ? '' : 'AND m.creato_da = :chi'}
      ORDER BY m.data DESC, m.id DESC LIMIT 2000`, filtri);
  return json({ movimenti: righe.map(vistaMovimento) });
}

export async function onRequestPost({ request, env }) {
  controllaOrigine(request);
  const u = await richiedi(env.DB, request, RUOLI);
  const b = await leggiJson(request, 6000);
  const d = datiMovimento(b);
  controllaData(u, b.data);
  if (u.ruolo !== 'gestione' && d.tipo !== 'spesa') throw new Errore(403, 'Dall\'app di bordo si scrivono solo le spese.');
  if (d.documento) {
    const doc = await prima(env.DB, 'SELECT id, caricato_da FROM documenti WHERE id = :id', { id: d.documento });
    if (!doc || (u.ruolo !== 'gestione' && doc.caricato_da !== chiDi(u))) throw new Errore(404, 'Documento non trovato.');
  }
  const p = { ...d, data: b.data, chi: chiDi(u), nome: u.nome, ora: new Date().toISOString() };
  let id = Number(b.id) || 0;
  if (id) {
    const m = await prima(env.DB, 'SELECT * FROM movimenti WHERE id = :id', { id });
    if (!m || (u.ruolo !== 'gestione' && m.creato_da !== chiDi(u))) throw new Errore(404, 'Movimento non trovato.');
    if (u.ruolo !== 'gestione') controllaData(u, m.data);
    await esegui(env.DB, `UPDATE movimenti SET tipo = :tipo, data = :data, barca = :barca, categoria = :categoria, descrizione = :descrizione,
        fornitore = :fornitore, importo = :importo, aliquota_iva = :aliquota, iva_detraibile = :detraibile, documento_id = :documento, nel_rendiconto = :nelRendiconto, aggiornato_il = :ora
        WHERE id = :id`, { ...p, id });
  } else {
    const r = await esegui(env.DB, `INSERT INTO movimenti (tipo, data, barca, categoria, descrizione, fornitore, importo, aliquota_iva, iva_detraibile, documento_id, nel_rendiconto, creato_da, creato_da_nome)
        VALUES (:tipo, :data, :barca, :categoria, :descrizione, :fornitore, :importo, :aliquota, :detraibile, :documento, :nelRendiconto, :chi, :nome)`, p);
    id = r.meta.last_row_id;
  }
  await registra(env.DB, chiDi(u), b.id ? 'movimento-modificato' : 'movimento-creato', { id, tipo: d.tipo, importo: d.importo });
  const m = await prima(env.DB, 'SELECT m.*, d.nome AS documento_nome FROM movimenti m LEFT JOIN documenti d ON d.id = m.documento_id WHERE m.id = :id', { id });
  return json({ ok: true, movimento: vistaMovimento(m) });
}

export async function onRequestDelete({ request, env }) {
  controllaOrigine(request);
  const u = await richiedi(env.DB, request, RUOLI);
  const id = Number(new URL(request.url).searchParams.get('id')) || 0;
  const m = await prima(env.DB, 'SELECT * FROM movimenti WHERE id = :id', { id });
  if (!m || (u.ruolo !== 'gestione' && m.creato_da !== chiDi(u))) throw new Errore(404, 'Movimento non trovato.');
  if (u.ruolo !== 'gestione') controllaData(u, m.data);
  await esegui(env.DB, 'DELETE FROM movimenti WHERE id = :id', { id });
  if (m.documento_id && !(await prima(env.DB, 'SELECT id FROM movimenti WHERE documento_id = :d', { d: m.documento_id }))) {
    await esegui(env.DB, 'DELETE FROM documenti WHERE id = :d', { d: m.documento_id });
  }
  await registra(env.DB, chiDi(u), 'movimento-cancellato', { id, tipo: m.tipo, importo: m.importo });
  return json({ ok: true });
}
