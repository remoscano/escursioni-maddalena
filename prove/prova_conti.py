# Prove della scheda Conti (8 dicembre 2026): obiettivi del business plan, entrate automatiche dalle prenotazioni,
# spese di bordo, entrate e spese a mano, scontrini letti e NON salvati (anche dagli skipper), commissioni per canale,
# accessi dei soci, permessi.
# In locale Workers AI non c'è: la lettura automatica risponde "non attiva" e i campi si scrivono a mano.
import os, sys, json, subprocess, uuid, struct, zlib, urllib.request
QUI = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(QUI, 'prova_api.py')).read().split('# 1.')[0])  # client(), prenota(), paga()
ok = lambda c, m: print(('OK  ' if c else 'ERR ') + m) or (c or sys.exit(1))

def sql(comando):
    r = subprocess.run(['npx', 'wrangler', 'd1', 'execute', 'DB', '--local', '--json', '--command', comando], cwd=os.path.dirname(QUI), capture_output=True, text=True)
    try: return json.loads(r.stdout)[0]['results']
    except Exception: print(r.stdout, r.stderr); raise

def png_piccolo():
    riga = b'\x00' + b'\xff\xff\xff' * 4
    dati = zlib.compress(riga * 4)
    pezzo = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    return b'\x89PNG\r\n\x1a\n' + pezzo(b'IHDR', struct.pack('>IIBBBBB', 4, 4, 8, 2, 0, 0, 0)) + pezzo(b'IDAT', dati) + pezzo(b'IEND', b'')

def carica(cookie_client, contenuto, nome, tipo):
    # multipart a mano, con i cookie del client (stesso opener)
    confine = uuid.uuid4().hex
    corpo = (f'--{confine}\r\nContent-Disposition: form-data; name="file"; filename="{nome}"\r\nContent-Type: {tipo}\r\n\r\n').encode() + contenuto + \
            (f'\r\n--{confine}--\r\n').encode()
    return cookie_client('MULTIPART', '/api/conti/documenti', (confine, corpo))

def client_m():
    import http.cookiejar
    cj = http.cookiejar.CookieJar()
    op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))
    def call(method, path, body=None):
        if method == 'MULTIPART':
            confine, dati = body
            req = urllib.request.Request(B + path, method='POST', data=dati)
            req.add_header('Content-Type', f'multipart/form-data; boundary={confine}')
        else:
            req = urllib.request.Request(B + path, method=method, data=json.dumps(body).encode() if body is not None else None)
            if body is not None: req.add_header('Content-Type', 'application/json')
        req.add_header('Origin', B)
        for c in cj: c.secure = False
        try:
            with op.open(req) as r:
                for c in cj: c.secure = False
                grezzo = r.read()
                return r.status, (json.loads(grezzo or b'{}') if 'json' in r.headers.get('Content-Type', '') else grezzo)
        except urllib.error.HTTPError as e:
            return e.code, json.loads(e.read() or b'{}')
    return call

adm = client_m()
s, r = adm('POST', '/api/accesso', {'email': 'gestione@prova.it', 'password': 'prova-gestione-123'}); ok(s == 200, 'accesso gestione')

# ---------- 1. obiettivi del business plan già caricati ----------
s, d = adm('GET', '/api/gestione/conti?anno=2027')
ok(s == 200 and abs(d['flotta']['obiettivo']['ricavi'] - 510615) <= 2, f'obiettivo ricavi flotta 2027 ≈ 510.615 € ({d["flotta"]["obiettivo"]["ricavi"]})')
ok(abs(d['flotta']['obiettivo']['ebitda'] - 117327) < 30, f'obiettivo EBITDA flotta ≈ 117.327 € ({d["flotta"]["obiettivo"]["ebitda"]})')
ok(d['perBarca']['gruppo-1']['obiettivo']['uscite'] == 161 and d['perBarca']['gruppo-1']['obiettivo']['ricaviMese']['8'] == 43251, 'Joker Clubman 28: 161 uscite, agosto 43.251 €')
ok(d['flotta']['obiettivo']['spese'] == 325720, f'budget spese flotta 325.720 € ({d["flotta"]["obiettivo"]["spese"]})')

