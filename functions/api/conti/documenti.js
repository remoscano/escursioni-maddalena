// Lettura di scontrini e fatture (Remo, 8 dicembre 2026: i file NON si salvano).
// POST /api/conti/documenti (multipart, campo "file") → { stato, lettura | messaggio }
// Il file resta solo in memoria il tempo della lettura: non si scrive nel database né altrove, e alla fine della richiesta non c'è più.
import { registra } from '../../_lib/db.js';
import { richiedi } from '../../_lib/accessi.js';
import { fileDaLeggere, leggiDocumento } from '../../_lib/conti.js';
import { Errore, json, controllaOrigine } from '../../_lib/util.js';

export async function onRequestPost({ request, env }) {
  controllaOrigine(request);
  const u = await richiedi(env.DB, request, ['gestione', 'skipper']);
  if (!(request.headers.get('Content-Type') || '').includes('multipart/form-data')) throw new Errore(415, 'Formato della richiesta non valido.');
  if (Number(request.headers.get('Content-Length') || 0) > 2_500_000) throw new Errore(413, 'Il file è troppo grande: massimo 1,8 MB.');
  let modulo;
  try { modulo = await request.formData(); } catch { throw new Errore(400, 'File non leggibile.'); }
  const file = await fileDaLeggere(modulo.get('file'));
  const esito = await leggiDocumento(env, file);
  await registra(env.DB, `${u.ruolo}:${u.id}`, 'scontrino-letto', { esito: esito.stato });
  return json({ stato: esito.stato, lettura: esito.lettura ?? null, messaggio: esito.messaggio ?? null });
}
