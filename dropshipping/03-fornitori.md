# Fornitori — trovarli, verificarli, negoziare

Il fornitore è l'unico pezzo del business che non controlli e che può affondarti in una settimana. Trattalo come un'assunzione, non come un acquisto.

## 1. Dove si cercano (in ordine di qualità)

| Canale | Cosa ci trovi | Difficoltà |
|---|---|---|
| **Distributori ufficiali di marca** | Prodotti a marchio, prezzi di listino con sconto rivenditore | Alta: chiedono partita IVA, spesso minimi d'ordine |
| **Grossisti nazionali / europei di settore** | Cataloghi verticali, spedizioni rapide dentro l'UE | Media: si trovano cercando "grossista + categoria", non sui marketplace |
| **Fiere di settore** (anche solo l'elenco espositori online) | I fornitori veri di una categoria, con contatti diretti | Bassa per trovarli, media per farsi rispondere |
| **Produttori con programma dropship** | Condizioni pensate per lo scenario, spesso con feed prodotti | Media |
| **Piattaforme di dropshipping B2B** | Catalogo aggregato, integrazioni pronte | Bassa — ma verifica *chi* spedisce davvero e a che prezzo |
| **Marketplace generalisti al dettaglio** | Niente: sono rivenditori | **Vietato per eBay** (`02-policy-ebay.md`) |

**Come si scrive al fornitore.** Da indirizzo aziendale, con partita IVA in firma, in tre righe: chi sei, cosa vendi e dove, cosa chiedi (listino B2B, condizioni dropship, minimi). Chi scrive "salve vorrei fare dropshipping, potete darmi i prezzi?" non riceve risposta, e ha ragione il fornitore.

## 2. Le dodici domande da fare prima di firmare

1. Spedite in **white label / neutro**? Potete inserire un mio packing slip?
2. Qual è il **tempo di evasione** (dall'ordine alla consegna al corriere), in giorni lavorativi?
3. Quali corrieri usate e **il tracking è sempre incluso**? In quanto tempo è disponibile?
4. Come comunicate le **giacenze**? Feed, API, CSV, o "chiedi via email"? Con che frequenza si aggiorna?
5. Cosa succede se un articolo risulta **esaurito dopo il mio ordine**?
6. Qual è la vostra **politica di reso** verso di me: finestra, chi paga il trasporto, resi per ripensamento accettati?
7. Chi copre **danni e smarrimenti** in transito, e con quale procedura?
8. Ci sono **minimi d'ordine** o costi fissi mensili?
9. Fornite **schede tecniche, dichiarazioni di conformità e documentazione di sicurezza** dei prodotti (vedi `09`)?
10. Vendete **direttamente** su eBay/Amazon o altri marketplace? Con quali prezzi?
11. Quanti altri rivenditori servite sulla mia stessa area? (Non risponderanno con precisione: conta la reazione.)
12. **Condizioni di pagamento**: anticipato, a X giorni, mezzi accettati?

Metti le risposte per iscritto, anche solo in una email di riepilogo: "riassumo quanto concordato...". Serve quando qualcosa va storto.

## 3. La verifica in cinque passi

1. **Esistenza legale.** Ragione sociale, partita IVA/VAT, sede. Per fornitori UE la validità del numero IVA si verifica sul servizio ufficiale di controllo VIES della Commissione europea.
2. **Test di acquisto.** Un ordine reale al tuo indirizzo, pagato come un cliente. Misura: giorni effettivi, qualità dell'imballo, contenuto del pacco (test del pacco, `02`), qualità del prodotto.
3. **Test di assistenza.** Scrivi con un problema plausibile e cronometra la risposta. Un fornitore che risponde in tre giorni a te ne farà perdere sei al tuo cliente.
4. **Test di reso.** Restituisci il campione seguendo la loro procedura. È l'unico modo per sapere cosa succederà davvero al primo reso vero.
5. **Coerenza dei prezzi.** Confronta il loro prezzo B2B con i prezzi già presenti su eBay per lo stesso articolo (`04-ricerca-prodotto.md`). Se il tuo costo è vicino al prezzo di vendita medio, il fornitore non è competitivo: si chiude qui, senza rancore.

## 4. Segnali di allarme

- Non chiedono **nessun documento** per aprire un conto B2B.
- Il "listino all'ingrosso" coincide con il prezzo al pubblico di un sito al dettaglio.
- Non sanno rispondere sul **white label**.
- Nessun contatto umano: solo un pannello e una chat automatica.
- Pagamenti solo con metodi non tracciabili o irreversibili.
- Promettono **consegne** che il corriere dichiarato non fa in quel tratto.
- Catalogo enorme e incoerente (elettronica + integratori + giocattoli): è un aggregatore di rivenditori.
- Non forniscono documentazione di conformità per prodotti che per legge la richiedono.

## 5. Cosa negoziare (in ordine di impatto sul margine)

| Leva | Come si ottiene | Impatto |
|---|---|---|
| Prezzo unitario a scaglioni | Impegno su volumi mensili, anche modesti, verificabili | Diretto sul margine |
| Costo di spedizione | Tariffa fissa per ordine o soglia di franchigia | Diretto, spesso più del prezzo |
| Tempo di evasione | Priorità sugli ordini marketplace | Metriche account |
| Finestra di reso verso il fornitore | Allinearla alla tua politica pubblicata | Riduce perdite secche |
| Termini di pagamento | Da anticipato a 15/30 giorni, dopo storico | Circolante |
| Esclusiva su un prodotto o un'area | Difficile, ma si chiede quando porti volume | Difende il prezzo |

Regola: **si chiede una leva alla volta**, dopo aver dato qualcosa (volume, puntualità nei pagamenti, previsioni d'ordine). Non si arriva alla prima email chiedendo il 20% di sconto.

## 6. Ridondanza

Un solo fornitore per un prodotto che vende è un rischio, non una semplificazione. Per ogni prodotto che supera i 20 ordini/mese: un fornitore alternativo già registrato, con prezzo noto, anche se non lo usi. Il giorno in cui il primo va in vacanza ad agosto o esaurisce l'articolo, sposti l'ordine invece di cancellarlo.

## 7. Scheda fornitore (da tenere aggiornata)

```
Nome / ragione sociale:
P.IVA / VAT (verificata il):
Contatto umano (nome, email, telefono):
Categorie:
Condizioni: minimi · pagamento · listino
Spedizione: corrieri · tempo di evasione dichiarato · tempo misurato
White label: sì/no · packing slip personalizzato: sì/no
Resi: finestra · chi paga · procedura
Documentazione conformità: sì/no · dove
Ultimo test di acquisto: data · esito
Problemi registrati: data · cosa · come si è chiuso
```

Se questa scheda è vuota per il fornitore che stai per usare, non sei pronto a pubblicare.
