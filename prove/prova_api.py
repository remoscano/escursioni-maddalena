import random, json, urllib.request, urllib.parse, http.cookiejar, threading, sys
B = 'http://127.0.0.1:8788'
def client(ip=None):
    cj = http.cookiejar.CookieJar()
    op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))
    def call(method, path, body=None, origin=True):
        req = urllib.request.Request(B + path, method=method, data=json.dumps(body).encode() if body is not None else None)
        if body is not None: req.add_header('Content-Type', 'application/json')
        if origin: req.add_header('Origin', B)
        req.add_header('CF-Connecting-IP', ip or '10.0.%d.%d' % (random.randint(0,255), random.randint(1,254)))
        for c in cj: c.secure = False  # il cookie è "Secure": su http locale Python non lo rimanderebbe
        try:
            with op.open(req) as r:
                for c in cj: c.secure = False
                return r.status, json.loads(r.read() or b'{}')
        except urllib.error.HTTPError as e: return e.code, json.loads(e.read() or b'{}')
    return call
pub = client()
ok = lambda c, m: print(('OK  ' if c else 'ERR ') + m) or (c or sys.exit(1))
def prenota(call, **kw):
    b = dict(escursione='tour-7-isole', turno='giornata', data='2027-06-10', adulti=2, bambini=0, imbarco='palau', nome='Cliente Prova', email='c@example.com', telefono='+39 333 0000000', metodo='prova', accetto=True); b.update(kw)
    return call('POST', '/api/prenota', b)
def paga(call, r):
    q = urllib.parse.parse_qs(urllib.parse.urlparse(r['redirect']).query)
    return call('POST', '/api/pagamento/prova', {'codice': q['codice'][0], 't': q['t'][0], 'esito': 'ok'}), q
def giorno(slug, data, call=pub):
    s, d = call('GET', f'/api/disponibilita?escursione={slug}&mese={data[:7]}')
    return d['giorni'][data]

# 1. pagamento di prova della prima prenotazione (fatta prima con curl, 6 posti) + una nuova
s, r = prenota(pub, adulti=4, bambini=2); ok(s == 200, 'prima prenotazione: 6 posti (4 adulti + 2 bambini)')
s, r = prenota(pub, adulti=3); ok(s == 200, f'prenotazione 3 adulti → {r.get("codice")}')
(s2, r2), q = paga(pub, r); ok(r2.get('stato') == 'confermata', 'pagamento di prova confermato')
s, v = pub('GET', f'/api/prenotazione?codice={q["codice"][0]}&t={q["t"][0]}'); ok(v['stato'] == 'confermata' and v['totale'] == 300, f'esito cliente: {v["stato"]}, totale {v["totale"]} €')
s, v = pub('GET', f'/api/prenotazione?codice={q["codice"][0]}&t=sbagliato'); ok(s == 404, 'token sbagliato → non trovata')

# 2. riempire il gommone 1 (già 6 + 3 = 9 posti): 3 entrano, poi 2 vanno sul gommone 2
s, r = prenota(pub, adulti=3); ok(s == 200, 'altri 3: gommone 1 pieno (12)')
g = giorno('tour-7-isole', '2027-06-10'); ok(g['turni'][0]['max'] == 12 and g['turni'][0]['confermata'], f'ancora 12 posti (gommone 2) e uscita confermata: {g}')
s, r = prenota(pub, adulti=2); ok(s == 200, 'altri 2 → gommone 2')
# Dall'8 dicembre 2026 anche l'Honda 9.50 parte da La Maddalena e Palau: è il terzo gommone di gruppo, usato per ultimo.
s, r = prenota(pub, adulti=11); ok(s == 200, f'11 persone: non entrano sul gommone 2 (restano 10), vanno sull\'Honda: {s}')
s, r = prenota(pub, adulti=11); ok(s == 409, f'altre 11 non entrano (restano 10 e 1): {s} {r}')
s, r = prenota(pub, adulti=10); ok(s == 200, '10 persone → gommone 2 pieno')
s, r = prenota(pub, adulti=1); ok(s == 200, '1 persona → Honda pieno')
g = giorno('tour-7-isole', '2027-06-10'); ok(g['stato'] == 'pieno', 'giorno pieno per il 7 isole')
g = giorno('mezza-giornata', '2027-06-10'); ok(g['stato'] == 'pieno', 'con i tre gommoni in giornata intera, la mezza giornata è chiusa')
g = giorno('tramonto', '2027-06-10'); ok(g['stato'] == 'pieno', 'con i tre gommoni in giornata intera, il tramonto è chiuso')

