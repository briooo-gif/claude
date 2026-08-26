# Piano 90 giorni — dall'idea ai primi ordini

Piano operativo. Ogni settimana ha **un obiettivo** e una casella da spuntare. Se una settimana non si chiude, non si passa alla successiva: si ripete. Saltare avanti è il modo più comune di perdere soldi.

## Settimane 1–2 · Fondamenta

**Obiettivo: sapere se hai una categoria e un fornitore, prima di spendere.**

- [ ] Letti `01-modello.md` e `02-policy-ebay.md`. Capito cosa è vietato e perché
- [ ] Scelte 1–2 categorie coerenti (leggere, non vietate, senza taglie critiche)
- [ ] Lista di 15–20 fornitori potenziali (`03`, §1)
- [ ] Email inviate a tutti, con partita IVA in firma
- [ ] Appuntamento con il commercialista: le domande di `09`, §1, portate per iscritto
- [ ] Aperta la partita IVA / avviato l'inquadramento secondo quanto indicato dal professionista

*Uscita:* almeno 3 fornitori che hanno risposto con un listino B2B.

## Settimane 3–4 · Verifica fornitore

**Obiettivo: un fornitore che regge il test del pacco.**

- [ ] Le dodici domande poste ai fornitori che hanno risposto (`03`, §2)
- [ ] Ordine campione a 2–3 fornitori, al tuo indirizzo, pagato come un cliente
- [ ] Misurati i giorni reali dall'ordine alla consegna
- [ ] **Test del pacco** superato: nessun logo, nessuna fattura, nessun volantino (`02`, §1)
- [ ] Testata l'assistenza e la procedura di reso
- [ ] Compilata la scheda fornitore (`03`, §7)
- [ ] Verificata la partita IVA/VAT del fornitore

*Uscita:* un fornitore principale scelto, con tempi **misurati**, non dichiarati.

## Settimana 5 · Numeri

**Obiettivo: sapere se il margine esiste.**

- [ ] `dropshipping/data/fee.json` compilato con le tariffe ufficiali della tua categoria, `verificato: true`
- [ ] Fissate le tue soglie di margine (euro per ordine e percentuale) in `fee.json`
- [ ] 15–20 candidati prodotto dal listino fornitore inseriti in `data/prodotti.json`
- [ ] Rilevata la domanda su Seller Hub → Ricerche per ciascuno (venduti, venditori, prezzo medio, data)
- [ ] `node dropshipping/calcolatore.js` eseguito: scartati quelli sotto soglia

*Uscita:* 5–8 prodotti che superano contemporaneamente domanda e margine.

## Settimana 6 · Account

**Obiettivo: un account pronto e regolare.**

- [ ] Account venditore configurato, identità e pagamenti verificati (`02`, §3)
- [ ] Politiche di spedizione, reso e pagamento create in Seller Hub
- [ ] Handling time deciso sul tempo **reale** del fornitore + margine
- [ ] Verificati i limiti di vendita iniziali del tuo account
- [ ] Lette le regole della categoria in cui pubblicherai
- [ ] Verificata la documentazione di conformità dei prodotti scelti (`09`, §3)

## Settimane 7–8 · Prime inserzioni

**Obiettivo: 5–10 inserzioni fatte bene, non 100 fatte in fretta.**

- [ ] Foto proprie o autorizzate per ogni prodotto
- [ ] Titoli costruiti sui termini realmente cercati (`06`, §2)
- [ ] Item specifics compilati **al completo**
- [ ] Descrizioni con la sezione "cosa non include"
- [ ] Prezzi verificati con il calcolatore, pubblicità inclusa nel calcolo
- [ ] Inserzioni pubblicate, una al giorno, controllate a mente fresca

## Settimane 9–10 · Primi ordini

**Obiettivo: zero difetti sui primi ordini. Il fatturato è irrilevante adesso.**

- [ ] Routine quotidiana attiva (`07`, §5)
- [ ] Tracking caricato entro i tempi su **ogni** ordine
- [ ] Messaggi risposti in giornata
- [ ] Registrati giorni reali di consegna per ogni ordine
- [ ] Ogni problema risolto **prima** che scriva il cliente
- [ ] Foglio KPI aperto, prima riga compilata

## Settimane 11–12 · Correzione

**Obiettivo: capire cosa funziona, con i dati.**

- [ ] Analisi traffico per inserzione: impression, clic, conversione (`06`, §7)
- [ ] Inserzioni senza impression: titolo e item specifics rifatti
- [ ] Inserzioni con clic e senza ordini: foto, prezzo totale, tempi rivisti
- [ ] Prodotti senza vendite e senza traffico: rimossi
- [ ] Calcolato il **margine reale** degli ordini chiusi e confrontato con la previsione
- [ ] Calcolato il tuo margine orario (`05`, §6)
- [ ] Tasso di reso reale inserito in `data/prodotti.json` al posto della stima

## Il bilancio del giorno 90

Rispondi per iscritto, con i numeri veri:

1. Quanti ordini, con che margine medio reale?
2. Quanti difetti, ritardi, resi? Perché?
3. Il fornitore ha retto? Quanti giorni reali di consegna?
4. Quante ore ho lavorato, e quanto ho guadagnato all'ora?
5. Quali 3 prodotti hanno fatto la maggior parte del margine?
6. Cosa mi ha fatto perdere più tempo, e si può automatizzare?

**Le tre decisioni possibili:**

- **Continua e approfondisci:** i numeri reggono → passa alla fase successiva di `10-scaling.md`, in profondità sui prodotti che funzionano.
- **Correggi:** il modello funziona ma il fornitore o la categoria no → cambia quello, non il progetto.
- **Fermati:** margine orario sotto quello di qualsiasi alternativa, dopo 90 giorni fatti bene → è un dato, non un fallimento. Ti è costato tre mesi invece di tre anni.

Chiunque prometta risultati diversi da questi tre, in tempi più brevi, sta vendendo un corso.
