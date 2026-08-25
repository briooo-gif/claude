/* Vetrina agenzia — rendering data-driven da /brand e /data */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const nf = new Intl.NumberFormat('it-IT');
const eur = n => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
const k = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + 'M'
          : n >= 1e3 ? Math.round(n / 1e3) + 'K' : nf.format(n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const BASE = location.pathname.includes('/site/') ? '../' : './';
const load = p => fetch(BASE + p).then(r => { if (!r.ok) throw new Error(p); return r.json(); });

let BRAND, CREATORS = [];

Promise.all([load('brand/brand.json'), load('data/creators.json'), load('data/services.json'), load('data/cases.json')])
  .then(([brand, cre, srv, cs]) => {
    BRAND = brand; CREATORS = cre.creators;
    applyBrand(brand);
    if (cre.demo || cs.demo) $('#demoBanner').hidden = false;
    renderStats(CREATORS);
    renderFilters(CREATORS);
    renderRoster(CREATORS);
    renderServizi(srv.servizi);
    renderCases(cs.cases);
    renderSteps(srv.processo);
    renderFaq(srv.faq);
    initReveal();
  })
  .catch(err => {
    document.body.insertAdjacentHTML('afterbegin',
      `<div class="demo-banner">Impossibile caricare i dati (${esc(err.message)}). Il sito legge JSON via fetch: servilo con <code>./serve.sh</code>, non aprendo il file direttamente.</div>`);
  });

/* ---------- brand ---------- */
function applyBrand(b) {
  const r = document.documentElement.style;
  const map = { bg: '--c-bg', bgAlt: '--c-bg-alt', surface: '--c-surface', border: '--c-border',
                text: '--c-text', textMuted: '--c-text-muted', accent: '--c-accent', accent2: '--c-accent2',
                success: '--c-success', warn: '--c-warn', danger: '--c-danger' };
  Object.entries(map).forEach(([key, cssVar]) => b.colori[key] && r.setProperty(cssVar, b.colori[key]));
  r.setProperty('--f-display', b.font.display);
  r.setProperty('--f-body', b.font.body);

  $$('[data-brand]').forEach(el => { const v = b[el.dataset.brand]; if (v) el.textContent = v; });
  $$('[data-brand-href]').forEach(el => {
    const key = el.dataset.brandHref;
    if (key === 'mailtoBrand') el.href = 'mailto:' + b.email;
    else if (key === 'mailtoCreator') el.href = 'mailto:' + b.emailCreator;
    else if (b.social[key]) el.href = b.social[key];
  });
  $('#heroTitolo').innerHTML = `${esc(b.hero.testo)}<br><span>${esc(b.hero.evidenza)}</span>`;
  document.title = `${b.nome} · Agenzia creator live TikTok e Twitch`;
  $('#yy').textContent = new Date().getFullYear();
}

/* ---------- numeri aggregati ---------- */
function renderStats(cs) {
  const sum = f => cs.reduce((a, c) => a + f(c), 0);
  const reach = sum(c => Object.values(c.piattaforme).reduce((a, p) => a + (p.follower || 0), 0));
  const live = sum(c => (c.piattaforme.tiktok?.viewMedieLive || 0) + (c.piattaforme.twitch?.ccvMedio || 0));
  const stats = [
    [k(reach), 'Follower aggregati'],
    [k(live), 'Spettatori medi in live'],
    [cs.length, 'Creator in roster'],
    [nf.format(sum(c => c.oreLiveSettimana)), 'Ore live a settimana'],
    ['48h', 'Risposta al brief']
  ];
  $('#stats').innerHTML = stats.map(([n, l]) => `<div class="stat"><div class="stat-n">${esc(n)}</div><div class="stat-l">${esc(l)}</div></div>`).join('');
}

/* ---------- roster ---------- */
function renderFilters(cs) {
  const cats = ['Tutti', ...new Set(cs.map(c => c.categoria))];
  $('#filters').innerHTML = cats.map((c, i) => `<button class="chip${i ? '' : ' on'}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip').forEach(x => x.classList.toggle('on', x === b));
    const cat = b.dataset.cat;
    renderRoster(cat === 'Tutti' ? CREATORS : CREATORS.filter(c => c.categoria === cat));
  });
}

function renderRoster(cs) {
  $('#rosterGrid').innerHTML = cs.map(c => {
    const tt = c.piattaforme.tiktok, tw = c.piattaforme.twitch;
    const iniz = c.nome.split(' ').map(w => w[0]).join('').slice(0, 2);
    return `<article class="creator reveal" style="--cc:${esc(c.colore)}" data-slug="${esc(c.slug)}" tabindex="0">
      <div class="creator-top"><div class="creator-av">${esc(iniz)}</div><span class="tier">TIER ${esc(c.tier)}</span></div>
      <div class="creator-body">
        <h3>${esc(c.nome)}</h3>
        <div class="creator-handle">${esc(c.handle)}</div>
        <div class="creator-cat">${esc(c.categoria)}</div>
        <p class="creator-bio">${esc(c.bio)}</p>
        <div class="plats">
          ${tt ? `<span class="plat">TikTok <b>${k(tt.follower)}</b></span>` : ''}
          ${tw ? `<span class="plat">Twitch <b>${k(tw.follower)}</b></span>` : ''}
          ${tw ? `<span class="plat">CCV <b>${nf.format(tw.ccvMedio)}</b></span>` : ''}
        </div>
      </div></article>`;
  }).join('');
  initReveal();
}

$('#rosterGrid').addEventListener('click', e => {
  const el = e.target.closest('.creator'); if (el) openCreator(el.dataset.slug);
});
$('#rosterGrid').addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.closest('.creator')) openCreator(e.target.closest('.creator').dataset.slug);
});

/* ---------- modale creator ---------- */
function openCreator(slug) {
  const c = CREATORS.find(x => x.slug === slug); if (!c) return;
  const p = c.piattaforme, a = c.audience;
  const riga = (label, val, pct) => `<div style="margin-bottom:.2rem"><div style="display:flex;justify-content:space-between;font-size:.85rem"><span>${esc(label)}</span><b>${esc(val)}</b></div><div class="bar"><i style="width:${pct}%"></i></div></div>`;

  $('#modalBox').innerHTML = `
    <button class="modal-close" id="mClose" aria-label="Chiudi">✕</button>
    <div class="modal-hero" style="--cc:${esc(c.colore)}">
      <h2 style="margin-bottom:.2rem">${esc(c.nome)}</h2>
      <div style="color:${esc(c.colore)};font-weight:600;margin-bottom:.6rem">${esc(c.handle)} · ${esc(c.categoria)} · Tier ${esc(c.tier)}</div>
      <p style="margin:0;max-width:56ch">${esc(c.bio)}</p>
    </div>
    <div class="modal-body" style="--cc:${esc(c.colore)}">
      <div class="kv">
        ${p.tiktok ? `<div><b>${k(p.tiktok.follower)}</b><span>TikTok</span></div><div><b>${nf.format(p.tiktok.viewMedieLive)}</b><span>View medie live</span></div>` : ''}
        ${p.twitch ? `<div><b>${k(p.twitch.follower)}</b><span>Twitch</span></div><div><b>${nf.format(p.twitch.ccvMedio)}</b><span>CCV medio</span></div>` : ''}
        <div><b>${c.oreLiveSettimana}h</b><span>Live / sett.</span></div>
      </div>

      <div class="mh">Audience</div>
      ${riga('Donne', a.f + '%', a.f)}${riga('Uomini', a.m + '%', a.m)}
      <div style="margin-top:1rem">${Object.entries(a.eta).map(([r, v]) => riga(r + ' anni', v + '%', v)).join('')}</div>
      <div class="tags" style="margin-top:.6rem">${a.topPaesi.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>

      <div class="mh">Formati disponibili</div>
      <div class="tags">${c.formati.map(f => `<span class="tag">${esc(f)}</span>`).join('')}</div>

      <div class="mh">Tariffe indicative</div>
      <div class="kv">
        <div><b>${eur(c.tariffe.liveIntegration)}</b><span>Live integration</span></div>
        <div><b>${eur(c.tariffe.segment15)}</b><span>Segment 15 min</span></div>
        <div><b>${eur(c.tariffe.tiktokPost)}</b><span>TikTok post</span></div>
        <div><b>${eur(c.tariffe.bundleMensile)}</b><span>Bundle mensile</span></div>
      </div>

      ${c.esclusivita.length ? `<div class="mh">Vincoli</div><div class="tags">${c.esclusivita.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>` : ''}

      <div style="display:flex;gap:.7rem;flex-wrap:wrap;margin-top:2rem">
        <a href="#contatti" class="btn btn-primary" id="mCta">Richiedi ${esc(c.nome)}</a>
        <a href="../mediakit/out/${esc(c.slug)}.html" class="btn btn-ghost" target="_blank" rel="noopener">Media kit</a>
      </div>
    </div>`;
  $('#modal').classList.add('on');
  document.body.style.overflow = 'hidden';
  $('#mClose').onclick = closeModal;
  $('#mCta').onclick = closeModal;
}
function closeModal() { $('#modal').classList.remove('on'); document.body.style.overflow = ''; }
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- sezioni statiche ---------- */
function renderServizi(list) {
  $('#serviziGrid').innerHTML = list.map(s => `<div class="card reveal">
    <span class="card-icon">${esc(s.icona)}</span><h3>${esc(s.titolo)}</h3><p>${esc(s.desc)}</p>
    <ul>${s.deliverable.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>`).join('');
}
function renderCases(list) {
  $('#cases').innerHTML = list.map(c => `<div class="case reveal">
    <div class="case-brand">${esc(c.brand)}</div><div class="case-sett">${esc(c.settore)}</div>
    <p style="font-size:.9rem"><b style="color:var(--c-text)">Obiettivo:</b> ${esc(c.obiettivo)}<br><b style="color:var(--c-text)">Formato:</b> ${esc(c.formato)}</p>
    <div class="case-res">${c.risultati.map(r => `<div><b>${esc(r.v)}</b><span>${esc(r.k)}</span></div>`).join('')}</div>
    <blockquote>"${esc(c.quote)}"</blockquote>
    <div class="tags" style="margin-top:1.1rem">${c.creator.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div></div>`).join('');
}
function renderSteps(list) {
  $('#steps').innerHTML = list.map(s => `<div class="step reveal"><div class="step-n">${esc(s.step)}</div><h3>${esc(s.titolo)}</h3><p>${esc(s.desc)}</p></div>`).join('');
}
function renderFaq(list) {
  $('#faqList').innerHTML = list.map(f => `<div class="faq-item reveal"><button class="faq-q">${esc(f.q)}</button><div class="faq-a"><p>${esc(f.a)}</p></div></div>`).join('');
  $('#faqList').addEventListener('click', e => {
    const b = e.target.closest('.faq-q'); if (!b) return;
    b.parentElement.classList.toggle('on');
  });
}

/* ---------- UI ---------- */
$('#navToggle').onclick = () => $('#navLinks').classList.toggle('open');
$$('#navLinks a').forEach(a => a.addEventListener('click', () => $('#navLinks').classList.remove('open')));
addEventListener('scroll', () => $('#nav').classList.toggle('scrolled', scrollY > 20));

function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal:not(.in)').forEach(el => io.observe(el));
}

/* ---------- form ---------- */
$('#leadForm').addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const corpo = `Nome: ${d.nome}\nAzienda: ${d.azienda}\nEmail: ${d.email}\nBudget: ${d.budget}\nTipo: ${d.tipo}\n\nBrief:\n${d.messaggio}`;
  const dest = d.tipo.startsWith('Un creator') ? BRAND.emailCreator : BRAND.email;
  location.href = `mailto:${dest}?subject=${encodeURIComponent('Nuovo brief — ' + d.azienda)}&body=${encodeURIComponent(corpo)}`;
  $('#formNote').textContent = 'Aperto il client di posta. Se non si apre, scrivici a ' + dest;
});
