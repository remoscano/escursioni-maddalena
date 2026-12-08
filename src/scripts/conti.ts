// Scheda "Conti e obiettivi" della gestione: dashboard obiettivi/realizzato, entrate e spese a mano, scontrini, obiettivi.
import { api, h, euro, dataBreve, oggiRoma } from './comune';
import { leggiScontrino, riempiDaLettura } from './scontrino';
import { scaricaXlsx } from './xlsx';

const NOMI_MESI = ['', 'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
const MESI_STAGIONE = [5, 6, 7, 8, 9, 10];
const intero = (n: number) => new Intl.NumberFormat('it-IT').format(Math.round(n));
const pct = (v: number, ob: number) => (ob > 0 ? Math.round((v / ob) * 100) : null);

// Barra di avanzamento: verde se l'obiettivo è raggiunto; per le spese rossa se si supera il budget.
function barra(valore: number, obiettivo: number, spesa = false) {
  const p = pct(valore, obiettivo);
  if (p === null) return '<span class="testo-2">—</span>';
  const classe = spesa ? (p > 100 ? ' avanzamento--oltre' : '') : p >= 100 ? ' avanzamento--fatto' : '';
  return `<span class="avanzamento${classe}" role="img" aria-label="${p}% dell'obiettivo"><span style="width:${Math.min(p, 100)}%"></span></span><span class="avanzamento__pct">${p}%</span>`;
}

export function avviaConti({ errore, pulisciErrore }: { errore: (e: unknown) => void; pulisciErrore: () => void }) {
  const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
  const filtri = $<HTMLFormElement>('[data-filtri-conti]');
  const modulo = $<HTMLFormElement>('[data-modulo-movimento]');
  const moduloOb = $<HTMLFormElement>('[data-modulo-obiettivi]');
  const moduloComm = $<HTMLFormElement>('[data-modulo-commissioni]');
  let dati: any = null;
  let movimenti: any[] = [];
  let pronto = false;

  const categorie = (tipo: string) => (tipo === 'entrata' ? dati.categorieEntrata : dati.categorieSpesa) as { id: string; nome: string; iva?: boolean }[];
  const nomeCat = (id: string) => [...dati.categorieSpesa, ...dati.categorieEntrata].find((c: any) => c.id === id)?.nome ?? id;
  const nomeBarca = (id: string) => dati.barche.find((b: any) => b.id === id)?.nome ?? id;

  function preparaModuli() {
    const annoOra = dati.anno;
    filtri.anno.innerHTML = [annoOra + 1, annoOra, annoOra - 1].filter((a) => a >= 2027).map((a) => `<option value="${a}"${a === annoOra ? ' selected' : ''}>${a}</option>`).join('');
    const opzioniBarche = dati.barche.map((b: any) => `<option value="${h(b.id)}">${h(b.nome)}</option>`).join('');
    $('[data-barche-conti-vista]').innerHTML = `<option value="flotta">Tutta la flotta</option>${opzioniBarche}`;
    document.querySelectorAll<HTMLSelectElement>('[data-barche-conti]').forEach((s) => (s.innerHTML = opzioniBarche));
    modulo.aliquota_iva.innerHTML = dati.aliquoteIva.map((a: number) => `<option value="${a}">${a}%</option>`).join('');
    aggiornaCategorie();
    modulo.data.value = oggiRoma();
    pronto = true;
  }

  function aggiornaCategorie() {
    const tipo = modulo.tipo.value;
    const attuale = modulo.categoria.value;
    modulo.categoria.innerHTML = categorie(tipo).map((c) => `<option value="${h(c.id)}">${h(c.nome)}</option>`).join('');
    if (categorie(tipo).some((c) => c.id === attuale)) modulo.categoria.value = attuale;
    const entrata = tipo === 'entrata';
    $('[data-riga-detraibile]').hidden = entrata;
    [...modulo.barca.options].forEach((o: HTMLOptionElement) => { if (o.value === 'comune') o.hidden = entrata; });
    if (entrata && modulo.barca.value === 'comune') modulo.barca.value = dati.barche[0].id;
    aggiornaDetraibile();
  }
  function aggiornaDetraibile() {
    const c = categorie(modulo.tipo.value).find((x) => x.id === modulo.categoria.value);
    (modulo.elements.namedItem('iva_detraibile') as HTMLInputElement).checked = Boolean(c?.iva) && modulo.aliquota_iva.value !== '0';
  }
  modulo.tipo.addEventListener('change', aggiornaCategorie);
  modulo.categoria.addEventListener('change', aggiornaDetraibile);
  modulo.aliquota_iva.addEventListener('change', aggiornaDetraibile);

  // ---------- Dashboard ----------
  async function carica() {
    pulisciErrore();
    const box = $('[data-conti]');
    box.innerHTML = '<p class="testo-2">Carico…</p>';
    try {
      const anno = pronto ? filtri.anno.value : '';
      dati = await api(`/api/gestione/conti${anno ? `?anno=${anno}` : ''}`);
      if (!pronto) preparaModuli();
      disegna();
      await caricaMovimenti();
      campiObiettivi();
      campiCommissioni();
    } catch (e) { box.innerHTML = ''; errore(e); }
  }

  function disegna() {
    const vista = filtri.vista.value || 'flotta';
    const r = vista === 'flotta' ? dati.flotta : dati.perBarca[vista];
    const o = r.obiettivo;
    const titolo = vista === 'flotta' ? 'Tutta la flotta' : nomeBarca(vista);
    const scheda = (nome: string, valore: string, obiettivo: string, barraHtml: string, nota = '', evidenza = false) =>
      `<div class="cifra${evidenza ? ' cifra--evidenza' : ''}"><span>${h(nome)}</span><strong>${valore}</strong><small>Obiettivo ${obiettivo}</small><div class="avanzamento-riga">${barraHtml}</div>${nota ? `<small>${nota}</small>` : ''}</div>`;
    const margineCassa = r.ricavi - r.spese;
    const mesi = r.mesi.map((x: any) => ({ m: x.mese, ...x }));
    const totMesi = mesi.reduce((t, x) => ({ ricavi: t.ricavi + x.ricavi, prenotato: t.prenotato + x.prenotato, obiettivo: t.obiettivo + x.obiettivo, spese: t.spese + x.spese }), { ricavi: 0, prenotato: 0, obiettivo: 0, spese: 0 });
    const cats = dati.categorieSpesa.filter((c: any) => r.categorie[c.id]).map((c: any) => ({ ...c, ...r.categorie[c.id] }));

    let html = `<h2 class="titolo-conti">${h(titolo)} · stagione ${dati.anno}</h2>
      <p class="testo-2" style="margin:-8px 0 14px">Dal 1 novembre ${dati.anno - 1} al 31 ottobre ${dati.anno}: le spese dell'inverno contano per la stagione che preparano.</p>
      <div class="cifre cifre-conti">
        ${scheda('Ricavi', euro(r.ricavi), euro(o.ricavi), barra(r.ricavi, o.ricavi), r.prenotato ? `In più ${euro(r.prenotato)} già prenotati` : '', true)}
        ${scheda('Spese', euro(r.spese), euro(o.spese), barra(r.spese, o.spese, true), 'Budget della stagione')}
        ${scheda('EBITDA (netto IVA)', euro(r.ebitda), euro(o.ebitda), barra(Math.max(0, r.ebitda), o.ebitda), `Margine di cassa ${euro(margineCassa)}`)}
        ${vista === 'comune' ? '' : scheda('Escursioni fatte', intero(r.uscite), intero(o.uscite), barra(r.uscite, o.uscite))}
        ${vista === 'comune' ? '' : scheda('Passeggeri', intero(r.passeggeri), intero(o.passeggeri), barra(r.passeggeri, o.passeggeri))}
      </div>`;

    if (vista !== 'comune') {
      html += `<div class="area-scheda"><h2>Ricavi mese per mese</h2><div class="tabella-box"><table class="tabella">
        <thead><tr><th>Mese</th><th class="num">Ricavi</th><th class="num">Già prenotato</th><th class="num">Obiettivo</th><th>Raggiunto</th><th class="num">Spese</th><th class="num">Margine</th></tr></thead>
        <tbody>${mesi.map((x) => `<tr><td>${NOMI_MESI[x.m]}</td><td class="num">${euro(x.ricavi)}</td><td class="num">${x.prenotato ? euro(x.prenotato) : '—'}</td><td class="num">${euro(x.obiettivo)}</td><td>${barra(x.ricavi, x.obiettivo)}</td><td class="num">${euro(x.spese)}</td><td class="num">${euro(x.ricavi - x.spese)}</td></tr>`).join('')}
        <tr class="riga-totale"><td>Totale</td><td class="num">${euro(totMesi.ricavi)}</td><td class="num">${euro(totMesi.prenotato)}</td><td class="num">${euro(totMesi.obiettivo)}</td><td>${barra(totMesi.ricavi, totMesi.obiettivo)}</td><td class="num">${euro(totMesi.spese)}</td><td class="num">${euro(totMesi.ricavi - totMesi.spese)}</td></tr></tbody></table></div>
        <p class="testo-2">I ricavi contano le escursioni già fatte (fino a oggi); "Già prenotato" sono quelle confermate nei giorni che devono ancora venire.</p></div>`;
    }

    if (vista === 'flotta') {
      html += `<div class="area-scheda"><h2>Gommone per gommone</h2><div class="tabella-box"><table class="tabella">
        <thead><tr><th>Gommone</th><th class="num">Ricavi</th><th>Su obiettivo</th><th class="num">Spese</th><th>Su budget</th><th class="num">EBITDA</th><th class="num">Obiettivo EBITDA</th><th class="num">Escursioni</th></tr></thead>
        <tbody>${dati.barche.map((b: any) => { const x = dati.perBarca[b.id]; return `<tr><td><button type="button" class="link-tabella" data-vista-barca="${h(b.id)}">${h(b.nome)}</button></td>
          <td class="num">${euro(x.ricavi)}</td><td>${barra(x.ricavi, x.obiettivo.ricavi)}</td><td class="num">${euro(x.spese)}</td><td>${barra(x.spese, x.obiettivo.spese, true)}</td>
          <td class="num">${euro(x.ebitda)}</td><td class="num">${euro(x.obiettivo.ebitda)}</td><td class="num">${b.id === 'comune' ? '—' : `${intero(x.uscite)} / ${intero(x.obiettivo.uscite)}`}</td></tr>`; }).join('')}</tbody></table></div></div>`;
    }

    html += `<div class="area-scheda"><h2>Spese per categoria</h2><div class="tabella-box"><table class="tabella">
      <thead><tr><th>Categoria</th><th class="num">Speso</th><th class="num">Budget</th><th>Usato</th><th class="num">Resta</th></tr></thead>
      <tbody>${cats.length ? cats.map((c: any) => `<tr${c.budget && c.speso > c.budget ? ' class="riga-mancante"' : ''}><td>${h(c.nome)}</td><td class="num">${euro(c.speso)}</td><td class="num">${c.budget ? euro(c.budget) : '—'}</td><td>${barra(c.speso, c.budget, true)}</td><td class="num">${c.budget ? euro(c.budget - c.speso) : '—'}</td></tr>`).join('') : '<tr><td class="vuota" colspan="5">Nessuna spesa e nessun budget.</td></tr>'}</tbody></table></div>
      <p class="testo-2">Entrano da sole: carburante, bevande e cibo dalle spese di bordo degli skipper; provvigioni delle strutture; commissioni dei canali, con le percentuali scritte qui sotto in "Commissioni dei canali".</p></div>`;
    if (vista === 'flotta') {
      html += `<div class="area-scheda"><h2>Vendite per canale</h2><div class="tabella-box"><table class="tabella">
        <thead><tr><th>Canale</th><th class="num">Prenotazioni</th><th class="num">Incassato</th><th class="num">Commissione</th><th class="num">Commissioni</th><th class="num">Resta</th></tr></thead>
        <tbody>${dati.canali.length ? dati.canali.map((c: any) => `<tr><td>${h(c.nome)}</td><td class="num">${intero(c.prenotazioni)}</td><td class="num">${euro(c.lordo)}</td><td class="num">${c.percentuale === null ? 'provvigione' : `${String(c.percentuale).replace('.', ',')}%`}</td><td class="num">${euro(c.commissioni)}</td><td class="num">${euro(c.lordo - c.commissioni)}</td></tr>`).join('')
          : '<tr><td class="vuota" colspan="6">Nessuna escursione fatta ancora in questa stagione.</td></tr>'}</tbody></table></div></div>`;
    }
    $('[data-conti]').innerHTML = html;
  }
  filtri.vista.addEventListener('change', () => { if (dati) { disegna(); caricaMovimenti(); } });
  filtri.addEventListener('submit', (ev) => { ev.preventDefault(); carica(); });
  $('[data-conti]').addEventListener('click', (ev) => {
    const b = (ev.target as Element).closest<HTMLElement>('[data-vista-barca]');
    if (!b) return;
    filtri.vista.value = b.dataset.vistaBarca!;
    disegna(); caricaMovimenti();
    filtri.scrollIntoView({ behavior: 'smooth' });
  });

  // ---------- Movimenti ----------
  async function caricaMovimenti() {
    const vista = filtri.vista.value;
    const d = await api(`/api/conti/movimenti?anno=${dati.anno}${vista && vista !== 'flotta' ? `&barca=${encodeURIComponent(vista)}` : ''}`);
    movimenti = d.movimenti;
    $('[data-movimenti]').innerHTML = `<div class="tabella-box"><table class="tabella">
      <thead><tr><th>Data</th><th>Tipo</th><th>Gommone</th><th>Categoria</th><th>Fornitore e descrizione</th><th class="num">Importo</th><th class="non-stampare"></th></tr></thead>
      <tbody>${movimenti.length ? movimenti.map((m) => `<tr><td>${h(dataBreve(m.data))}</td><td><span class="stato${m.tipo === 'entrata' ? ' stato--ok' : ''}">${m.tipo === 'entrata' ? 'Entrata' : 'Spesa'}</span></td>
        <td>${h(m.gommone)}</td><td>${h(nomeCat(m.categoria))}</td><td>${h(m.fornitore || '')}${m.fornitore && m.descrizione ? '<br>' : ''}<span class="testo-2">${h(m.descrizione || '')}</span><br><span class="testo-2">Scritto da ${h(m.creatoDaNome || m.creatoDa)}</span></td>
        <td class="num">${euro(m.importo)}<br><span class="testo-2">IVA ${m.aliquotaIva}%${m.tipo === 'spesa' ? (m.ivaDetraibile ? ' detraibile' : ' non detraibile') : ''}</span></td>
        <td class="non-stampare"><div class="azioni-riga"><button class="btn btn--bordo btn--piccolo" type="button" data-modifica-mov="${m.id}">Modifica</button><button class="btn btn--bordo btn--piccolo" type="button" data-cancella-mov="${m.id}">Cancella</button></div></td></tr>`).join('')
        : '<tr><td class="vuota" colspan="7">Niente ancora per questa vista.</td></tr>'}</tbody></table></div>`;
  }
  $('[data-movimenti]').addEventListener('click', async (ev) => {
    const t = ev.target as Element;
    const canc = t.closest<HTMLElement>('[data-cancella-mov]');
    const mod = t.closest<HTMLElement>('[data-modifica-mov]');
    try {
      if (canc && window.confirm('Cancellare questo movimento? Se c\'è uno scontrino allegato si cancella anche quello.')) {
        await api(`/api/conti/movimenti?id=${canc.dataset.cancellaMov}`, { metodo: 'DELETE', corpo: {} });
        await carica();
      } else if (mod) {
        const m = movimenti.find((x) => String(x.id) === mod.dataset.modificaMov);
        if (!m) return;
        modulo.tipo.value = m.tipo; aggiornaCategorie();
        modulo.data.value = m.data; modulo.barca.value = m.barca; modulo.categoria.value = m.categoria;
        modulo.importo.value = String(m.importo).replace('.', ','); modulo.aliquota_iva.value = String(m.aliquotaIva);
        modulo.fornitore.value = m.fornitore || ''; modulo.descrizione.value = m.descrizione || '';
        (modulo.elements.namedItem('iva_detraibile') as HTMLInputElement).checked = m.ivaDetraibile;
        (modulo.elements.namedItem('id') as HTMLInputElement).value = m.id;
        $('[data-salva-movimento]').textContent = 'Salva le modifiche';
        $('[data-esito-lettura]').textContent = '';
        modulo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } catch (e) { errore(e); }
  });

  // Scontrino o fattura: si legge subito; il file non si salva e il campo si svuota.
  $<HTMLInputElement>('[data-file-movimento]').addEventListener('change', async (ev) => {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    const esito = $('[data-esito-lettura]');
    if (!file) return;
    esito.textContent = 'Leggo il documento…';
    try {
      const r = await leggiScontrino(file);
      if (r.lettura) { modulo.tipo.value = 'spesa'; aggiornaCategorie(); }
      const fatti = riempiDaLettura(modulo, r.lettura);
      esito.textContent = fatti.length ? `Ho letto: ${fatti.join(', ')}. Controlla i dati prima di salvare. Il file non è stato salvato.` : (r.messaggio || 'Non ho trovato dati da leggere: compila i campi a mano.');
    } catch (e) { esito.textContent = (e as Error).message; }
    input.value = '';
  });

  modulo.addEventListener('reset', () => setTimeout(() => {
    (modulo.elements.namedItem('id') as HTMLInputElement).value = '';
    modulo.data.value = oggiRoma();
    $('[data-salva-movimento]').textContent = 'Salva';
    $('[data-esito-lettura]').textContent = '';
    aggiornaCategorie();
  }));

  modulo.addEventListener('submit', async (ev) => {
    ev.preventDefault(); pulisciErrore();
    const ok = $('[data-ok-movimento]');
    ok.hidden = true;
    const val = (n: string) => (modulo.elements.namedItem(n) as HTMLInputElement).value;
    try {
      await api('/api/conti/movimenti', { corpo: {
        id: Number(val('id')) || undefined, tipo: val('tipo'), data: val('data'), barca: val('barca'), categoria: val('categoria'),
        importo: val('importo'), aliquota_iva: Number(val('aliquota_iva')), iva_detraibile: (modulo.elements.namedItem('iva_detraibile') as HTMLInputElement).checked,
        fornitore: val('fornitore'), descrizione: val('descrizione'),
      } });
      modulo.reset();
      ok.textContent = 'Salvato. La dashboard è aggiornata.';
      ok.hidden = false;
      await carica();
    } catch (e) { errore(e); }
  });

  // ---------- Obiettivi ----------
  function campiObiettivi() {
    const barca = moduloOb.barca.value || dati.barche[0].id;
    const o = dati.perBarca[barca].obiettivo;
    const comune = barca === 'comune';
    const campo = (nome: string, etichetta: string, valore: number) =>
      `<div class="campo"><label for="ob-${nome}">${h(etichetta)}</label><input id="ob-${nome}" name="${nome}" inputmode="numeric" value="${Math.round(valore || 0)}" /></div>`;
    $('[data-campi-obiettivi]').innerHTML = `
      ${comune ? '' : `<h3>Ricavi per mese (€, IVA inclusa)</h3><div class="riga-campi">${MESI_STAGIONE.map((m) => campo(`ricavi-${m}`, NOMI_MESI[m], o.ricaviMese[m] || 0)).join('')}</div>
      <h3>Escursioni e passeggeri nella stagione</h3><div class="riga-campi">${campo('uscite', 'Escursioni', o.uscite)}${campo('passeggeri', 'Passeggeri', o.passeggeri)}</div>`}
      <h3>Budget delle spese (€, IVA inclusa)</h3><div class="riga-campi">${dati.categorieSpesa.map((c: any) => campo(`spesa-${c.id}`, c.nome, o.spese_categorie[c.id] || 0)).join('')}</div>`;
  }
  moduloOb.barca.addEventListener('change', () => { $('[data-ok-obiettivi]').hidden = true; campiObiettivi(); });
  moduloOb.addEventListener('submit', async (ev) => {
    ev.preventDefault(); pulisciErrore();
    const leggi = (n: string) => (moduloOb.elements.namedItem(n) as HTMLInputElement | null)?.value.replace(/\./g, '').replace(',', '.') ?? '0';
    try {
      await api('/api/gestione/conti', { corpo: {
        anno: dati.anno, barca: moduloOb.barca.value,
        ricaviMese: Object.fromEntries(MESI_STAGIONE.map((m) => [m, leggi(`ricavi-${m}`)])),
        uscite: leggi('uscite'), passeggeri: leggi('passeggeri'),
        spese: Object.fromEntries(dati.categorieSpesa.map((c: any) => [c.id, leggi(`spesa-${c.id}`)])),
      } });
      const barca = moduloOb.barca.value;
      await carica();
      moduloOb.barca.value = barca; campiObiettivi();
      $('[data-ok-obiettivi]').hidden = false;
    } catch (e) { errore(e); }
  });

  // ---------- Commissioni dei canali ----------
  function campiCommissioni() {
    $('[data-campi-commissioni]').innerHTML = dati.commissioni.map((c: any) =>
      `<div class="campo"><label for="cm-${h(c.id)}">${h(c.nome)} (%)</label><input id="cm-${h(c.id)}" data-canale="${h(c.id)}" inputmode="decimal" value="${String(c.percentuale).replace('.', ',')}" /></div>`).join('');
  }
  moduloComm.addEventListener('submit', async (ev) => {
    ev.preventDefault(); pulisciErrore();
    const valori = Object.fromEntries([...moduloComm.querySelectorAll<HTMLInputElement>('[data-canale]')].map((i) => [i.dataset.canale, i.value.trim() || '0']));
    try {
      await api('/api/gestione/conti', { corpo: { commissioni: valori } });
      await carica();
      $('[data-ok-commissioni]').hidden = false;
    } catch (e) { errore(e); }
  });

  // ---------- Excel ----------
  $('[data-excel-conti]').addEventListener('click', async () => {
    if (!dati) await carica();
    if (!dati) return;
    const fogli = [];
    const riepilogo = [['', 'Ricavi €', 'Obiettivo ricavi €', 'Già prenotato €', 'Spese €', 'Budget spese €', 'EBITDA €', 'Obiettivo EBITDA €', 'Escursioni', 'Obiettivo escursioni', 'Passeggeri', 'Obiettivo passeggeri']];
    const riga = (nome: string, r: any) => [nome, r.ricavi, r.obiettivo.ricavi, r.prenotato, r.spese, r.obiettivo.spese, r.ebitda, r.obiettivo.ebitda, r.uscite, r.obiettivo.uscite, r.passeggeri, r.obiettivo.passeggeri];
    for (const b of dati.barche) riepilogo.push(riga(b.nome, dati.perBarca[b.id]));
    riepilogo.push(riga('Tutta la flotta', dati.flotta));
    fogli.push({ nome: 'Riepilogo', righe: riepilogo });
    const mesi = [['Mese', 'Ricavi €', 'Già prenotato €', 'Obiettivo €', 'Spese €', 'Margine €']];
    for (const x of dati.flotta.mesi) mesi.push([NOMI_MESI[x.mese], x.ricavi, x.prenotato, x.obiettivo, x.spese, Math.round((x.ricavi - x.spese) * 100) / 100]);
    fogli.push({ nome: 'Flotta per mese', righe: mesi });
    const cat = [['Categoria', ...dati.barche.map((b: any) => `${b.nome} speso €`), 'Flotta speso €', 'Flotta budget €']];
    for (const c of dati.categorieSpesa) cat.push([c.nome, ...dati.barche.map((b: any) => dati.perBarca[b.id].categorie[c.id]?.speso ?? 0), dati.flotta.categorie[c.id]?.speso ?? 0, dati.flotta.categorie[c.id]?.budget ?? 0]);
    fogli.push({ nome: 'Spese per categoria', righe: cat });
    const tutti = (await api(`/api/conti/movimenti?anno=${dati.anno}`)).movimenti;
    fogli.push({ nome: 'Vendite per canale', righe: [['Canale', 'Prenotazioni', 'Incassato €', 'Commissione %', 'Commissioni €'], ...dati.canali.map((c: any) => [c.nome, c.prenotazioni, c.lordo, c.percentuale ?? 'provvigione', c.commissioni])] });
    fogli.push({ nome: 'Movimenti a mano', righe: [['Data', 'Tipo', 'Gommone', 'Categoria', 'Fornitore', 'Descrizione', 'Importo €', 'IVA %', 'IVA detraibile', 'Scritto da'],
      ...tutti.map((m: any) => [m.data, m.tipo, m.gommone, nomeCat(m.categoria), m.fornitore || '', m.descrizione || '', m.importo, m.aliquotaIva, m.tipo === 'spesa' ? (m.ivaDetraibile ? 'sì' : 'no') : '', m.creatoDaNome || ''])] });
    scaricaXlsx(`conti-stagione-${dati.anno}.xlsx`, fogli);
  });

  return { carica };
}
