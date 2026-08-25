---
name: brand-outreach
description: Costruisce liste di brand target, scrive email di primo contatto e sequenze di follow-up, e prepara le risposte alle obiezioni. Usala quando bisogna trovare clienti per un creator, scrivere un pitch a un brand, riattivare un contatto fermo o preparare una call commerciale. Trigger - "scrivi al brand", "trova brand per", "follow-up", "come rispondo a questa obiezione", "pitch".
---

# Outreach ai brand

Metodo completo in `playbook/02-outreach-brand.md`.

## Costruire la lista target

Parti **dai dati di audience del creator** (`data/creators.json`), mai dai gusti personali. Per ogni creator cerca:
1. competitor diretti dei brand già presenti in `brandFatti`
2. aziende che investono in paid social sullo stesso target
3. brand che hanno appena lanciato un prodotto o raccolto capitale
4. categorie compatibili con `esclusivita` (escludi subito le incompatibili)

Produci una tabella: brand · settore · perché ha senso · ruolo da contattare · aggancio specifico.

## Scrivere l'email fredda

Vincoli non negoziabili: **max 120 parole**, oggetto con un dato concreto, un solo link, una sola domanda, nessun allegato al primo contatto, niente superlativi.

Struttura: aggancio che dimostra ricerca → chi è il creator con **dati di audience** (non follower) → una prova con numeri reali → richiesta piccola (15 minuti).

Usa solo risultati realmente presenti in `data/cases.json`. Se non esiste un case study pertinente, **non inventarlo**: usa un dato di audience al suo posto.

## Sequenza

Giorno 0 email · +3 dato nuovo · +8 case study · +15 LinkedIn · +30 chiusura educata. Poi stop fino al trimestre successivo.

## Obiezioni

Consulta la tabella in `playbook/02-outreach-brand.md`. Regola generale: davanti al prezzo si riduce lo **scope**, mai la tariffa unitaria.

## Registra sempre

Ogni contatto nuovo va aggiunto a `data/deals.json` con stato `Lead` e un `prossimoStep` con data. Un contatto senza prossimo passo è un contatto perso.
