// Caricamento di scontrini e fatture (gestione e app di bordo): riduce le foto nel browser, le manda al server
// e restituisce quello che la lettura automatica ha trovato (data, totale, IVA, fornitore, categoria).
import { ErroreApi } from './comune';

export interface Lettura {
  data: string | null; totale: number | null; aliquota: number | null; categoria: string | null;
  fornitore: string | null; descrizione: string | null; litri: number | null;
}
export interface EsitoCaricamento { documento: { id: number; nome: string; tipo: string }; stato: string; lettura: Lettura | null; messaggio: string | null }

const LATO_MAX = 1800;
const MAX_BYTE = 1_800_000;

// Le foto del telefono pesano anche 5 MB: si riducono a 1800 px sul lato lungo, in JPEG (lo scontrino resta leggibile).
async function riduciFoto(file: File): Promise<Blob> {
  if (!file.type.startsWith('image/') || file.type === 'image/gif') return file;
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;
  const scala = Math.min(1, LATO_MAX / Math.max(bitmap.width, bitmap.height));
  const tela = document.createElement('canvas');
  tela.width = Math.round(bitmap.width * scala);
  tela.height = Math.round(bitmap.height * scala);
  tela.getContext('2d')!.drawImage(bitmap, 0, 0, tela.width, tela.height);
  for (const qualita of [0.82, 0.7, 0.55]) {
    const blob: Blob | null = await new Promise((ok) => tela.toBlob(ok, 'image/jpeg', qualita));
    if (blob && blob.size <= MAX_BYTE) return blob;
  }
  return file;
}

export async function caricaScontrino(file: File, leggi = true): Promise<EsitoCaricamento> {
  const pdf = file.type === 'application/pdf';
  if (!pdf && !file.type.startsWith('image/')) throw new Error('Carica una foto (JPG, PNG) o un PDF.');
  const dati = pdf ? file : await riduciFoto(file);
  if (dati.size > MAX_BYTE) throw new Error('Il file è troppo grande: massimo 1,8 MB. Per i PDF lunghi carica solo la pagina con il totale.');
  const modulo = new FormData();
  const nome = pdf ? file.name : file.name.replace(/\.[^.]+$/, '') + '.jpg';
  modulo.append('file', new File([dati], nome || 'scontrino.jpg', { type: pdf ? 'application/pdf' : dati.type || 'image/jpeg' }));
  modulo.append('leggi', leggi ? '1' : '0');
  const r = await fetch('/api/conti/documenti', { method: 'POST', body: modulo, credentials: 'same-origin' });
  let corpo: any = {};
  try { corpo = await r.json(); } catch { /* vuota */ }
  if (!r.ok) throw new ErroreApi(r.status, corpo.errore || 'Caricamento non riuscito. Riprova tra poco.');
  return corpo as EsitoCaricamento;
}

// Riempie i campi di un modulo con la lettura (solo quelli trovati; gli altri restano come sono).
export function riempiDaLettura(f: HTMLFormElement, l: Lettura | null) {
  if (!l) return [];
  const fatti: string[] = [];
  const metti = (nome: string, valore: unknown, etichetta: string) => {
    const campo = f.elements.namedItem(nome) as HTMLInputElement | HTMLSelectElement | null;
    if (!campo || valore === null || valore === undefined || valore === '') return;
    if (campo instanceof HTMLSelectElement && ![...campo.options].some((o) => o.value === String(valore))) return;
    campo.value = String(valore);
    campo.dispatchEvent(new Event('change', { bubbles: true }));
    fatti.push(etichetta);
  };
  metti('data', l.data, 'data');
  metti('importo', l.totale !== null ? String(l.totale).replace('.', ',') : null, 'importo');
  metti('aliquota_iva', l.aliquota, 'IVA');
  metti('categoria', l.categoria, 'categoria');
  metti('fornitore', l.fornitore, 'fornitore');
  const descr = [l.descrizione, l.litri ? `${String(l.litri).replace('.', ',')} litri` : ''].filter(Boolean).join(' · ');
  metti('descrizione', descr, 'descrizione');
  return fatti;
}
