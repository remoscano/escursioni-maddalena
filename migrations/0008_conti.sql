-- Conti della stagione (8 dicembre 2026): entrate e spese scritte a mano, scontrini e fatture, obiettivi.
-- Importi in centesimi di euro, IVA inclusa. Da applicare a entrambi i database PRIMA di pubblicare il codice.

-- Entrate e spese scritte a mano (o lette da uno scontrino). Le prenotazioni e le spese di bordo degli skipper
-- non stanno qui: la dashboard le legge dalle loro tabelle.
CREATE TABLE IF NOT EXISTS movimenti (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tipo TEXT NOT NULL CHECK (tipo IN ('entrata', 'spesa')),
  data TEXT NOT NULL,
  -- id del gommone (src/data/prenotazioni.js) oppure 'comune' per le spese di tutta l'attività
  barca TEXT NOT NULL,
  categoria TEXT NOT NULL,
  descrizione TEXT,
  fornitore TEXT,
  importo INTEGER NOT NULL,
  aliquota_iva INTEGER NOT NULL DEFAULT 22,
  iva_detraibile INTEGER NOT NULL DEFAULT 0,
  documento_id INTEGER REFERENCES documenti(id),
  -- 1 = scontrino di una spesa già scritta dallo skipper nelle spese di bordo del giorno: si archivia ma non si conta due volte
  nel_rendiconto INTEGER NOT NULL DEFAULT 0,
  creato_da TEXT NOT NULL,
  creato_da_nome TEXT,
  creato_il TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  aggiornato_il TEXT
);
CREATE INDEX IF NOT EXISTS idx_movimenti_data ON movimenti (data, barca);