# 3. conflitti tra turni: pomeriggio occupa anche la sera
s, r = prenota(pub, escursione='mezza-giornata', turno='pomeriggio', data='2027-06-11', adulti=2); ok(s == 200, 'pomeriggio 11 giugno su gommone 1')
s, r = prenota(pub, escursione='tramonto', turno='tramonto', data='2027-06-11', adulti=2); ok(s == 200, 'tramonto 11 giugno → va sul gommone 2')
g = giorno('mezza-giornata', '2027-06-11'); t = {x['id']: x for x in g['turni']}
t.update({x['id']: x for x in giorno('tramonto', '2027-06-11')['turni']})
ok(t['mattina']['max'] == 12, 'mattina ancora libera su entrambi')
ok(t['pomeriggio']['max'] == 12 and t['tramonto']['max'] == 10, 'pomeriggio e Sunset: l\'Honda è ancora vuoto (12 posti, Sunset massimo 10)')
g = giorno('tour-7-isole', '2027-06-11'); ok(g['stato'] != 'pieno' and g['turni'][0]['max'] == 12, 'giornata intera: i due gommoni hanno già un\'uscita, resta l\'Honda')
s, r = prenota(pub, escursione='mezza-giornata', turno='mattina', data='2027-06-11', adulti=1, bambini=2); ok(s == 200, 'mattina + pomeriggio sullo stesso gommone: possibile')

# 3b. Cannigione (Remo, 8 dicembre 2026): tutti i gommoni partono da tutti i porti, a Cannigione prima l'Honda.
# Un gommone di gruppo non mescola nello stesso turno chi parte da Cannigione con chi parte da La Maddalena o Palau.
def giorno_da(slug, data, imbarco):
    s, d = pub('GET', f'/api/disponibilita?escursione={slug}&mese={data[:7]}&imbarco={imbarco}'); return d['giorni'][data]
def turno_da(slug, data, imbarco, turno):
    return {x['id']: x for x in giorno_da(slug, data, imbarco)['turni']}[turno]
ok(giorno_da('mezza-giornata', '2027-06-10', 'cannigione')['stato'] == 'pieno', '10 giugno: i tre gommoni fanno il 7 isole, anche da Cannigione niente mezza giornata')
s, r = prenota(pub, escursione='mezza-giornata', turno='mattina', data='2027-06-13', adulti=2, imbarco='palau'); ok(s == 200, 'mezza giornata 13 giugno da Palau, 2 persone → gommone 1')
t = turno_da('mezza-giornata', '2027-06-13', 'cannigione', 'mattina'); ok(t['mancano'] == 6 and t['max'] == 12, f'da Cannigione non si sale sull\'uscita già aperta da Palau: mancano {t["mancano"]}')
s, r = prenota(pub, escursione='mezza-giornata', turno='mattina', data='2027-06-13', adulti=2, imbarco='cannigione'); ok(s == 200, 'mezza giornata da Cannigione, 2 persone → Honda')
t = turno_da('mezza-giornata', '2027-06-13', 'palau', 'mattina'); ok(t['mancano'] == 4, f'da Palau l\'uscita resta quella del gommone 1: mancano {t["mancano"]}')
t = turno_da('mezza-giornata', '2027-06-13', 'cannigione', 'mattina'); ok(t['mancano'] == 4 and t['max'] == 12, f'da Cannigione: Honda con 2 persone, 10 posti, e il gommone 2 vuoto: mancano {t["mancano"]}, max {t["max"]}')
s, r = prenota(pub, escursione='mezza-giornata', turno='mattina', data='2027-06-13', adulti=12, imbarco='cannigione'); ok(s == 200, '12 persone da Cannigione: l\'Honda ha 10 posti, si parte con il gommone 2')
t = turno_da('mezza-giornata', '2027-06-13', 'palau', 'mattina'); ok(t['max'] == 10, f'da Palau resta solo il gommone 1 (10 posti): max {t["max"]}')
s, r = prenota(pub, escursione='tour-7-isole', data='2027-06-27', adulti=2, imbarco='cannigione'); (s2, r2), q = paga(pub, r)
s, v = pub('GET', f'/api/prenotazione?codice={q["codice"][0]}&t={q["t"][0]}'); ok(v['orario'] == '9:30 – 17:30', f'7 isole da Cannigione: {v["orario"]}')
s, r = prenota(pub, escursione='corsica', turno='giornata', data='2027-06-28', adulti=2, imbarco='cannigione'); (s2, r2), q = paga(pub, r)
s, v = pub('GET', f'/api/prenotazione?codice={q["codice"][0]}&t={q["t"][0]}'); ok(v['orario'] == '9:30 – 17:30', f'Corsica da Cannigione: {v["orario"]}')
s, d = pub('GET', '/api/disponibilita?escursione=tour-7-isole&mese=2027-06&imbarco=cannigione'); ok(s == 200, 'calendario del 7 isole da Cannigione')
s, r = prenota(pub, escursione='tour-privato', turno='giornata', data='2027-06-21', adulti=3, imbarco='cannigione'); ok(s == 200, 'privato da Cannigione, 3 persone')
s, r = prenota(pub, escursione='tour-privato', turno='giornata', data='2027-06-21', adulti=3, imbarco='cannigione'); ok(s == 200, 'secondo privato da Cannigione lo stesso giorno: va su un altro gommone')
t = {x['id']: x for x in giorno('tour-privato', '2027-06-21')['turni']}; ok(t['giornata']['disponibile'], 'da Palau il privato del 21 giugno è ancora libero')

