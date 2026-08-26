---
name: ebay-dropshipping
description: Avvia e gestisce uno shop eBay in dropshipping - scelta e verifica dei fornitori, conformità alle policy, configurazione dell'account, listing, operazioni quotidiane, standard di vendita e diagnosi di uno shop che non vende. Usala quando si apre un negozio, si valuta un fornitore, si prepara o si corregge un'inserzione, o quando l'account peggiora. Trigger - "apro uno shop eBay", "dropshipping", "questo fornitore va bene", "l'inserzione non vende", "mi hanno limitato l'account", "quanto handling time metto".
---

# Dropshipping su eBay — operare

Il materiale di riferimento è in `dropshipping/`. Leggi la scheda pertinente **prima** di rispondere: le regole cambiano e la risposta a memoria è quasi sempre datata.

## 0. La verifica che viene prima di tutto

Se la richiesta implica di comprare da **un altro rivenditore o marketplace** e far spedire al cliente finale, fermati: è vietato dalla policy eBay sul dropshipping (`dropshipping/02-policy-ebay.md`). Dillo subito, spiega la differenza con il dropshipping da grossista, e proponi la strada ammessa. Non cercare compromessi: la sanzione è sull'account.

## 1. Capisci a che punto è l'utente

| Situazione | Scheda da aprire |
|---|---|
| Non ha ancora niente | `11-piano-90-giorni.md`, poi `01` e `02` |
| Deve scegliere/verificare un fornitore | `03-fornitori.md` |
| Deve scegliere cosa vendere | `04-ricerca-prodotto.md` + skill `dropship-product-check` |
| Deve fissare un prezzo | `05-pricing-margini.md` + calcolatore |
| Deve pubblicare o correggere un'inserzione | `06-listing.md` |
| È operativo e ha problemi di ordini | `07-operations.md` |
| Ha metriche in calo, casi, resi | `08-servizio-e-metriche.md` |
| Chiede di tasse, IVA, dogana, conformità | `09-fisco-e-conformita.md` — e rimanda a un professionista |
| Vende già e vuole crescere | `10-scaling.md` |

Chiedi solo quello che manca. Se l'utente non ha ancora un fornitore verificato, ogni discorso su prodotti e prezzi è prematuro: dillo.

## 2. Diagnosi di uno shop che non vende

Segui l'imbuto, in quest'ordine, con i dati di Seller Hub → Traffico. Non saltare a valle.

1. **Poche impression** → titolo, categoria, item specifics incompleti (`06`, §2–3). È il caso più frequente.
2. **Impression sì, clic no** → prima foto, prezzo totale (spedizione inclusa), tempi di consegna nei listati.
3. **Clic sì, ordini no** → scheda: specifiche mancanti, politica di reso, tempi, fiducia nel venditore.
4. **Ordini sì, margine no** → `05-pricing-margini.md`: quasi sempre quota fissa per ordine, resi o pubblicità non calcolati.
5. **Tutto sì, ma le metriche scendono** → `08`: è l'unica emergenza vera. Si ferma la crescita e si sistema.

Cambia **una variabile alla volta** e dai tempo ai dati prima di misurare.

## 3. Quando l'utente chiede numeri

- Domanda, prezzi, sell-through → dai dati nativi (Seller Hub → Ricerche, filtro *Venduti*). Mai da video o liste di "prodotti vincenti".
- Commissioni → da `dropshipping/data/fee.json`, e solo se `verificato: true`. Se è falso, dillo e chiedi di compilarlo prima di decidere.
- Soglie degli standard di vendita → dal Seller Hub dell'utente, non a memoria.
- Se un dato manca, **scrivi che manca**. Non stimare al posto suo senza dichiararlo.

## 4. Impostazioni che sbagliano quasi tutti

- **Handling time** = tempo reale misurato del fornitore + 1 giorno + chiusure. Mai il tempo promesso dal fornitore.
- **Spedizione sempre tracciata**: senza tracking non c'è difesa nelle contestazioni.
- **Politica di reso** = quella che il fornitore ti permette davvero di onorare.
- **Quantità pubblicata** inferiore alle scorte del fornitore.
- **Un solo account.** Mai aprirne un secondo per aggirare limiti o restrizioni.

## 5. Output

Quando la richiesta è operativa, produci:

1. **Diagnosi in una riga**: qual è il problema vero (spesso non è quello dichiarato).
2. **Le tre azioni** in ordine di impatto, con la scheda di riferimento accanto.
3. **Cosa misurare** per sapere se ha funzionato, e **quando** rimisurarlo.
4. **Il rischio da non correre**: la mossa apparentemente ovvia che peggiorerebbe le cose.

Su fisco, dogana, conformità del prodotto e contratti: dai il quadro e le domande da porre, poi rimanda esplicitamente a un commercialista o a un legale. Non dare risposte definitive su questi temi.

Non promettere risultati: si controllano selezione, prezzo, servizio e metriche. Le vendite sono la conseguenza, non la garanzia.
