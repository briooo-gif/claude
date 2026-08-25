---
name: media-kit
description: Genera o aggiorna il media kit PDF/HTML di un creator del roster, con metriche, audience, formati e listino. Usala quando serve un media kit da mandare a un brand, quando le metriche di un creator cambiano, o quando entra un nuovo talento in agenzia. Trigger - "media kit", "scheda creator per il brand", "aggiorna i numeri di", "mandagli la presentazione".
---

# Generare un media kit

## Comando

```bash
node mediakit/build.js            # tutti i creator
node mediakit/build.js luna-vale  # uno solo
```

Output in `mediakit/out/<slug>.html`. Due pagine A4: profilo+audience, formati+listino+stime. Si esporta in PDF stampando dal browser (A4, margini 0, grafica di sfondo attiva).

## Prima di generare

1. Aggiorna la scheda in `data/creators.json` con i numeri **reali del mese corrente**: follower per piattaforma, CCV medio, view medie live, ore settimanali, split di audience.
2. Verifica che `esclusivita` e `brandFatti` siano attuali.
3. Controlla che le `tariffe` siano allineate al listino corrente (vedi skill `agency-pricing`).
4. Se i dati sono ancora dimostrativi, il flag `demo: true` in `data/creators.json` fa comparire un avviso nel kit: **rimuovilo solo quando i numeri sono veri**.

## Regole di contenuto

- Nessuna metrica senza fonte verificabile nelle analytics native.
- Le stime di performance sono etichettate come stime, con il metodo accanto.
- Il media kit non promette conversioni: descrive il pubblico e il formato.
- Se un numero è calato, si aggiorna comunque. Un kit gonfiato produce una campagna deludente e nessun rinnovo.

## Personalizzazione per un brand specifico

Per un pitch importante, duplica il file generato e aggiungi in coda una pagina con: perché quel creator è giusto per quel brand, un'idea di attivazione concreta, le date disponibili. È la parte che chiude i deal.
