---
name: dropship-product-check
description: Valuta se un prodotto è vendibile in dropshipping su eBay e a quale prezzo - controlla policy e conformità, verifica la domanda sui dati nativi, calcola il margine per ordine con tutte le commissioni e dà un verdetto. Usala prima di pubblicare un articolo, quando si valuta un listino fornitore, o quando un prodotto vende ma non rende. Trigger - "vale la pena vendere questo", "quanto margino su", "a che prezzo lo metto", "questo prodotto conviene", "valuta questo articolo".
---

# Valutare un prodotto per il dropshipping

Riferimenti: `dropshipping/04-ricerca-prodotto.md` (domanda) e `dropshipping/05-pricing-margini.md` (margine). Il verdetto si dà **solo** dopo aver passato tutti e quattro i cancelli, nell'ordine. Se un cancello si chiude, non si passa al successivo: si scarta il prodotto e si dice perché.

## Cancello 1 — Ammissibilità

- [ ] Il fornitore è un **grossista o produttore**, non un rivenditore al dettaglio o un marketplace (`02-policy-ebay.md`)
- [ ] La categoria non è vietata né soggetta a restrizioni che l'utente non può soddisfare
- [ ] Il prodotto non richiede documentazione di conformità che il fornitore non fornisce (`09-fisco-e-conformita.md`)
- [ ] Nessun problema di marchio, foto o proprietà intellettuale
- [ ] Peso, volume e fragilità compatibili con la spedizione a costo sostenibile
- [ ] Non è un articolo con taglie o compatibilità critiche, salvo che l'utente sappia gestirle

## Cancello 2 — Domanda dimostrata

Chiedi (o fai rilevare) da Seller Hub → Ricerche e dal filtro *Venduti*:

| Dato | Perché |
|---|---|
| Unità vendute nel periodo recente | Domanda reale, non ipotesi |
| Numero di venditori attivi | Un venduto alto con un solo venditore non è un mercato aperto |
| Prezzo medio di vendita e sua stabilità | Un prezzo in caduta è una guerra in corso |
| Rapporto tra inserzioni attive e vendute | Saturazione |
| Data della rilevazione | I dati invecchiano |

Se questi dati **non ci sono**, non inventarli e non usare stime generiche: scrivi che la domanda non è rilevata e che il verdetto è sospeso. È un esito legittimo e va detto.

## Cancello 3 — Margine

Compila la scheda in `dropshipping/data/prodotti.json` ed esegui:

```bash
node dropshipping/calcolatore.js <SKU>
```

oppure, per una valutazione al volo:

```bash
node dropshipping/calcolatore.js --prezzo N --costo N --sped-fornitore N --reso N --ad-rate N
```

Controlli obbligatori prima di dare un numero:

- [ ] `data/fee.json` ha `verificato: true`? Se no, **dichiara che il risultato non è utilizzabile** finché non è compilato
- [ ] La commissione è calcolata anche sulla spedizione addebitata
- [ ] La quota fissa per ordine è inclusa (decisiva sugli articoli economici)
- [ ] Il tasso di reso usato è quello reale dell'utente, se ne ha almeno 50 ordini; altrimenti è dichiarato come stima
- [ ] Il costo pubblicitario è dentro il calcolo, se userà Promoted Listings
- [ ] Il prezzo ipotizzato è **allineato al mercato**, non al desiderio di far quadrare il conto

## Cancello 4 — Rischio operativo

- Che tempi ha il fornitore, misurati? Reggono l'handling time della categoria?
- Il fornitore accetta resi? Dove torna la merce?
- Ci sono scorte affidabili e un modo per sincronizzarle?
- Esiste un fornitore alternativo se questo si ferma?

## Output

Dai un verdetto secco, poi i numeri:

1. **Sì / No / Sospeso** (sospeso = manca un dato: dì quale e dove si prende).
2. **Perché**, in una riga, indicando il cancello decisivo.
3. **Il conto**: ricavo, commissioni, fornitura, resi, pubblicità, margine in euro e in percentuale, prezzo di pareggio.
4. **Il prezzo consigliato** e la fascia entro cui resta sopra le soglie dell'utente.
5. **La condizione che farebbe cambiare idea** ("diventa interessante se il fornitore scende sotto X" oppure "se il tasso di reso reale supera Y, esce").

Le stime si dichiarano stime, con il metodo accanto. Un margine calcolato su commissioni non verificate non è un margine: è un'ipotesi, e va presentata come tale.