-- Scontrini e fatture caricati (foto o PDF). Il file sta in "contenuto" (database) oppure, se un giorno si collega
-- un archivio R2, in "chiave". "lettura" = quello che la lettura automatica ha trovato (JSON).
CREATE TABLE IF NOT EXISTS documenti (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  tipo TEXT NOT NULL,
  dimensione INTEGER NOT NULL,
  contenuto BLOB,
  chiave TEXT,
  lettura TEXT,
  caricato_da TEXT NOT NULL,
  caricato_il TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- Obiettivi per anno e gommone ('comune' = spese di tutta l'attività).
-- voce: 'ricavi' (per mese, 1-12), 'uscite' e 'passeggeri' (mese 0 = stagione), 'spesa:<categoria>' (mese 0, budget).
CREATE TABLE IF NOT EXISTS obiettivi (
  anno INTEGER NOT NULL,
  barca TEXT NOT NULL,
  voce TEXT NOT NULL,
  mese INTEGER NOT NULL DEFAULT 0,
  valore INTEGER NOT NULL,
  PRIMARY KEY (anno, barca, voce, mese)
);

-- Obiettivi 2027 dal business plan della flotta (8 dicembre 2026).
INSERT OR IGNORE INTO obiettivi (anno, barca, voce, mese, valore) VALUES
  (2027, 'gruppo-1', 'ricavi', 5, 1031400),
  (2027, 'gruppo-1', 'ricavi', 6, 2325800),
  (2027, 'gruppo-1', 'ricavi', 7, 3954600),
  (2027, 'gruppo-1', 'ricavi', 8, 4325100),
  (2027, 'gruppo-1', 'ricavi', 9, 2824000),
  (2027, 'gruppo-1', 'ricavi', 10, 689600),
  (2027, 'gruppo-1', 'uscite', 0, 161),
  (2027, 'gruppo-1', 'passeggeri', 0, 1457),
  (2027, 'gruppo-1', 'spesa:comandanti', 0, 3100500),
  (2027, 'gruppo-1', 'spesa:carburante', 0, 1951000),
  (2027, 'gruppo-1', 'spesa:bevande', 0, 530200),
  (2027, 'gruppo-1', 'spesa:manutenzione', 0, 700000),
  (2027, 'gruppo-1', 'spesa:posto', 0, 420000),
  (2027, 'gruppo-1', 'spesa:assicurazione', 0, 180000),
  (2027, 'gruppo-1', 'spesa:parco', 0, 80000),
  (2027, 'gruppo-1', 'spesa:commissioni', 0, 2045300),
  (2027, 'gruppo-2', 'ricavi', 5, 962400),
  (2027, 'gruppo-2', 'ricavi', 6, 2032900),
  (2027, 'gruppo-2', 'ricavi', 7, 3263700),
  (2027, 'gruppo-2', 'ricavi', 8, 3743700),
  (2027, 'gruppo-2', 'ricavi', 9, 2486000),
  (2027, 'gruppo-2', 'ricavi', 10, 620700),
  (2027, 'gruppo-2', 'uscite', 0, 139),
  (2027, 'gruppo-2', 'passeggeri', 0, 1253),
  (2027, 'gruppo-2', 'spesa:comandanti', 0, 2869100),
  (2027, 'gruppo-2', 'spesa:carburante', 0, 1996000),
  (2027, 'gruppo-2', 'spesa:bevande', 0, 465800),
  (2027, 'gruppo-2', 'spesa:manutenzione', 0, 750000),
  (2027, 'gruppo-2', 'spesa:posto', 0, 450000),
  (2027, 'gruppo-2', 'spesa:assicurazione', 0, 200000),
  (2027, 'gruppo-2', 'spesa:parco', 0, 80000),
  (2027, 'gruppo-2', 'spesa:commissioni', 0, 1769800),
  (2027, 'esclusiva', 'ricavi', 5, 536000),
  (2027, 'esclusiva', 'ricavi', 6, 1164000),
  (2027, 'esclusiva', 'ricavi', 7, 2235000),
  (2027, 'esclusiva', 'ricavi', 8, 2784000),
  (2027, 'esclusiva', 'ricavi', 9, 1509000),
  (2027, 'esclusiva', 'ricavi', 10, 268000),
  (2027, 'esclusiva', 'uscite', 0, 75),
  (2027, 'esclusiva', 'passeggeri', 0, 375),
  (2027, 'esclusiva', 'spesa:comandanti', 0, 1190800),
  (2027, 'esclusiva', 'spesa:bevande', 0, 505000),
  (2027, 'esclusiva', 'spesa:manutenzione', 0, 800000),
  (2027, 'esclusiva', 'spesa:posto', 0, 550000),
  (2027, 'esclusiva', 'spesa:assicurazione', 0, 250000),
  (2027, 'esclusiva', 'spesa:parco', 0, 80000),
  (2027, 'esclusiva', 'spesa:commissioni', 0, 1147000),
  (2027, 'cannigione', 'ricavi', 5, 605800),
  (2027, 'cannigione', 'ricavi', 6, 1483700),
  (2027, 'cannigione', 'ricavi', 7, 2827500),
  (2027, 'cannigione', 'ricavi', 8, 3067000),
  (2027, 'cannigione', 'ricavi', 9, 1575700),
  (2027, 'cannigione', 'ricavi', 10, 323900),
  (2027, 'cannigione', 'uscite', 0, 125),
  (2027, 'cannigione', 'passeggeri', 0, 1145),
  (2027, 'cannigione', 'spesa:comandanti', 0, 2408900),
  (2027, 'cannigione', 'spesa:carburante', 0, 847000),
  (2027, 'cannigione', 'spesa:bevande', 0, 408400),
  (2027, 'cannigione', 'spesa:manutenzione', 0, 500000),
  (2027, 'cannigione', 'spesa:posto', 0, 420000),
  (2027, 'cannigione', 'spesa:assicurazione', 0, 160000),
  (2027, 'cannigione', 'spesa:parco', 0, 80000),
  (2027, 'cannigione', 'spesa:commissioni', 0, 1334300),
  (2027, 'comune', 'spesa:marketing', 0, 800000),
  (2027, 'comune', 'spesa:commercialista', 0, 400000),
  (2027, 'comune', 'spesa:ufficio', 0, 900000),
  (2027, 'comune', 'spesa:varie', 0, 300000);
