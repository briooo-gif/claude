# Dropshipping su eBay — indice

Percorso completo per aprire e gestire uno shop eBay in dropshipping: dal modello economico alle policy, dai fornitori al listing, fino alla gestione quotidiana e alla fiscalità.

Ogni file è autonomo e pensato per essere usato **mentre si lavora**, non letto una volta sola. L'ordine consigliato la prima volta è quello numerico: le prime tre schede decidono se il progetto sta in piedi, le altre lo fanno funzionare.

| File | A cosa serve | Quando lo apri |
|---|---|---|
| `01-modello.md` | Come si guadagna davvero, e dove si perde | Prima di spendere un euro |
| `02-policy-ebay.md` | La regola che chiude gli account, limiti e sospensioni | Prima di scegliere il fornitore |
| `03-fornitori.md` | Trovare, verificare e negoziare con un fornitore vero | Setup e ogni volta che se ne valuta uno nuovo |
| `04-ricerca-prodotto.md` | Metodo di selezione prodotto sui dati eBay | Ogni settimana |
| `05-pricing-margini.md` | Formula del margine con tutte le commissioni | Prima di ogni pubblicazione |
| `06-listing.md` | Titolo, item specifics, foto, come funziona la ricerca | Ogni pubblicazione |
| `07-operations.md` | Ordini, tracking, scorte, automazione | Ogni giorno |
| `08-servizio-e-metriche.md` | Resi, contestazioni, standard di vendita, KPI | Ogni settimana |
| `09-fisco-e-conformita.md` | Partita IVA, IVA UE, GPSR, EPR, sicurezza prodotto | Prima di vendere, poi con il commercialista |
| `10-scaling.md` | Da account nuovo a shop strutturato, e come si esce dal dropshipping | Dopo i primi 100 ordini |
| `11-piano-90-giorni.md` | Il piano operativo, settimana per settimana | Il primo giorno, e ogni lunedì |

## Strumenti nel repo

```bash
node dropshipping/calcolatore.js                 # margine su tutti i prodotti in data/prodotti.json
node dropshipping/calcolatore.js --help          # calcolo singolo da riga di comando
```

Le commissioni stanno in `dropshipping/data/fee.json`: **sono segnaposto**, vanno compilate con i valori reali della tua categoria e del tuo paese prima di fidarsi di qualsiasi calcolo. Finché `"verificato": false`, il calcolatore lo dice a ogni esecuzione.

## I sette principi

1. **Il dropshipping non è un modello di business, è un modello di fulfillment.** Toglie il magazzino, non toglie il lavoro: il valore lo crei nella selezione del prodotto, nel servizio e nel listing. Nessuno paga per il fatto che tu non abbia un magazzino.
2. **Il fornitore è il prodotto.** Vendi la sua affidabilità con il tuo nome sopra. Un fornitore che sbaglia una spedizione su venti ti costa l'account, non un ordine.
3. **Rivendere da un altro negozio online è vietato da eBay.** Non è una zona grigia, non è "se non te ne accorgono": è la regola scritta nella policy sul dropshipping. Vedi `02-policy-ebay.md`.
4. **Il margine si calcola prima, al lordo di tutto.** Commissione sul valore finale, quota fissa per ordine, spedizione, resi attesi, pubblicità. Un prodotto che margina il 12% sulla carta margina zero nella realtà.
5. **Nessun numero inventato.** Domanda, prezzi e sell-through si leggono nei dati nativi di eBay (Ricerche di mercato / Terapeak in Seller Hub), non nei video di chi vende corsi. Se un dato manca, si scrive che manca.
6. **Le stime si dichiarano stime**, con il metodo di calcolo accanto. Vale per le previsioni di vendita come per i tempi di consegna promessi in inserzione.
7. **Gli standard di vendita vengono prima del fatturato.** Un account "Sotto lo standard" perde visibilità, paga commissioni maggiorate e vale zero. Prima si difende la metrica, poi si scala.

## Avvertenza

Questo materiale è **metodo commerciale e operativo, non consulenza legale, fiscale o doganale**. Partita IVA, regime fiscale, IVA intracomunitaria e importazioni, obblighi di conformità del prodotto e responsabilità del venditore vanno validati da un commercialista e, dove serve, da un legale.

Le regole delle piattaforme e le commissioni **cambiano**: ogni numero che riguarda eBay va verificato sulle pagine ufficiali (`ebay.it` → Guida per i venditori, Seller Hub → Standard di vendita e Tariffe) prima di costruirci sopra un conto economico.