# 4. esclusive: si possono prenotare tutti e tre i gommoni, il sistema sceglie il più piccolo che basta
s, r = prenota(pub, escursione='tour-privato', turno='giornata', data='2027-07-15', adulti=2, bambini=2); ok(s == 200, 'privato giornata intera 15 luglio, 4 persone')
(s2, r2), q = paga(pub, r); s, v = pub('GET', f'/api/prenotazione?codice={q["codice"][0]}&t={q["t"][0]}'); ok(v['totale'] == 1500 and v['carburanteEscluso'], f'privato luglio = {v["totale"]} €, carburante escluso')
t = {x['id']: x for x in giorno('tour-privato', '2027-07-15')['turni']}; ok(t['giornata']['disponibile'] and t['giornata']['max'] == 12, 'dopo il primo privato restano liberi i gommoni da 12')
s, r = prenota(pub, data='2027-07-15', adulti=12); ok(s == 200, '7 isole 15 luglio, 12 persone: c\'è un gommone grande libero')
s, r = prenota(pub, data='2027-07-15', adulti=12); ok(s == 200, '7 isole 15 luglio, altre 12: anche il secondo gommone grande era libero (il privato da 4 è sul gommone da 6)')
ok(giorno('tour-privato', '2027-07-15')['stato'] != 'pieno', 'resta libero l\'Honda: si può ancora prenotare un\'esclusiva il 15 luglio')
s, r = prenota(pub, data='2027-07-15', adulti=12); ok(s == 200, '7 isole 15 luglio, altre 12 sull\'Honda')
ok(giorno('tour-privato', '2027-07-15')['stato'] == 'pieno', 'tutti e quattro i gommoni occupati: niente più esclusive il 15 luglio')
s, r = prenota(pub, escursione='tour-privato', turno='mattina', data='2027-07-16', adulti=7); ok(s == 200, 'privato da 7 persone → su un gommone da 12')
t = {x['id']: x for x in giorno('tour-7-isole', '2027-07-16')['turni']}; ok(t['giornata']['max'] == 12, '7 isole 16 luglio: restano due gommoni grandi')
t = {x['id']: x for x in giorno('mezza-giornata', '2027-07-16')['turni']}; ok(t['pomeriggio']['max'] == 12, 'il pomeriggio è libero anche sul gommone del privato del mattino')
s, r = prenota(pub, escursione='tour-privato', turno='mattina', data='2027-07-17', adulti=13); ok(s == 400, f'13 persone in esclusiva: {r.get("errore")}')
s, r = prenota(pub, escursione='corsica', turno='giornata', data='2027-08-12', adulti=3); (s2, r2), q = paga(pub, r)
s, v = pub('GET', f'/api/prenotazione?codice={q["codice"][0]}&t={q["t"][0]}'); ok(v['totale'] == 1620 and v['privato'] and v['carburanteEscluso'] and v['documento'] and v['orario'] == '11:00 – 17:30', f'Corsica in esclusiva ad agosto = {v["totale"]} €, carburante escluso, documento, {v["orario"]}')
s, r = prenota(pub, escursione='tramonto', turno='tramonto', data='2027-07-20', adulti=2, bambini=1); (s2, r2), q = paga(pub, r)
s, v = pub('GET', f'/api/prenotazione?codice={q["codice"][0]}&t={q["t"][0]}'); ok(v['totale'] == 110*2+100 and v['orario'] == '18:30 – 21:00', f'tramonto a luglio, listino suo: {v["totale"]} €, orario {v["orario"]}')
s, r = prenota(pub, escursione='tramonto', turno='tramonto', data='2027-07-22', adulti=11); ok(s == 400, f'Sunset di gruppo: massimo 10 persone ({r.get("errore")})')
s, r = prenota(pub, escursione='tramonto', turno='tramonto', data='2027-07-22', adulti=10); ok(s == 200, 'Sunset di gruppo: 10 persone ok')
s, r = prenota(pub, escursione='tramonto', turno='tramonto', data='2027-07-22', adulti=10); ok(s == 200, 'Sunset: altre 10 vanno sul secondo gommone')
s, r = prenota(pub, escursione='tramonto', turno='tramonto', data='2027-07-22', adulti=10); ok(s == 200, 'Sunset: altre 10 vanno sull\'Honda')
s, r = prenota(pub, escursione='tramonto', turno='tramonto', data='2027-07-22', adulti=1); ok(s == 409, 'Sunset: i tre gommoni hanno già 10 persone, niente undicesimo posto')
s, r = prenota(pub, escursione='tour-privato', turno='tramonto', data='2027-08-18', adulti=2); (s2, r2), q = paga(pub, r); s, v = pub('GET', f'/api/prenotazione?codice={q["codice"][0]}&t={q["t"][0]}'); ok(v['totale'] == 800, f'tramonto in esclusiva ad agosto: {v["totale"]} €')
s, r = prenota(pub, escursione='tour-7-isole', data='2027-08-05', adulti=2, bambini=1); (s2, r2), q = paga(pub, r); s, v = pub('GET', f'/api/prenotazione?codice={q["codice"][0]}&t={q["t"][0]}'); ok(v['totale'] == 135*2+125, f'agosto 2 interi + 1 ridotto = {v["totale"]} €')

