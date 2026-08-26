# Il modello — dove sta il margine e dove si perde

## Cos'è, in una riga

Vendi un prodotto che non hai in magazzino: l'ordine arriva a te, tu lo giri al fornitore, il fornitore spedisce al cliente finale. Tu incassi il prezzo di vendita, paghi il costo di fornitura, tieni la differenza al netto delle commissioni.

Quello che **non** ti toglie: la responsabilità legale del venditore, il servizio clienti, i resi, la conformità del prodotto, le metriche dell'account. Nel rapporto con il compratore e con eBay il venditore sei tu, punto.

## Le tre varianti (una sola è ammessa su eBay)

| Variante | Come funziona | Su eBay |
|---|---|---|
| **Dropshipping da grossista / distributore** | Compri all'ingrosso da chi produce o distribuisce, lui spedisce per tuo conto, con il tuo packing slip | **Ammesso.** È il modello di riferimento della policy |
| **Retail arbitrage / marketplace arbitrage** | Compri su Amazon, AliExpress, Temu, un altro store, e fai spedire all'indirizzo del cliente | **Vietato.** Vedi `02-policy-ebay.md` |
| **Print on demand / produzione su ordine** | Il fornitore produce l'articolo dopo l'ordine e lo spedisce | Ammesso: il fornitore è un produttore, non un rivenditore |

La distinzione non è formale. Cambia il fornitore, cambiano i tempi, cambia il documento che arriva nel pacco, cambia il rischio sull'account.

## L'economia reale di un ordine

Il prezzo di vendita non è il ricavo. Su ogni ordine si tolgono, nell'ordine:

```
prezzo pagato dal cliente (articolo + spedizione addebitata)
  − commissione sul valore finale (% della cifra totale, spedizione inclusa)
  − quota fissa per ordine
  − eventuale commissione per vendite internazionali / valuta
  − costo del prodotto dal fornitore
  − costo della spedizione del fornitore
  − quota di resi attesi (tasso di reso × costo pieno del reso)
  − costo pubblicitario (Promoted Listings, se attivo)
  = margine lordo per ordine
```

Da lì escono ancora: tempo di gestione (assistenza, tracking, contestazioni), imposte, eventuali costi di piattaforma o software. Il calcolo completo, con il file delle commissioni, sta in `05-pricing-margini.md`.

**La regola pratica:** ragiona in **margine assoluto per ordine**, non solo in percentuale. Un 25% su un articolo da 12 € sono 3 € — meno del costo del tuo tempo se quel cliente scrive due messaggi. Sotto una certa soglia di euro per ordine, vendere di più peggiora la situazione.

## Dove si guadagna davvero

1. **Selezione.** Il margine si decide quando scegli il prodotto, non quando lo pubblichi. Un prodotto con dieci concorrenti allineati al centesimo non ha margine per definizione.
2. **Condizioni di fornitura.** Prezzo, tempi, resi. Ogni punto percentuale strappato al fornitore è margine puro, non richiede una sola vendita in più.
3. **Contenuto dell'inserzione.** Stesso prodotto, stesso prezzo: chi ha titolo, item specifics e foto migliori vende, gli altri no. È l'unica leva gratuita.
4. **Servizio e metriche.** Consegne puntuali → standard alti → visibilità → vendite. Il circolo funziona in entrambe le direzioni.

## Dove si perde

| Errore | Cosa succede | Costo tipico |
|---|---|---|
| Fornitore che è in realtà un rivenditore | Violazione di policy: inserzioni rimosse, limiti, sospensione | L'account |
| Tempi di consegna dichiarati troppo ottimisti | Consegne in ritardo → difetti sulla transazione → declassamento | La visibilità di tutto lo store |
| Margine calcolato senza la quota fissa per ordine | Ordini piccoli in perdita, scoperta dopo tre mesi | Il capitale circolante |
| Nessuna verifica delle scorte del fornitore | Vendi ciò che non esiste → cancellazioni → difetti | Difetti + reputazione |
| Prodotti soggetti a norme (elettrico, giocattoli, cosmetici) senza conformità | Ritiro inserzioni, responsabilità sul prodotto | Legale, potenzialmente grave |
| Guerra di prezzo con chi ha magazzino proprio | Margine a zero, non recuperabile | Il progetto |

## Le cifre che devi conoscere di te stesso

Non esistono "medie di settore" affidabili: le percentuali che girano online non sono verificabili. Le uniche cifre che contano sono le tue, e si misurano dai primi 30–50 ordini reali:

| Metrica | Come si calcola | Perché è decisiva |
|---|---|---|
| Margine medio per ordine | Margine totale / n. ordini | Dice se il modello sta in piedi |
| Tasso di reso | Resi / ordini | Entra nel prezzo, non è un imprevisto |
| Tasso di ritardo | Consegne oltre la data stimata / ordini | Guida gli standard di vendita |
| Ordini per prodotto attivo | Ordini / inserzioni attive | Dice se stai pubblicando o solo accumulando |
| Ore/settimana sul progetto | Diario onesto | Il margine orario è la metrica finale |

Finché non hai questi cinque numeri **tuoi**, ogni proiezione è un'ipotesi. Scrivilo, quando la fai.

## Capitale: quanto serve davvero

Il dropshipping riduce il capitale immobilizzato in merce, non lo azzera. Servono comunque soldi per:

- **anticipare gli ordini** quando il fornitore va pagato prima dell'accredito eBay (i tempi di pagamento del marketplace non coincidono con quelli del fornitore, e sui nuovi account gli accrediti possono essere trattenuti più a lungo);
- **campioni**: almeno un pezzo per prodotto, comprato come un cliente qualunque, per verificare tempi, imballo e qualità;
- **resi e rimborsi**, che a volte paghi tu anche quando hai ragione;
- **pubblicità**, quando serve spinta su un'inserzione nuova.

Prima di partire calcola il tuo fabbisogno con i numeri reali del tuo fornitore e i tempi reali di accredito del tuo account. Non usare i numeri di qualcun altro.

## Quando il dropshipping è la scelta sbagliata

- Se il prodotto è **fragile, voluminoso o costoso da spedire**: ogni problema logistico ti costa più del margine.
- Se il fornitore vende **anche lui** sullo stesso marketplace: competi con chi ha il tuo stesso costo, meno un passaggio.
- Se il ciclo di consegna supera stabilmente i tempi che il compratore si aspetta nella tua categoria.
- Se il prodotto richiede **assistenza post-vendita tecnica** che non puoi dare.

In tutti questi casi la variante sana è comprare un piccolo stock e spedire tu: meno scalabile, molto più difendibile.
