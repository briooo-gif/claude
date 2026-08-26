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
dropshipping/           ← percorso completo per aprire e gestire uno shop eBay in dropshipping
  calcolatore.js        ← margine per ordine con tutte le commissioni
  data/fee.json         ← commissioni: segnaposto da compilare con le tariffe ufficiali
  data/prodotti.json    ← schede prodotto da valutare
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

## Dropshipping eBay

Blocco autonomo, in `dropshipping/`: modello economico, policy eBay sul sourcing, verifica dei fornitori, ricerca prodotto sui dati nativi, listing, operazioni quotidiane, standard di vendita, fisco e conformità, scaling e un piano operativo di 90 giorni. Indice in `dropshipping/00-indice.md`.

```bash
node dropshipping/calcolatore.js          # margine per ordine sui prodotti in data/prodotti.json
node dropshipping/calcolatore.js --help   # calcolo singolo da riga di comando
```

Le commissioni in `dropshipping/data/fee.json` sono **segnaposto**: vanno compilate con le tariffe ufficiali della propria categoria (`"verificato": true`) prima di usare i risultati per decidere. Finché non lo sono, il calcolatore lo dice a ogni esecuzione.

## Skill

In `.claude/skills/` ci sono sette skill che rendono ripetibile il lavoro dell'agenzia: `agency-pricing`, `brand-outreach`, `creator-audit`, `media-kit`, `campaign-report` per l'agenzia; `ebay-dropshipping` e `dropship-product-check` per lo shop. Si attivano da sole quando il lavoro le riguarda.

## Avvertenze

- I contenuti del playbook sono **metodo commerciale, non consulenza legale o fiscale**. Contratti, fatturazione e obblighi di disclosure pubblicitaria vanno validati da un professionista abilitato.
- Requisiti e regole delle piattaforme (soglie Affiliate/Partner, monetizzazione live) cambiano: verificali sulle fonti ufficiali prima di prometterli a un creator.
- Il materiale su dropshipping include **fisco, IVA, dogana e conformità dei prodotti**: è un elenco di domande da porre a un commercialista o a un legale, non una risposta. Commissioni, policy e soglie di eBay cambiano: verificale sulle pagine ufficiali prima di costruirci un conto economico.
- Il form della vetrina apre il client di posta. Per l'invio automatico va collegato un backend o un servizio di form.