# 5. prenotazioni in contemporanea per gli ultimi posti: 3 gommoni di gruppo × 12 = 36 posti → 18 richieste da 2 entrano, altre 4 devono fallire
risultati = []
def tenta(i):
    c = client(); s, r = prenota(c, data='2027-09-09', adulti=2, nome=f'Parallelo {i}', email=f'p{i}@example.com'); risultati.append(s)
th = [threading.Thread(target=tenta, args=(i,)) for i in range(22)]
[t.start() for t in th]; [t.join() for t in th]
ok(risultati.count(200) == 18 and risultati.count(409) + risultati.count(429) == 4, f'22 richieste contemporanee da 2 persone su 36 posti: {risultati.count(200)} accettate, {len(risultati) - risultati.count(200)} rifiutate')

# 6. date non prenotabili
s, r = prenota(pub, data='2026-11-20'); ok(s == 409, f'fuori stagione: {r.get("errore")}')
s, r = prenota(pub, adulti=0, bambini=2); ok(s == 400, f'senza adulti: {r.get("errore")}')
s, r = prenota(pub, accetto=False); ok(s == 400, 'senza accettare le condizioni')
s, r = prenota(pub, email='nonvalida'); ok(s == 400, f'email non valida: {r.get("errore")}')
# 7. limite di prenotazioni in attesa dallo stesso indirizzo
stesso = client(ip='10.9.9.9'); esiti = [prenota(stesso, data='2027-10-01', adulti=1)[0] for _ in range(6)]
ok(esiti == [200]*5 + [429], f'stesso indirizzo: 5 in attesa poi blocco ({esiti})')
# 8. orari per punto d'imbarco: si parte da La Maddalena e si passa a Palau mezz'ora dopo (Remo, 16 novembre 2026)
for imb, atteso in [('palau', '11:00 – 13:30'), ('maddalena', '10:30 – 14:00'), ('cannigione', '9:30 – 13:30')]:
    s, r = prenota(pub, escursione='mezza-giornata', turno='mattina', data='2027-09-14', adulti=1, imbarco=imb); (s2, r2), q = paga(pub, r)
    s, v = pub('GET', f'/api/prenotazione?codice={q["codice"][0]}&t={q["t"][0]}'); ok(v['orario'] == atteso, f'mezza giornata da {imb}: {v["orario"]}')
s, r = prenota(pub, escursione='tour-7-isole', data='2027-09-15', adulti=1, imbarco='palau'); (s2, r2), q = paga(pub, r)
s, v = pub('GET', f'/api/prenotazione?codice={q["codice"][0]}&t={q["t"][0]}'); ok(v['orario'] == '11:00 – 17:30', f'7 isole da Palau: {v["orario"]}')
print('TUTTO OK (pubblico)')
