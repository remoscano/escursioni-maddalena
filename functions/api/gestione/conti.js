// Dashboard dei conti: obiettivi contro realizzato, per gommone e per tutta la flotta.
// GET  /api/gestione/conti?anno= → tutto quello che serve alla scheda Conti
// POST /api/gestione/conti { anno, barca, ricaviMese: {5: euro, ...}, uscite, passeggeri, spese: {categoria: euro} } → salva gli obiettivi
//      /api/gestione/conti { commissioni: { GetYourGuide: 25, ... } } → salva le percentuali di commissione dei canali
import { categorieSpesa, categorieEntrata, aliquoteIva, mesiStagione, canaliCommissione, COMUNE, ordineMesi, periodoStagione, stagioneDi } from '../../../src/data/conti.js';
import { registra } from '../../_lib/db.js';
import { richiedi } from '../../_lib/accessi.js';
import { conteggi, ebitda, salvaObiettivi, salvaCommissioni, barcheConti, barcaValida } from '../../_lib/conti.js';
import { Errore, json, leggiJson, controllaOrigine, oraRoma } from '../../_lib/util.js';

const e = (c) => Math.round(c) / 100;

function riepilogo(b, o) {
  const obRicavi = Object.values(o?.ricaviMese ?? {}).reduce((s, x) => s + x, 0);
  const obSpese = Object.values(o?.spese ?? {}).reduce((s, x) => s + x, 0);
  const obIva = Object.entries(o?.spese ?? {}).reduce((s, [c, x]) => s + (categorieSpesa.find((k) => k.id === c)?.iva ? Math.round((x * 22) / 122) : 0), 0);
  // Mesi in ordine di stagione (da novembre a ottobre): sempre quelli da maggio a ottobre, gli altri solo se hanno qualcosa.
  const mesi = [];
  for (const m of ordineMesi) {
    const r = b.perMese[m], om = o?.ricaviMese?.[m] ?? 0;
    if (r || om || mesiStagione.includes(m)) mesi.push({ mese: m, ricavi: e(r?.ricavi ?? 0), prenotato: e(r?.prenotato ?? 0), spese: e(r?.spese ?? 0), obiettivo: e(om) });
  }
  const categorie = {};
  for (const c of categorieSpesa) {
    const speso = b.perCategoria[c.id] ?? 0, budget = o?.spese?.[c.id] ?? 0;
    if (speso || budget) categorie[c.id] = { speso: e(speso), budget: e(budget) };
  }
  return {
    ricavi: e(b.ricavi), prenotato: e(b.prenotato), uscite: b.uscite.size, passeggeri: b.passeggeri,
    spese: e(b.spese), ebitda: e(ebitda(b.ricavi, b.spese, b.ivaDetraibile)),
    obiettivo: {
      ricavi: e(obRicavi), uscite: o?.uscite ?? 0, passeggeri: o?.passeggeri ?? 0, spese: e(obSpese), ebitda: e(ebitda(obRicavi, obSpese, obIva)),
      ricaviMese: Object.fromEntries(Object.entries(o?.ricaviMese ?? {}).map(([m, v]) => [m, e(v)])),
      spese_categorie: Object.fromEntries(Object.entries(o?.spese ?? {}).map(([c, v]) => [c, e(v)])),
    },
    mesi, categorie,
  };
}

export async function onRequestGet({ request, env }) {
  await richiedi(env.DB, request, 'gestione');
  const oggi = oraRoma().data;
  const anno = Number(new URL(request.url).searchParams.get('anno')) || Math.max(stagioneDi(oggi), 2027);
  if (anno < 2026 || anno > 2100) throw new Errore(400, 'Anno non valido.');
  const { barche, obiettivi, canali, percentuali } = await conteggi(env.DB, { anno, oggi });
  // Flotta = somma di tutti i gommoni e delle spese comuni.
  const flotta = { ricavi: 0, prenotato: 0, uscite: new Set(), passeggeri: 0, spese: 0, ivaDetraibile: 0, perCategoria: {}, perMese: {} };
  const obFlotta = { ricaviMese: {}, uscite: 0, passeggeri: 0, spese: {} };
  for (const [id, b] of barche) {
    flotta.ricavi += b.ricavi; flotta.prenotato += b.prenotato; flotta.passeggeri += b.passeggeri; flotta.spese += b.spese; flotta.ivaDetraibile += b.ivaDetraibile;
    for (const u of b.uscite) flotta.uscite.add(`${id}|${u}`);
    for (const [c, v] of Object.entries(b.perCategoria)) flotta.perCategoria[c] = (flotta.perCategoria[c] || 0) + v;
    for (const [m, v] of Object.entries(b.perMese)) {
      const f = (flotta.perMese[m] ??= { ricavi: 0, prenotato: 0, spese: 0 });
      f.ricavi += v.ricavi; f.prenotato += v.prenotato; f.spese += v.spese;
    }
  }
  for (const o of obiettivi.values()) {
    obFlotta.uscite += o.uscite; obFlotta.passeggeri += o.passeggeri;
    for (const [m, v] of Object.entries(o.ricaviMese)) obFlotta.ricaviMese[m] = (obFlotta.ricaviMese[m] || 0) + v;
    for (const [c, v] of Object.entries(o.spese)) obFlotta.spese[c] = (obFlotta.spese[c] || 0) + v;
  }
  return json({
    anno, oggi, periodo: periodoStagione(anno),
    barche: barcheConti(),
    categorieSpesa, categorieEntrata, aliquoteIva,
    commissioni: canaliCommissione.map((c) => ({ ...c, percentuale: percentuali[c.id] })),
    canali: [...canali.entries()].map(([id, c]) => ({ id, nome: id === 'struttura' ? 'Strutture partner' : canaliCommissione.find((x) => x.id === id)?.nome ?? id,
      prenotazioni: c.prenotazioni, lordo: e(c.lordo), commissioni: e(c.commissioni), percentuale: id === 'struttura' ? null : percentuali[id] ?? 0 }))
      .sort((a, b) => b.lordo - a.lordo),
    flotta: riepilogo(flotta, obFlotta),
    perBarca: Object.fromEntries(barcheConti().map((b) => [b.id, riepilogo(barche.get(b.id), obiettivi.get(b.id))])),
  });
}

export async function onRequestPost({ request, env }) {
  controllaOrigine(request);
  const u = await richiedi(env.DB, request, 'gestione');
  const b = await leggiJson(request, 8000);
  if (b.commissioni) {
    const n = await salvaCommissioni(env.DB, b.commissioni);
    await registra(env.DB, `gestione:${u.id}`, 'commissioni-salvate', { canali: n });
    return json({ ok: true });
  }
  const anno = Number(b.anno);
  if (!Number.isInteger(anno) || anno < 2026 || anno > 2100) throw new Errore(400, 'Anno non valido.');
  if (!barcaValida(b.barca)) throw new Errore(400, 'Gommone non valido.');
  if (b.barca === COMUNE) { b.ricaviMese = {}; b.uscite = 0; b.passeggeri = 0; }
  const n = await salvaObiettivi(env.DB, anno, b.barca, b);
  await registra(env.DB, `gestione:${u.id}`, 'obiettivi-salvati', { anno, barca: b.barca, voci: n });
  return json({ ok: true });
}
