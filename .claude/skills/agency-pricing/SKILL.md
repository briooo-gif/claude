---
name: agency-pricing
description: Quota una collaborazione tra un brand e un creator live (TikTok/Twitch) e produce una proposta commerciale. Usala quando arriva un brief da un brand, quando bisogna decidere un prezzo, valutare uno sconto, quotare un'esclusiva di categoria o il whitelisting, o costruire un bundle. Trigger - "quanto chiediamo", "fai una proposta per", "quotami", "questo brand offre X, accettiamo?", "sconto".
---

# Quotare una collaborazione

## 1. Raccogli gli input (chiedi solo quello che manca)

- Creator coinvolto → leggi la sua scheda in `data/creators.json`
- Formato richiesto e numero di esecuzioni
- Categoria merceologica del brand
- Diritti d'uso richiesti: solo organico? whitelisting? per quanto tempo?
- Esclusiva di categoria richiesta? per quanto?
- Budget dichiarato dal brand (se c'è)

## 2. Calcola il prezzo base

Applica il metodo di `playbook/01-pricing.md`:

```
spettatori_unici_live ≈ (CCV Twitch + view medie live TikTok) × 3
reach_clip            = clipping.clipPerLive × clipping.viewMediaClip
contatti              = (spettatori_unici_live + reach_clip) × esecuzioni
prezzo_base           = contatti / 1000 × CPM_categoria
```

Non dimenticare le clip derivate: generano di solito la maggior parte dei contatti. Quotare solo sulla diretta regala al brand tutto il resto.

Confronta sempre con il listino già presente in `tariffe` nella scheda del creator: se il calcolo si discosta di oltre il 25%, spiega perché prima di proporlo.

## 3. Applica i moltiplicatori

Esclusiva +25/60% · whitelisting +30/50% · diritti oltre 30gg +20% ogni trimestre · script imposto +15% · revisioni extra +10% ciascuna · categoria sensibile +20% · bundle lungo −10/20%.

## 4. Controlli obbligatori prima di proporre

- [ ] La categoria non è nei `esclusivita` del creator?
- [ ] Non c'è un'esclusiva attiva in conflitto in `data/deals.json`?
- [ ] Il prezzo finale è ≥ 60% del listino?
- [ ] Il costo di produzione è stato sottratto dal margine?

## 5. Output

Presenta **tre opzioni** (base / consigliata / estesa), non un prezzo secco. Per ciascuna:
formato e deliverable · durata dei diritti · prezzo di listino · eventuale sconto **mostrato come riga separata** · prezzo finale · stima di contatti e CPM (dichiarata come stima).

Chiudi con la ripartizione interna: quota agenzia, costi di produzione, netto creator.

Non promettere mai risultati di vendita: si garantisce la prestazione, non il mercato.
