---
name: campaign-report
description: Prepara il tracciamento prima di una campagna e costruisce il report finale da consegnare al brand, con CPM, CPA, retention del segment e proposta di rinnovo. Usala quando una campagna sta per partire (setup UTM e codici) o è appena finita (report entro 7 giorni). Trigger - "report campagna", "come è andata", "prepara il tracciamento", "consegna i risultati", "rinnovo".
---

# Tracciamento e report di campagna

Struttura completa in `playbook/07-report-campagna.md`; definizioni in `playbook/08-metriche.md`.

## Prima della live (obbligatorio)

- [ ] UTM: `?utm_source=<piattaforma>&utm_medium=live&utm_campaign=<brand>-<mese>&utm_content=<creator>`
- [ ] Codice sconto **dedicato al singolo creator**, mai condiviso
- [ ] Link brevi distinti per pannello, descrizione e bio
- [ ] Baseline: CCV medio delle ultime 5 live non sponsorizzate (serve per la retention del segment)

Senza questi quattro punti la campagna non è misurabile e non si rinnoverà.

## Dopo la live

Screenshot delle analytics entro **48 ore**: alcune piattaforme aggregano i dati dettagliati dopo pochi giorni.

## Il report

Sette sezioni: sintesi in una pagina · deliverable consegnati con link · tabella performance · contenuti derivati · sentiment con estratti reali (anche critici) · cosa abbiamo imparato · proposta successiva con prezzo.

La metrica più onesta da mettere in evidenza è la **retention di segment**: CCV durante lo sponsor diviso CCV nei 10 minuti precedenti. Dice se abbiamo tenuto il pubblico o l'abbiamo fatto scappare.

## Regole

- Consegna entro 7 giorni dalla fine. Dopo, l'attenzione del brand è altrove.
- Un numero andato male sta nel report, con spiegazione e correzione proposta.
- Nessun dato inventato o arrotondato in meglio: se manca, si scrive che manca.
- La proposta di rinnovo va **dentro** il report, non in una mail due settimane dopo.

## Dopo la consegna

Aggiorna `data/deals.json` (stato, note) e, se il risultato è pubblicabile e il brand acconsente, aggiungi il case study a `data/cases.json` con numeri reali.
