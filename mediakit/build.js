#!/usr/bin/env node
/* Genera un media kit HTML stampabile (A4) per ogni creator.
   Uso: node mediakit/build.js [slug]   — senza slug genera tutti.
   Output: mediakit/out/<slug>.html — apri e stampa in PDF (Ctrl+P). */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(__dirname, 'out');

const brand = JSON.parse(fs.readFileSync(path.join(ROOT, 'brand/brand.json'), 'utf8'));
const { creators, demo } = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/creators.json'), 'utf8'));

const nf = new Intl.NumberFormat('it-IT');
const eur = n => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
const k = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : nf.format(n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const stat = (v, l) => `<div class="s"><b>${esc(v)}</b><span>${esc(l)}</span></div>`;
const bar  = (l, v) => `<div class="b"><div class="bl"><span>${esc(l)}</span><b>${v}%</b></div><div class="bt"><i style="width:${v}%"></i></div></div>`;

function page(c) {
  const p = c.piattaforme, a = c.audience, t = c.tariffe;
  const reach = Object.values(p).reduce((s, x) => s + (x.follower || 0), 0);
  const liveView = (p.tiktok?.viewMedieLive || 0) + (p.twitch?.ccvMedio || 0);
  // Contatti di un'attivazione = spettatori unici della live + reach delle clip verticali derivate
  const contattiLive = Math.round(liveView * 3);
  const cl = c.clipping || { clipPerLive: 0, viewMediaClip: 0 };
  const contattiClip = cl.clipPerLive * cl.viewMediaClip;
  const contattiTot = contattiLive + contattiClip;
  const cpmStimato = contattiTot ? (t.liveIntegration / (contattiTot / 1000)) : 0;
  const iniz = c.nome.split(' ').map(w => w[0]).join('').slice(0, 2);

  return `<!DOCTYPE html><html lang="it"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Media kit · ${esc(c.nome)} · ${esc(brand.nome)}</title>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{--cc:${c.colore};--bg:${brand.colori.bg};--surface:${brand.colori.surface};--border:${brand.colori.border};--tx:${brand.colori.text};--mut:${brand.colori.textMuted};--a2:${brand.colori.accent2}}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0a0a0f;font-family:Inter,system-ui,sans-serif;color:var(--tx);padding:24px 12px}
.sheet{width:210mm;min-height:297mm;margin:0 auto 20px;background:var(--bg);padding:16mm 14mm;position:relative;box-shadow:0 20px 60px -20px #000}
h1,h2,h3{font-family:'Space Grotesk',sans-serif;letter-spacing:-.02em}
.top{display:flex;justify-content:space-between;align-items:center;padding-bottom:10mm;border-bottom:1px solid var(--border)}
.logo{display:flex;align-items:center;gap:8px;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:15px}
.dot{width:9px;height:9px;border-radius:50%;background:var(--cc)}
.kicker{font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:var(--mut)}
.hero{display:flex;gap:16px;align-items:center;margin:10mm 0 8mm}
.av{width:78px;height:78px;border-radius:50%;border:2px solid var(--cc);display:grid;place-items:center;font-family:'Space Grotesk',sans-serif;font-size:26px;font-weight:700;color:var(--cc);flex:0 0 auto}
.hero h1{font-size:34px;line-height:1.05}
.hero .h{color:var(--cc);font-weight:600;font-size:14px;margin-top:2px}
.hero .c{font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--mut);margin-top:5px}
.bio{font-size:12.5px;color:var(--mut);line-height:1.65;margin-bottom:8mm}
.h2{font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--cc);font-weight:700;margin:7mm 0 3mm;font-family:'Space Grotesk',sans-serif}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--border);border:1px solid var(--border);border-radius:10px;overflow:hidden}
.s{background:var(--surface);padding:11px 9px;text-align:center}
.s b{display:block;font-family:'Space Grotesk',sans-serif;font-size:19px}
.s span{font-size:8.5px;color:var(--mut);text-transform:uppercase;letter-spacing:.07em}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:9mm}
.b{margin-bottom:7px}
.bl{display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px}
.bl b{color:var(--cc)}
.bt{height:5px;background:var(--surface);border-radius:3px;overflow:hidden}
.bt i{display:block;height:100%;background:var(--cc)}
.tags{display:flex;gap:5px;flex-wrap:wrap}
.tag{font-size:10px;border:1px solid var(--border);background:var(--surface);border-radius:5px;padding:4px 9px;color:var(--mut)}
table{width:100%;border-collapse:collapse;font-size:11.5px}
th{text-align:left;font-size:8.5px;text-transform:uppercase;letter-spacing:.1em;color:var(--mut);padding:0 0 6px;font-weight:600}
td{padding:8px 0;border-top:1px solid var(--border)}
td.r{text-align:right;font-family:'Space Grotesk',sans-serif;font-weight:700;color:var(--cc)}
.note{font-size:9.5px;color:var(--mut);margin-top:4mm;line-height:1.6}
.foot{position:absolute;left:14mm;right:14mm;bottom:10mm;display:flex;justify-content:space-between;font-size:9px;color:var(--mut);border-top:1px solid var(--border);padding-top:5mm}
.demo{background:#3a2f0a;border:1px solid #7a6516;color:#fbbf24;font-size:10px;padding:6px 10px;border-radius:6px;margin-bottom:6mm}
@media print{body{background:#fff;padding:0}.sheet{box-shadow:none;margin:0;width:auto;min-height:auto}@page{size:A4;margin:0}}
</style></head><body>
<div class="sheet">
  <div class="top"><div class="logo"><span class="dot"></span>${esc(brand.nome)}</div><div class="kicker">Media kit · ${new Date().toLocaleDateString('it-IT', { month: 'long', year: 'numeric' })}</div></div>
  ${demo ? '<div class="demo" style="margin-top:6mm">Dati dimostrativi — sostituire con metriche reali prima dell\'invio a un brand.</div>' : ''}
  <div class="hero"><div class="av">${esc(iniz)}</div><div>
    <h1>${esc(c.nome)}</h1><div class="h">${esc(c.handle)}</div><div class="c">${esc(c.categoria)} · ${esc(c.citta)} · Tier ${esc(c.tier)}</div>
  </div></div>
  <p class="bio">${esc(c.bio)}</p>

  <div class="h2">Reach complessiva</div>
  <div class="stats">
    ${stat(k(reach), 'Follower totali')}
    ${stat(nf.format(liveView), 'Spettatori medi live')}
    ${stat(c.oreLiveSettimana + 'h', 'Live a settimana')}
    ${stat(c.lingue.join(' / '), 'Lingue')}
  </div>

  <div class="h2">Piattaforme</div>
  <table><tr><th>Canale</th><th>Handle</th><th style="text-align:right">Follower</th><th style="text-align:right">Live</th></tr>
  ${Object.entries(p).map(([nome, v]) => `<tr><td style="text-transform:capitalize">${esc(nome)}</td><td style="color:var(--mut)">${esc(v.handle || c.handle)}</td><td class="r">${k(v.follower)}</td><td class="r">${v.ccvMedio ? nf.format(v.ccvMedio) + ' CCV' : v.viewMedieLive ? nf.format(v.viewMedieLive) + ' view' : '—'}</td></tr>`).join('')}
  </table>

  <div class="cols" style="margin-top:7mm">
    <div><div class="h2" style="margin-top:0">Genere</div>${bar('Donne', a.f)}${bar('Uomini', a.m)}${bar('Altro / n.d.', a.altro)}</div>
    <div><div class="h2" style="margin-top:0">Eta</div>${Object.entries(a.eta).map(([r, v]) => bar(r, v)).join('')}</div>
  </div>
  <div class="tags" style="margin-top:4mm">${a.topPaesi.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>

  <div class="foot"><span>${esc(brand.nome)} · ${esc(brand.email)}</span><span>${esc(brand.dominio)}</span></div>
</div>

<div class="sheet">
  <div class="top"><div class="logo"><span class="dot"></span>${esc(brand.nome)}</div><div class="kicker">${esc(c.nome)} · Formati e tariffe</div></div>

  <div class="h2">Formati disponibili</div>
  <div class="tags">${c.formati.map(f => `<span class="tag">${esc(f)}</span>`).join('')}</div>

  <div class="h2">Listino</div>
  <table>
    <tr><th>Formato</th><th>Cosa include</th><th style="text-align:right">Tariffa</th></tr>
    <tr><td>Live integration</td><td style="color:var(--mut)">Menzione integrata + demo prodotto + link in descrizione</td><td class="r">${eur(t.liveIntegration)}</td></tr>
    <tr><td>Segment dedicato 15'</td><td style="color:var(--mut)">Blocco esclusivo con script concordato + call to action</td><td class="r">${eur(t.segment15)}</td></tr>
    <tr><td>TikTok post</td><td style="color:var(--mut)">Video verticale editato, pubblicato in feed, 7gg whitelisting</td><td class="r">${eur(t.tiktokPost)}</td></tr>
    <tr><td>Story pack</td><td style="color:var(--mut)">3 storie con swipe up / link sticker</td><td class="r">${eur(t.storyPack)}</td></tr>
    <tr><td><b>Bundle mensile</b></td><td style="color:var(--mut)">4 live integration + 4 TikTok + 8 storie + clipping</td><td class="r">${eur(t.bundleMensile)}</td></tr>
  </table>
  <p class="note">Prezzi netti agenzia, IVA esclusa. Whitelisting/paid amplification e diritti oltre i 30 giorni si quotano a parte (+30-50%). Esclusiva di categoria +25% per il periodo concordato.</p>

  <div class="h2">Stima di performance per attivazione</div>
  <div class="stats">
    ${stat(nf.format(contattiLive), 'Contatti in live')}
    ${stat(nf.format(contattiClip), 'Reach clip derivate')}
    ${stat(nf.format(contattiTot), 'Contatti totali')}
    ${stat(cpmStimato.toFixed(2).replace('.', ',') + ' \u20AC', 'CPM stimato')}
  </div>
  <p class="note"><b style="color:var(--tx)">Come si legge:</b> i contatti in live sono stimati come spettatori medi concorrenti x3 (turnover del pubblico durante la diretta); la reach delle clip come ${cl.clipPerLive} clip verticali x ${nf.format(cl.viewMediaClip)} view medie. Il CPM e calcolato sul totale a partire dalla tariffa di una live integration.<br>Sono stime basate sullo storico delle ultime live, non garanzie di risultato. Ogni campagna esce con link tracciati e codice sconto dedicato: i numeri finali sono verificabili lato brand entro 7 giorni.</p>

  ${c.brandFatti.length ? `<div class="h2">Hanno gia lavorato con ${esc(c.nome)}</div><div class="tags">${c.brandFatti.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>` : ''}
  ${c.esclusivita.length ? `<div class="h2">Vincoli e categorie escluse</div><div class="tags">${c.esclusivita.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>` : ''}

  <div class="h2">Come si procede</div>
  <p class="note" style="font-size:11px">1. Brief e obiettivo → 2. Proposta formati e date entro 48h → 3. Contratto e conferma → 4. Script e prova tecnica → 5. Live → 6. Report entro 7 giorni con reach, CPM, click e conversioni.</p>

  <div class="foot"><span>Contatti commerciali: ${esc(brand.email)} · ${esc(brand.telefono)}</span><span>${esc(brand.dominio)}</span></div>
</div>
</body></html>`;
}

const arg = process.argv[2];
const target = arg ? creators.filter(c => c.slug === arg) : creators;
if (!target.length) { console.error(`Nessun creator con slug "${arg}". Disponibili: ${creators.map(c => c.slug).join(', ')}`); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
target.forEach(c => {
  fs.writeFileSync(path.join(OUT, c.slug + '.html'), page(c));
  console.log('✓ mediakit/out/' + c.slug + '.html');
});
console.log(`\n${target.length} media kit generati. Apri il file e stampa in PDF (A4, margini 0, grafica di sfondo attiva).`);
