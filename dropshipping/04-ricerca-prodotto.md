# Ricerca prodotto — metodo, non intuizione

Il prodotto non si "sente": si verifica sui dati che eBay stessa mette a disposizione. La regola del repo vale anche qui: **nessun numero inventato**. Domanda, prezzi e concorrenza si leggono dalle fonti native.

## 1. Le fonti (in ordine di affidabilità)

| Fonte | Cosa ti dice | Dove |
|---|---|---|
| **Ricerche di mercato / Terapeak** | Venduto storico, prezzo medio di vendita, sell-through, andamento | Seller Hub → Ricerche |
| **Risultati "Inserzioni vendute"** | Prove concrete di vendita e prezzi reali negli ultimi giorni | Ricerca eBay → filtro *Venduti* |
| **Pagina della categoria** | Restrizioni, item specifics obbligatori, concorrenza reale | Ricerca per categoria |
| **I tuoi dati** | Traffico, conversione, ordini per inserzione | Seller Hub → Prestazioni / Traffico |
| Video e liste "prodotti vincenti 2026" | Nulla di verificabile | Ignorali |

**Attenzione al venduto:** un articolo con molte vendite può essere venduto da un solo concorrente aggressivo. Guarda sempre **quanti venditori** e **a che prezzo**, non solo quante unità.

## 2. I filtri di ammissibilità (prima di guardare i numeri)

Elimina subito, senza discutere:

- categorie vietate o soggette a restrizioni che non puoi soddisfare;
- prodotti a marchio senza autorizzazione o documenti di provenienza;
- elettrico, giocattoli, cosmetici, contatto alimentare, dispositivi medici, integratori **senza** documentazione di conformità del fornitore (`09-fisco-e-conformita.md`);
- articoli fragili, oltre ~2 kg o ingombranti, se il fornitore non ha imballo e corriere adeguati;
- prodotti con **taglie** o compatibilità critica (ricambi auto, filtri, cartucce): tasso di reso strutturalmente alto, a meno che tu non sappia gestire la tabella di compatibilità;
- batterie al litio e articoli con restrizioni di trasporto, se non hai un fornitore attrezzato;
- prodotti che richiedono assistenza tecnica post-vendita che non puoi dare.

## 3. I criteri di selezione

| Criterio | Soglia di lavoro | Perché |
|---|---|---|
| **Margine assoluto per ordine** | Fissa la tua soglia minima in euro e non scendere | Sotto quella soglia il tempo di gestione mangia tutto |
| **Margine percentuale** | Deve reggere anche con resi e pubblicità dentro | Il margine "lordo" iniziale si dimezza in fretta |
| **Domanda dimostrata** | Vendite recenti e continuative, non un picco isolato | Un picco è stagionalità o un video virale già finito |
| **Sell-through** | Alto = domanda che assorbe l'offerta | Molte inserzioni e poche vendite = mercato saturo |
| **Concorrenza** | Pochi venditori allineati, spazio per differenziare | Se 20 venditori hanno lo stesso prezzo al centesimo, il prezzo non è la tua leva |
| **Prezzo medio di vendita stabile** | Prezzo che non crolla mese su mese | Un prezzo in caduta è una guerra in corso: non entrarci |
| **Peso e volume** | Leggero e regolare | Spedizione = margine |
| **Tasso di reso atteso** | Basso, per categoria | Entra nel prezzo (`05`) |
| **Stagionalità** | Nota e pianificata | Va bene vendere stagionale, non va bene scoprirlo a gennaio |

Le soglie numeriche **le fissi tu** e le scrivi in `data/prodotti.json`: dipendono dalla tua categoria, dai tuoi costi e dal tuo tempo. Chi ti vende soglie universali ti sta vendendo un corso.

## 4. Il processo, in un'ora

1. **Parti dal fornitore, non dal prodotto.** Prendi il suo listino e ordinalo per marginalità potenziale. Cercare "il prodotto vincente" e poi chi lo fornisce è il percorso lungo.
2. **Prendi 20 candidati** dal listino: leggeri, non vietati, con documentazione a posto.
3. Per ciascuno, cerca su eBay **l'articolo esatto** (non "simile"): guarda inserzioni attive e vendute, prezzi, numero di venditori.
4. Scarta chi non ha domanda dimostrata o ha prezzo di vendita ≤ costo fornitore + commissioni. Di solito restano 4–6 candidati.
5. Per i sopravvissuti compila la **scheda prodotto** (sotto) e passa il calcolatore: `node dropshipping/calcolatore.js`.
6. **Ordina un campione** dei 2–3 migliori. Nessuna pubblicazione senza campione ricevuto.
7. Pubblica, misura 14 giorni, decidi: tieni, correggi il listing, o togli.

## 5. La scheda prodotto

Compila `dropshipping/data/prodotti.json`. Campi:

```json
{
  "sku": "identificativo tuo",
  "nome": "nome commerciale",
  "categoria": "categoria eBay",
  "fornitore": "nome fornitore",
  "costoProdotto": 0,
  "costoSpedizioneFornitore": 0,
  "prezzoVendita": 0,
  "spedizioneAddebitata": 0,
  "tassoResoAtteso": 0,
  "costoResoUnitario": 0,
  "adRate": 0,
  "pesoKg": 0,
  "domanda": { "fonte": "Terapeak", "venduti30gg": null, "venditori": null, "prezzoMedio": null, "rilevatoIl": "" },
  "note": ""
}
```

I campi `domanda` con valore `null` significano **non rilevato**, e vanno lasciati `null` finché non li leggi dalla fonte. Non riempirli a occhio: un dato inventato è peggio di un dato mancante, perché smette di sembrare un'ipotesi.

## 6. Gli errori di selezione più costosi

- **Scegliere per passione.** Il tuo interesse per la categoria non è domanda di mercato.
- **Entrare in un mercato già in guerra** perché "vende tantissimo".
- **Ignorare il peso.** Il prodotto perfetto a 900 grammi non è perfetto.
- **Un prodotto solo.** Se funziona, il fornitore o il concorrente lo replicano; se non funziona, hai zero alternative. Si lavora a gruppi coerenti di articoli.
- **Pubblicare senza campione**, perché "tanto la foto c'è".
- **Confondere stagionalità con crescita.** Tre settimane di salita a novembre non sono un trend.
- **Fidarsi del catalogo del fornitore** come prova di domanda: il fornitore lo ha in catalogo, non venduto.
