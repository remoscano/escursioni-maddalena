-- Conti (Remo, 8 dicembre 2026): scontrini e fatture NON si salvano. Si leggono, i dati vanno nel modulo e il file
-- si butta subito. Tolti la tabella "documenti" e i collegamenti dei movimenti ai file.
-- Commissioni delle piattaforme: una percentuale per canale, modificabile dalla gestione.
-- Da applicare a entrambi i database PRIMA di pubblicare il codice. Al momento della migrazione le tabelle erano vuote.

CREATE TABLE movimenti_nuova (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tipo TEXT NOT NULL CHECK (tipo IN ('entrata', 'spesa')),
  data TEXT NOT NULL,
  barca TEXT NOT NULL,
  categoria TEXT NOT NULL,
  descrizione TEXT,
  fornitore TEXT,
  importo INTEGER NOT NULL,
  aliquota_iva INTEGER NOT NULL DEFAULT 22,
  iva_detraibile INTEGER NOT NULL DEFAULT 0,
  creato_da TEXT NOT NULL,
  creato_da_nome TEXT,
  creato_il TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  aggiornato_il TEXT
);
INSERT INTO movimenti_nuova (id, tipo, data, barca, categoria, descrizione, fornitore, importo, aliquota_iva, iva_detraibile, creato_da, creato_da_nome, creato_il, aggiornato_il)
  SELECT id, tipo, data, barca, categoria, descrizione, fornitore, importo, aliquota_iva, iva_detraibile, creato_da, creato_da_nome, creato_il, aggiornato_il
  FROM movimenti WHERE nel_rendiconto = 0;
DROP TABLE movimenti;
ALTER TABLE movimenti_nuova RENAME TO movimenti;
CREATE INDEX IF NOT EXISTS idx_movimenti_data ON movimenti (data, barca);
DROP TABLE IF EXISTS documenti;

-- Percentuale di commissione per canale di vendita (GetYourGuide, Viator...): si applica al totale delle prenotazioni
-- di quel canale. Le strutture partner non stanno qui: la loro provvigione è già scritta in ogni prenotazione.
CREATE TABLE IF NOT EXISTS commissioni (
  canale TEXT PRIMARY KEY,
  percentuale REAL NOT NULL,
  aggiornata_il TEXT
);