# ---------- 2. accessi: un socio (gestione) e uno skipper ----------
s, socio = adm('POST', '/api/gestione/utenti', {'azione': 'crea', 'nome': 'Socio Prova', 'email': 'socio@prova.it', 'ruolo': 'gestione'}); ok(s == 200 and socio['password'], 'creato accesso socio')
s, sk = adm('POST', '/api/gestione/utenti', {'azione': 'crea', 'nome': 'Skipper Conti', 'email': 'skconti@prova.it', 'ruolo': 'skipper'}); ok(s == 200, 'creato accesso skipper')
s, l = adm('GET', '/api/gestione/utenti'); ok(any(u['email'] == 'socio@prova.it' and u['ruolo'] == 'gestione' for u in l['gestione']) and any(u['io'] for u in l['gestione']), 'elenco con soci e skipper, "sei tu" segnato')
io = [u for u in l['gestione'] if u['io']][0]
s, r = adm('POST', '/api/gestione/utenti', {'azione': 'disattiva', 'id': io['id']}); ok(s == 400, 'non ci si disattiva da soli')
skc = client_m()
s, r = skc('POST', '/api/accesso', {'email': 'skconti@prova.it', 'password': sk['password']}); ok(s == 200, 'accesso skipper')
s, r = skc('POST', '/api/accesso/password', {'attuale': sk['password'], 'nuova': 'skipper-conti-123'}); ok(s == 200, 'skipper cambia password')

# ---------- 3. entrate automatiche: una prenotazione già fatta (2026) e una futura (2027) ----------
sql("INSERT INTO prenotazioni (codice, token, escursione, turno, data, barca, blocchi, adulti, bambini, posti, paganti, imbarco, nome, totale, pagato, stato, canale) "
    "VALUES ('EM-CONTI1', 't', 'tour-7-isole', 'giornata', '2026-08-10', 'gruppo-1', 'mattina,pomeriggio,sera', 8, 2, 10, 10, 'maddalena', 'Gruppo fatto', 125000, 125000, 'confermata', 'sito'),"
    "('EM-CONTI2', 't', 'tour-7-isole', 'giornata', '2026-08-10', 'gruppo-1', 'mattina,pomeriggio,sera', 2, 0, 2, 2, 'maddalena', 'GYG', 27000, 0, 'confermata', 'GetYourGuide')")
s, r = prenota(pub, data='2027-07-12', adulti=2, email='conti@example.com'); (s2, x), q = paga(pub, r); ok(s2 == 200, 'prenotazione online 2027 pagata')
s, d = adm('GET', '/api/gestione/conti?anno=2026'); j = d['perBarca']['gruppo-1']
ok(j['ricavi'] == 1520 and j['uscite'] == 1 and j['passeggeri'] == 12, f'2026: 1.520 € incassati, 1 uscita, 12 passeggeri ({j["ricavi"]}, {j["uscite"]}, {j["passeggeri"]})')
ok(j['categorie']['commissioni']['speso'] == 67.5, f'commissione GetYourGuide al 25% di partenza = 67,50 € ({j["categorie"].get("commissioni")})')
gyg = [c for c in d['canali'] if c['id'] == 'GetYourGuide'][0]; ok(gyg['lordo'] == 270 and gyg['commissioni'] == 67.5 and gyg['percentuale'] == 25, f'vendite per canale: GetYourGuide 270 €, 67,50 € di commissioni ({gyg})')
s, r = adm('POST', '/api/gestione/conti', {'commissioni': {'GetYourGuide': '30', 'sito': '1,5'}}); ok(s == 200, 'commissioni salvate: GetYourGuide 30%, sito 1,5%')
s, d = adm('GET', '/api/gestione/conti?anno=2026'); j = d['perBarca']['gruppo-1']
ok(j['categorie']['commissioni']['speso'] == round(270 * 0.30 + 1250 * 0.015, 2), f'commissioni ricalcolate: 81 € GYG + 18,75 € sito ({j["categorie"]["commissioni"]})')
s, r = adm('POST', '/api/gestione/conti', {'commissioni': {'GetYourGuide': '99'}}); ok(s == 400, 'percentuale fuori misura rifiutata')
s, r = adm('POST', '/api/gestione/conti', {'commissioni': {'GetYourGuide': '25', 'sito': '0'}}); ok(s == 200, 'commissioni riportate a 25% e 0%')
s, d = adm('GET', '/api/gestione/conti?anno=2026'); j = d['perBarca']['gruppo-1']
s, d = adm('GET', '/api/gestione/conti?anno=2027'); g = sum(d['perBarca'][b]['prenotato'] for b in d['perBarca'])
ok(g == 250 and d['flotta']['prenotato'] == 250 and d['flotta']['ricavi'] == 0, f'2027: 250 € già prenotati, non ancora incassati ({g})')

