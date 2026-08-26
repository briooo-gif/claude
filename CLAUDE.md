# Contesto del repository

Sistema operativo completo di un'agenzia di talent management per creator che fanno **live streaming su TikTok e Twitch**. Quattro blocchi: vetrina pubblica, media kit, gestionale interno, playbook.

In `dropshipping/` vive un **quinto blocco autonomo**: il percorso completo per aprire e gestire uno shop eBay in dropshipping (policy, fornitori, ricerca prodotto, listing, operations, fisco, scaling). Non dipende dal resto del repo e non tocca brand, dati o pagine dell'agenzia.

## Regole non negoziabili

1. **Il brand sta in un solo posto.** `brand/brand.json` è la fonte unica di nome, claim, contatti e colori. Non scrivere mai un colore esadecimale o il nome dell'agenzia dentro `site/`, `ops/` o `mediakit/`: leggi da lì.
2. **Tutto è data-driven.** Le pagine renderizzano da `data/*.json`. Per aggiungere un creator, un servizio o un deal si modifica il JSON, non l'HTML.
3. **I dati dimostrativi sono etichettati.** I file con `"demo": true` fanno comparire un avviso su sito e media kit. Non rimuovere il flag finché i numeri non sono reali e verificati.
4. **Nessun numero inventato.** Metriche, case study e risultati vanno dalle analytics native. Se un dato manca, si scrive che manca.
5. **Niente dipendenze.** Il progetto gira con Python 3 (server) e Node (media kit). Non introdurre framework o build step senza motivo forte.
6. **Le stime si dichiarano stime**, con il metodo di calcolo accanto. Mai presentarle come garanzie di risultato.

## Comandi

```bash
./serve.sh                          # server locale su :8080
node mediakit/build.js [slug]       # genera i media kit
node dropshipping/calcolatore.js    # margine per ordine sui prodotti in dropshipping/data/prodotti.json
```

Il sito legge i JSON via `fetch`: va servito via HTTP, non aperto con `file://`.

## Coerenza dei numeri

Il pricing segue un modello unico, definito in `playbook/01-pricing.md`:

```
contatti = (spettatori_medi_live × 3 + clipPerLive × viewMediaClip) × esecuzioni
CPM      = tariffa / (contatti / 1000)
```

Se cambi le tariffe in `data/creators.json`, **ricontrolla che il CPM risultante resti nella fascia della categoria** (8–20 € per la maggior parte). Un CPM fuori scala segnala che tariffa e audience non sono allineate, e il media kit lo mostrerà al brand.

## Skill disponibili

`.claude/skills/`: `agency-pricing` (quotare un deal), `brand-outreach` (trovare e contattare brand), `creator-audit` (valutare un talento, diagnosticare un canale), `media-kit` (generare le schede), `campaign-report` (tracciamento e report), `ebay-dropshipping` (aprire e gestire lo shop), `dropship-product-check` (valutare un prodotto e il suo margine).

Quando impari qualcosa di riutilizzabile sul mestiere dell'agenzia, aggiornane una o creane una nuova: è così che il repo migliora.

## Dropshipping: le regole del blocco

1. **Il sourcing da un altro rivenditore o marketplace è vietato da eBay.** Il dropshipping ammesso è quello da grossista o produttore. Ogni consiglio che implica l'altra strada va rifiutato, non ottimizzato.
2. **Le commissioni stanno in `dropshipping/data/fee.json`**, mai scritte a mano nei calcoli o nei testi. Finché `"verificato": false` il calcolatore avvisa: i suoi risultati non si usano per decidere.
3. **Domanda, prezzi e sell-through vengono dai dati nativi di eBay** (Seller Hub → Ricerche, filtro *Venduti*). Se un dato non è rilevato resta `null`: un numero inventato è peggio di un campo vuoto.
4. **Soglie e standard di vendita si leggono nel Seller Hub dell'utente**, non a memoria: eBay li cambia.
5. **Fisco, dogana e conformità del prodotto**: si danno le domande da porre, mai la risposta definitiva. Si rimanda sempre a un commercialista o a un legale.

## Attenzione

Il playbook contiene metodo commerciale, non consulenza legale o fiscale. Contratti, fatturazione e obblighi di disclosure pubblicitaria vanno validati da un professionista abilitato. I requisiti delle piattaforme (soglie Affiliate/Partner, monetizzazione live) cambiano: verificali sulle fonti ufficiali.
