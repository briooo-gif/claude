---
name: creator-audit
description: Valuta un creator candidato all'agenzia, ne prepara l'onboarding e diagnostica un canale che non cresce o che sta calando. Usala per decidere se prendere un talento, per impostare i primi 30 giorni, o quando un creator del roster perde spettatori, engagement o motivazione. Trigger - "valutiamo questo creator", "vale la pena prenderlo", "il canale sta calando", "onboarding", "audit canale".
---

# Audit e onboarding creator

Percorso completo in `playbook/06-onboarding-creator.md`; benchmark di crescita in `playbook/03-growth-tiktok.md` e `playbook/04-growth-twitch.md`.

## Valutazione di un candidato

Pesa in quest'ordine — **la costanza prima dei numeri assoluti**:

| Criterio | Peso | Segnale positivo |
|---|---|---|
| Costanza live | Alto | ≥ 4 giorni distinti a settimana negli ultimi 60 |
| Retention | Alto | durata media di visione in crescita |
| Community | Alto | chatter unici / CCV > 30% |
| Trend 90gg | Medio | CCV e follower in salita |
| Numeri assoluti | Medio | contano meno di quanto il creator creda |
| Vendibilità ai brand | Medio | sa parlare di un prodotto senza sembrare finto |
| Rischio reputazionale | **Bloccante** | storico contenuti pulito |

Chiudi con un verdetto esplicito: **prendere / rimandare di 3 mesi con obiettivi / non prendere**, e il motivo in una riga.

## Diagnosi di un canale in calo

Controlla in quest'ordine, fermandoti alla prima causa trovata:
1. **Costanza** — sono cambiati orari o frequenza? È la causa nel 60% dei casi.
2. **Apertura** — la live inizia in azione o "aspettando gente"?
3. **Saturazione sponsor** — quante live sponsorizzate sulle ultime dieci? Sopra il 40% il pubblico scappa.
4. **Funnel di scoperta** — quanti short al giorno? Sotto 3 su TikTok la crescita si ferma.
5. **Carico e motivazione** — chiedi al creator il carico da 1 a 10 prima di guardare qualunque altro numero.

## Onboarding

Settimana 1 fondamenta e veti · 2 asset e media kit · 3 lista brand e prima ondata outreach · 4 primo deal e piano 90 giorni.

Aggiorna sempre `data/creators.json` con metriche **reali** e rigenera il media kit con `node mediakit/build.js <slug>`.

## Regola non negoziabile

Se il carico dichiarato dal creator è sopra 8/10, si taglia qualcosa prima di aggiungere qualunque deal. Un creator bruciato costa più di un deal perso.