# ---------- 4. spese di bordo degli skipper entrano da sole ----------
sql("INSERT INTO rendiconti (utente_id, data, barca, litri, carburante, bevande, cibo, altro, note) VALUES (1, '2026-08-10', 'gruppo-1', 90, 18000, 3500, 1500, 1000, 'ghiaccio')")
s, d = adm('GET', '/api/gestione/conti?anno=2026'); c = d['perBarca']['gruppo-1']['categorie']
ok(c['carburante']['speso'] == 180 and c['bevande']['speso'] == 50 and c['varie']['speso'] == 10, f'spese di bordo: carburante 180, bevande e cibo 50, altro 10 ({c})')

# ---------- 5. scontrini e movimenti a mano ----------
s, doc = carica(skc, png_piccolo(), 'scontrino.png', 'image/png'); ok(s == 200 and doc['stato'] in ('non-attiva', 'errore', 'vuota', 'ok') and 'documento' not in doc, f'skipper fa leggere uno scontrino (lettura: {doc.get("stato")})')
ok(sql("SELECT name FROM sqlite_master WHERE name = 'documenti'") == [], 'nessuna tabella dei documenti: gli scontrini non si salvano')
s, r = carica(skc, b'ciao', 'x.txt', 'text/plain'); ok(s == 415, 'file che non è foto né PDF: rifiutato')
from datetime import datetime, timezone, timedelta
ieri = (datetime.now(timezone(timedelta(hours=1))) - timedelta(days=1)).strftime('%Y-%m-%d')
s, m2 = skc('POST', '/api/conti/movimenti', {'tipo': 'spesa', 'data': ieri, 'barca': 'gruppo-1', 'categoria': 'manutenzione', 'importo': '61', 'aliquota_iva': 22, 'fornitore': 'Ferramenta'})
ok(s == 200, 'skipper salva una spesa di manutenzione')
s, m1 = skc('POST', '/api/conti/movimenti', {'tipo': 'spesa', 'data': ieri, 'barca': 'gruppo-1', 'categoria': 'pulizia-che-non-esiste', 'importo': '5'}); ok(s == 400, 'categoria sconosciuta rifiutata')
s, m1 = skc('POST', '/api/conti/movimenti', {'tipo': 'spesa', 'data': ieri, 'barca': 'gruppo-1', 'categoria': 'varie', 'importo': '4,50', 'fornitore': 'Ghiaccio'}); ok(s == 200, 'skipper salva una spesa varia')
s, r = skc('POST', '/api/conti/movimenti', {'tipo': 'entrata', 'data': ieri, 'barca': 'gruppo-1', 'categoria': 'altro', 'importo': '10'}); ok(s == 403, 'lo skipper non scrive entrate')
s, r = skc('POST', '/api/conti/movimenti', {'tipo': 'spesa', 'data': '2026-01-10', 'barca': 'gruppo-1', 'categoria': 'varie', 'importo': '10'}); ok(s == 403, 'lo skipper non scrive date oltre 30 giorni fa')
s, r = skc('GET', '/api/gestione/conti?anno=2026'); ok(s == 403, 'lo skipper non vede la dashboard')
s, l = skc('GET', '/api/conti/movimenti'); ok(s == 200 and len(l['movimenti']) == 2, 'lo skipper vede solo i suoi movimenti')

