# Operations — la giornata tipo e i sistemi che la reggono

Il dropshipping si perde nei dettagli operativi, non nella strategia. Questa scheda è la routine.

## 1. Il ciclo di un ordine

```
ordine ricevuto
  → verifica indirizzo e articolo (5 min dalla notifica, non "quando passo")
  → ordine al fornitore
  → conferma dal fornitore + numero di tracking
  → tracking caricato su eBay entro il tempo di gestione dichiarato
  → messaggio al cliente (facoltativo ma riduce i messaggi in entrata)
  → monitoraggio consegna
  → consegnato: chiusura. Non consegnato: intervieni PRIMA che lo faccia il cliente
```

**La regola d'oro:** il cliente non deve mai essere la fonte della notizia che qualcosa è andato storto. Se lo è, hai già perso il feedback.

## 2. Il tempo di gestione, spiegato bene

Il tempo di gestione dichiarato è una **promessa contrattuale**, non una stima ottimistica. Da esso eBay calcola la data di consegna stimata, e su quella data si misurano i ritardi.

```
tempo dichiarato = tempo reale del fornitore (misurato, non promesso)
                 + 1 giorno di sicurezza
                 + giorni di chiusura del fornitore (weekend, festivi, ferie)
```

Se il fornitore chiude ad agosto o per le festività, **cambia l'handling time o metti in pausa le inserzioni** prima, non dopo. La funzione "vacanza"/pausa dello store esiste per questo.

## 3. Scorte: come non vendere ciò che non c'è

Ordine di preferenza:

1. **Feed o API del fornitore** con aggiornamento automatico delle quantità.
2. **CSV giornaliero** importato a orario fisso.
3. **Controllo manuale quotidiano** sui soli prodotti che vendono (limite: non regge oltre poche decine di articoli).
4. Nessun controllo: è la cancellazione garantita, e ogni cancellazione per mancanza di scorte è un difetto sulla transazione.

Difese aggiuntive:
- **Quantità limitata pubblicata** (non l'intero stock del fornitore): riduce il danno di un disallineamento.
- **Prodotti "a rischio esaurimento" in pausa** invece che a scorta zero.
- **Secondo fornitore** già pronto sugli articoli che vendono (`03`, §6).

## 4. Cosa fare quando qualcosa va storto

| Situazione | Mossa corretta | Da non fare |
|---|---|---|
| Fornitore senza scorte dopo l'ordine | Cercare l'articolo dal secondo fornitore; se impossibile, avvisare subito il cliente e rimborsare | Aspettare e sperare |
| Tracking fermo da giorni | Aprire il reclamo al corriere e **contattare tu il cliente** con la situazione e una scadenza | Rispondere "controlla il tracking" |
| Pacco consegnato ma non ricevuto | Verifica prova di consegna, reclamo al corriere, decidi in fretta chi rimborsa | Trascinare il caso finché lo apre il cliente |
| Articolo diverso o difettoso | Accettare, scusarsi, risolvere subito (rimborso o sostituzione). Poi contestare al fornitore | Discutere con il cliente per 3 € di spedizione |
| Cliente che sbaglia indirizzo | Intercettare l'ordine prima della spedizione, se possibile | Spedire comunque per non "perdere" la vendita |
| Reso per ripensamento | Seguire la politica pubblicata, senza eccezioni negoziate a voce | Rendere difficile il reso: costa un difetto |

Principio: **un rimborso costa meno di un difetto**. Un difetto pesa sull'account per mesi; un rimborso pesa una volta sola.

## 5. La giornata tipo

**Mattina (20–40 min)**
- [ ] Ordini nuovi → inoltrati al fornitore
- [ ] Tracking arrivati → caricati su eBay
- [ ] Messaggi dei clienti → risposti (obiettivo: entro poche ore, sempre lo stesso giorno)
- [ ] Ordini in ritardo o tracking fermo → azione proattiva

**Sera (10–20 min)**
- [ ] Nuovi messaggi e casi aperti
- [ ] Scorte dei prodotti che vendono
- [ ] Un'inserzione migliorata (titolo, foto, item specifics): una al giorno, tutti i giorni

**Lunedì (60 min)**
- [ ] KPI della settimana (`08-servizio-e-metriche.md`)
- [ ] Margine reale degli ordini chiusi vs. previsto dal calcolatore
- [ ] 3–5 candidati prodotto nuovi (`04`)
- [ ] Prodotti da togliere: quelli senza vendite e senza traffico dopo il periodo di prova

## 6. Automazione: cosa automatizzare e quando

| Priorità | Cosa | Perché prima |
|---|---|---|
| 1 | Sincronizzazione scorte | Evita i difetti più gravi |
| 2 | Caricamento tracking | Impatta direttamente le metriche |
| 3 | Inoltro ordini al fornitore | Fa risparmiare il tempo maggiore |
| 4 | Modelli di risposta ai messaggi | Riduce il tempo, non la qualità |
| 5 | Repricing | Solo con soglie di margine e limiti, mai libero |

Non automatizzare mai: la **decisione** su un reso complesso, la risposta a un cliente arrabbiato, la scelta di un prodotto nuovo. Automatizza il lavoro ripetitivo, non il giudizio.

Prima di pagare un software, chiediti: quante ore al mese mi fa risparmiare, e quanto valgono? Il costo entra nel conto economico (`05`, §6).

## 7. Documenti da conservare

- Conferme d'ordine e fatture del fornitore (obbligo fiscale e prova in contestazione)
- Tracking e prove di consegna
- Conversazioni con i clienti sui casi problematici
- Documentazione di conformità dei prodotti (`09`)
- Report mensili di vendite e commissioni scaricati da eBay

Con il dropshipping la merce non passa da te: i documenti sono **l'unica** traccia di ciò che è successo. Conservali ordinati per mese.
