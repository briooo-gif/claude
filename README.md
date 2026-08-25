# Vetrina & sistema operativo dell'agenzia creator

Repository completo di un'agenzia di talent management per creator che fanno **live streaming su TikTok e Twitch**: sito vetrina per i brand, media kit per i creator, gestionale interno e playbook operativo.

Nessuna dipendenza da installare. Serve solo Python 3 (per il server locale) e Node (per generare i media kit).

## Avvio

```bash
./serve.sh          # poi apri http://localhost:8080/site/
```

| Cosa | URL | File |
|---|---|---|
| Vetrina pubblica | `/site/` | `site/index.html` |
| Gestionale interno | `/ops/` | `ops/index.html` |
| Media kit generati | `/mediakit/out/` | `node mediakit/build.js` |

> Il sito legge i dati via `fetch`, quindi **va servito via HTTP**: aprendo i file con doppio clic non carica nulla.

## Struttura

```
brand/brand.json        ← nome, claim, colori, contatti: cambia qui e cambia ovunque
data/
  creators.json         ← il roster: metriche, audience, formati, tariffe
  services.json         ← servizi, processo, FAQ del sito
  cases.json            ← case study
  deals.json            ← pipeline, calendario live, pagamenti (seed del gestionale)
site/                   ← vetrina pubblica, tutta data-driven
ops/index.html          ← gestionale: pipeline drag&drop, roster, calendario, revenue, pagamenti
mediakit/build.js       ← genera un media kit A4 stampabile per creator
playbook/               ← il manuale dell'agenzia (pricing, outreach, growth, contratti, report)
.claude/skills/         ← skill riutilizzabili per lavorare sul repo con Claude Code
```

## Personalizzare

**1. Il brand.** Apri `brand/brand.json`, cambia `nome`, `claim`, contatti e `colori`. Sito, media kit e gestionale si aggiornano da soli — non c'è nessun colore o nome scritto a mano nelle pagine.

**2. Il roster.** In `data/creators.json` ogni creator ha metriche per piattaforma, split di audience, formati e listino. Aggiungi un oggetto all'array e comparirà in vetrina, nel gestionale e nei media kit.

**3. I dati dimostrativi.** Roster, case study e pipeline sono **fittizi** e servono da esempio. I file hanno `"demo": true`, che fa comparire un avviso ben visibile su sito e media kit. Sostituisci i dati con quelli reali e togli il flag prima di pubblicare o di mandare qualcosa a un brand.

## Media kit

```bash
node mediakit/build.js            # tutti
node mediakit/build.js luna-vale  # uno solo
```

Genera `mediakit/out/<slug>.html`: due pagine A4 (profilo + audience, formati + listino + stime). Per il PDF: apri nel browser e stampa in A4, margini 0, con la grafica di sfondo attiva.

## Gestionale

Pipeline con **drag & drop** tra gli stadi, roster con fatturato per creator, calendario live, calcolatore di split e scadenzario pagamenti. Le modifiche sono salvate nel `localStorage` del browser (restano su quel computer, non toccano i file del repo); il pulsante *Ripristina seed* riparte da `data/deals.json`.

## Playbook

Il metodo commerciale dell'agenzia in `playbook/`: come si costruisce una tariffa, come si contattano i brand, come si fa crescere un canale TikTok o Twitch, cosa deve esserci in un contratto, come si consegna un report. Indice in `playbook/00-indice.md`.

## Skill

In `.claude/skills/` ci sono cinque skill che rendono ripetibile il lavoro dell'agenzia: `agency-pricing`, `brand-outreach`, `creator-audit`, `media-kit`, `campaign-report`. Si attivano da sole quando il lavoro le riguarda.

## Avvertenze

- I contenuti del playbook sono **metodo commerciale, non consulenza legale o fiscale**. Contratti, fatturazione e obblighi di disclosure pubblicitaria vanno validati da un professionista abilitato.
- Requisiti e regole delle piattaforme (soglie Affiliate/Partner, monetizzazione live) cambiano: verificali sulle fonti ufficiali prima di prometterli a un creator.
- Il form della vetrina apre il client di posta. Per l'invio automatico va collegato un backend o un servizio di form.