s, m3 = adm('POST', '/api/conti/movimenti', {'tipo': 'spesa', 'data': '2026-08-20', 'barca': 'comune', 'categoria': 'marketing', 'importo': '1.220,00'.replace('.', ''), 'aliquota_iva': 22, 'fornitore': 'Tipografia'})
ok(s == 200 and m3['movimento']['ivaDetraibile'], 'gestione: spesa comune di marketing con IVA detraibile')
s, m4 = adm('POST', '/api/conti/movimenti', {'tipo': 'entrata', 'data': '2026-08-10', 'barca': 'gruppo-1', 'categoria': 'carburante-esclusiva', 'importo': '80'})
ok(s == 200, 'gestione: entrata a mano (carburante pagato dal cliente)')
s, r = adm('POST', '/api/conti/movimenti', {'tipo': 'entrata', 'data': '2026-08-10', 'barca': 'comune', 'categoria': 'altro', 'importo': '80'}); ok(s == 400, 'le entrate vanno su un gommone')
s, r = adm('POST', '/api/conti/movimenti', {'tipo': 'spesa', 'data': '2026-08-10', 'barca': 'gruppo-1', 'categoria': 'carburante', 'importo': '-5'}); ok(s == 400, 'importo negativo rifiutato')

s, d = adm('GET', '/api/gestione/conti?anno=2026'); j = d['perBarca']['gruppo-1']; fl = d['flotta']
ok(j['ricavi'] == 1600, f'ricavi Joker 28 con l\'entrata a mano: 1.600 € ({j["ricavi"]})')
stag = int(ieri[:4]) + (1 if int(ieri[5:7]) >= 11 else 0)
manut = 61 + 4.5 if stag == 2026 else 0
ok(j['categorie']['carburante']['speso'] == 180, f'carburante solo dalle spese di bordo ({j["categorie"]["carburante"]})')
ok(d['perBarca']['comune']['spese'] == 1220 and fl['spese'] == round(67.5 + 240 + manut + 1220, 2), f'spese flotta = commissioni + bordo + manutenzione + marketing ({fl["spese"]})')
# EBITDA = 1600/1,22 - (spese - IVA detraibile)
iva = round(18000 * 22 / 122) + round(5000 * 22 / 122) + round(1000 * 22 / 122) + round(122000 * 22 / 122) + ((round(6100 * 22 / 122) + round(450 * 22 / 122)) if manut else 0)
atteso = round((160000 - round(160000 * 22 / 122) - (round((67.5 + 240 + manut + 1220) * 100) - iva))) / 100
ok(abs(fl['ebitda'] - atteso) < 0.02, f'EBITDA flotta calcolato bene ({fl["ebitda"]} = {atteso})')

# ---------- 6. obiettivi modificabili, permessi, cancellazione ----------
s, r = adm('POST', '/api/gestione/conti', {'anno': 2027, 'barca': 'cannigione', 'ricaviMese': {'7': '30000'}, 'uscite': 130, 'spese': {'carburante': '9000'}}); ok(s == 200, 'obiettivi dell\'Honda 9.50 cambiati')
s, d = adm('GET', '/api/gestione/conti?anno=2027'); o = d['perBarca']['cannigione']['obiettivo']
ok(o['ricaviMese']['7'] == 30000 and o['uscite'] == 130 and o['spese_categorie']['carburante'] == 9000 and o['ricaviMese']['8'] == 45640, 'obiettivi salvati, gli altri mesi restano')
s, r = skc('DELETE', f'/api/conti/movimenti?id={m3["movimento"]["id"]}'); ok(s == 404, 'lo skipper non cancella i movimenti degli altri')
s, r = skc('DELETE', f'/api/conti/movimenti?id={m1["movimento"]["id"]}'); ok(s == 200, 'lo skipper cancella una sua spesa')
s, l = adm('GET', '/api/conti/movimenti?anno=2026&tipo=spesa&barca=comune'); ok(s == 200 and len(l['movimenti']) == 1, 'filtri dei movimenti per gommone e tipo')
s, d = adm('GET', '/api/gestione/conti?anno=1999'); ok(s == 400, 'anno non valido')
adm('POST', '/api/gestione/conti', {'anno': 2027, 'barca': 'cannigione', 'ricaviMese': {'7': '40890'}, 'uscite': 164, 'spese': {'carburante': '15310'}})  # obiettivi come prima
print('Tutte le prove dei conti sono passate.')
