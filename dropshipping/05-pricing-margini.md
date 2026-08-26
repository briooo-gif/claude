# Pricing e margini — il conto che decide tutto

## 1. La formula completa

```
ricavo_cliente   = prezzo_articolo + spedizione_addebitata

commissioni      = ricavo_cliente × fee_valore_finale%
                 + quota_fissa_per_ordine
                 + ricavo_cliente × fee_internazionale%      (se vendita estera)
                 + ricavo_cliente × fee_regolamentare%       (dove prevista)

fornitura        = costo_prodotto + costo_spedizione_fornitore

resi_attesi      = tasso_reso × costo_reso_unitario
pubblicita       = ricavo_cliente × ad_rate%

margine          = ricavo_cliente − commissioni − fornitura − resi_attesi − pubblicita
margine%         = margine / ricavo_cliente
```

Tre punti che quasi tutti sbagliano:

1. **La commissione sul valore finale si calcola anche sulla spedizione che addebiti.** Spostare il prezzo sulla spedizione non riduce le commissioni: sposta solo il numero.
2. **La quota fissa per ordine è indipendente dall'importo.** Su ordini piccoli pesa in percentuale enormemente. È la ragione principale per cui gli articoli sotto una certa cifra non sono dropshippabili con profitto.
3. **I resi non sono un imprevisto, sono un costo ricorrente.** Vanno spalmati su tutti gli ordini con il tasso atteso, e il costo di un reso è quasi sempre pieno: spedizione andata (già pagata), ritorno, e spesso merce non rivendibile.

## 2. Il calcolatore

```bash
node dropshipping/calcolatore.js                # tutti i prodotti in data/prodotti.json
node dropshipping/calcolatore.js SKU-001        # un prodotto
node dropshipping/calcolatore.js --prezzo 29.90 --costo 11 --sped-fornitore 3.20 \
                                 --sped-addebitata 0 --reso 0.05 --costo-reso 14 --ad-rate 0.04
node dropshipping/calcolatore.js --help
```

Le aliquote stanno in `dropshipping/data/fee.json`. **Sono segnaposto**: finché `"verificato": false` il calcolatore stampa un avviso e i risultati non vanno usati per decidere. Compilale leggendo la pagina tariffe ufficiale **della tua categoria e del tuo paese**, e scrivi la data in `aggiornatoIl`.

## 3. Le tre soglie da fissare (tue, non di internet)

| Soglia | Come la determini |
|---|---|
| **Margine minimo in euro per ordine** | Stima i minuti medi che un ordine ti costa (gestione + assistenza + quota resi) e moltiplica per quanto vuoi valere all'ora. Quello è il pavimento |
| **Margine minimo percentuale** | Deve reggere un aumento di commissioni, del costo di fornitura e del tasso di reso senza andare sotto zero |
| **Ad rate massimo** | Il calcolatore lo deriva: è la percentuale che azzera il margine. Il tuo tetto operativo sta ben sotto |

Scrivile in `fee.json` → `soglie`. Da quel momento il calcolatore dà un verdetto invece di soli numeri.

## 4. Come si prezza, in pratica

1. **Parti dal mercato, non dal costo.** Il prezzo massimo lo decide ciò che i compratori pagano oggi per quell'articolo (venduto reale, `04`). Il costo dice solo se puoi giocare.
2. **Verifica il pavimento.** Passa il prezzo di mercato nel calcolatore: se il margine è sotto le tue soglie, il prodotto non è tuo. Non "recuperare" alzando il prezzo sopra il mercato: non venderai.
3. **Decidi la spedizione.** Gratuita e inglobata nel prezzo converte meglio ed evita filtri di ricerca sfavorevoli, ma alza il valore su cui paghi la commissione; addebitata separatamente rende il prezzo più aggressivo nei listati. Prova entrambe, non teorizzare.
4. **Lascia spazio per la pubblicità.** Se pensi di usare Promoted Listings, il costo va nel prezzo dal primo giorno.
5. **Lascia spazio per lo sconto.** Se non hai margine per un'offerta o un coupon, hai un solo strumento di vendita: abbassare il prezzo per sempre.

## 5. Quando NON abbassare il prezzo

- Se il concorrente ha **magazzino proprio**: ha una struttura di costo che tu non puoi eguagliare. Si compete su contenuto, servizio e varianti, non sul prezzo.
- Se il tuo margine è già sotto soglia: vendere di più in perdita accelera il fallimento e peggiora anche le metriche (più ordini = più occasioni di difetto).
- Se il problema è la **conversione** e non il traffico: prima si guarda il listing (`06`). Il prezzo è l'ultima leva, non la prima.

Prima di toccare il prezzo, controlla in Seller Hub: se l'inserzione ha impression ma non clic, è un problema di titolo/foto/prezzo nei listati; se ha clic ma non ordini, è la scheda (foto, item specifics, spedizione, tempi, resi).

## 6. Il conto economico mensile

Il margine per ordine non è il tuo profitto. Ogni mese sottrai i costi fissi:

```
margine_totale = Σ margine per ordine
  − abbonamento negozio
  − software / feed / gestionale
  − quota di spedizioni sbagliate e rimborsi non recuperati
  − pubblicità non attribuita a un singolo ordine
  = risultato operativo (ante imposte)
```

Poi dividi per le ore lavorate. Quel numero — **euro all'ora** — è la sola metrica che dice se il progetto merita di continuare. Rifallo ogni mese, onestamente. È l'unica difesa contro il fatturato che cresce e il conto che resta fermo.

## 7. Errori che costano

- Calcolare il margine sul prezzo dell'articolo dimenticando la spedizione nel calcolo della commissione.
- Dimenticare la quota fissa per ordine su prodotti a basso prezzo.
- Usare il tasso di reso "di settore" invece del proprio dopo i primi 50 ordini.
- Non aggiornare `fee.json` quando le tariffe cambiano: continui a decidere su un mondo che non esiste più.
- Ragionare in percentuale su articoli economici e in euro su articoli costosi, cambiando metro secondo comodità.
- Non considerare l'IVA nel prezzo di vendita quando il regime la prevede (vedi `09` e il commercialista).
