// Scontrini e fatture.
// POST /api/conti/documenti (multipart, campo "file") → salva il file e prova a leggerlo: { documento, lettura | messaggio }
// GET  /api/conti/documenti?id= → il file (la gestione vede tutti; gli altri solo quelli che hanno caricato)
import { esegui, registra } from '../../_lib/db.js';
import { richiedi } from '../../_lib/accessi.js';
import { salvaDocumento, leggiDocumento, leggiFileDocumento, documentoDi } from '../../_lib/conti.js';
import { Errore, json, controllaOrigine } from '../../_lib/util.js';

const RUOLI = ['gestione', 'skipper'];
const chiDi = (u) => `${u.ruolo}:${u.id}`;

export async function onRequestPost({ request, env }) {
  controllaOrigine(request);
  const u = await richiedi(env.DB, request, RUOLI);
  if (!(request.headers.get('Content-Type') || '').includes('multipart/form-data')) throw new Errore(415, 'Formato della richiesta non valido.');
  if (Number(request.headers.get('Content-Length') || 0) > 2_500_000) throw new Errore(413, 'Il file è troppo grande: massimo 1,8 MB.');
  let modulo;
  try { modulo = await request.formData(); } catch { throw new Errore(400, 'File non leggibile.'); }
  const doc = await salvaDocumento(env, modulo.get('file'), chiDi(u));
  const esito = modulo.get('leggi') === '0' ? { stato: 'saltata' } : await leggiDocumento(env, doc);
  if (esito.lettura) await esegui(env.DB, 'UPDATE documenti SET lettura = :l WHERE id = :id', { l: JSON.stringify(esito.lettura), id: doc.id });
  await registra(env.DB, chiDi(u), 'documento-caricato', { id: doc.id, lettura: esito.stato });
  return json({ documento: { id: doc.id, nome: doc.nome, tipo: doc.tipo }, stato: esito.stato, lettura: esito.lettura ?? null, messaggio: esito.messaggio ?? null });
}

export async function onRequestGet({ request, env }) {
  const u = await richiedi(env.DB, request, RUOLI);
  const id = Number(new URL(request.url).searchParams.get('id')) || 0;
  const d = await documentoDi(env.DB, id);
  if (!d || (u.ruolo !== 'gestione' && d.caricato_da !== chiDi(u))) throw new Errore(404, 'Documento non trovato.');
  const byte = await leggiFileDocumento(env, d);
  if (!byte) throw new Errore(404, 'Il file non è più disponibile.');
  return new Response(byte, {
    headers: {
      'Content-Type': d.tipo, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff',
      'Content-Disposition': `inline; filename="${encodeURIComponent(d.nome)}"`,
      'Content-Security-Policy': "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox",
    },
  });
}
