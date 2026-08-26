#!/usr/bin/env node
/* Calcolatore di margine per il dropshipping su eBay.
   Uso: node dropshipping/calcolatore.js [SKU]        — senza SKU calcola tutti i prodotti
        node dropshipping/calcolatore.js --prezzo 24.90 --costo 7.50 ...
        node dropshipping/calcolatore.js --help
   Le aliquote si leggono da dropshipping/data/fee.json: se non sono verificate, avvisa. */
const fs = require('fs');
const path = require('path');
const DIR = __dirname;

const fee = JSON.parse(fs.readFileSync(path.join(DIR, 'data/fee.json'), 'utf8'));
const eur = n => new Intl.NumberFormat('it-IT', { style: 'currency', currency: fee.valuta || 'EUR' }).format(n);
const pct = n => (n * 100).toFixed(1).replace('.', ',') + '%';
const num = v => (v === null || v === undefined || v === '' || isNaN(Number(v))) ? null : Number(v);

const HELP = `
Calcolatore di margine — dropshipping eBay

  node dropshipping/calcolatore.js               tutti i prodotti di data/prodotti.json
  node dropshipping/calcolatore.js DEMO-001      un prodotto per SKU
  node dropshipping/calcolatore.js --prezzo 24.90 --costo 7.50 --sped-fornitore 2.90

Parametri del calcolo singolo (in euro, salvo indicazione):
  --prezzo N            prezzo dell'articolo pagato dal cliente        (obbligatorio)
  --costo N             costo del prodotto dal fornitore              (obbligatorio)
  --sped-fornitore N    costo di spedizione addebitato dal fornitore  (default 0)
  --sped-addebitata N   spedizione addebitata al cliente              (default 0)
  --reso N              tasso di reso atteso, 0-1 (es. 0.05 = 5%)     (default 0)
  --costo-reso N        costo pieno di un reso                        (default: costo + sped. fornitore)
  --ad-rate N           quota pubblicitaria, 0-1 (es. 0.04 = 4%)      (default 0)
  --internazionale      applica la commissione per vendite estere

Le aliquote (commissione sul valore finale, quota fissa per ordine, ecc.)
si leggono da dropshipping/data/fee.json. Compilale con i valori ufficiali
della tua categoria prima di usare i risultati per decidere.
`;

/* ---------- il calcolo ---------- */
function calcola(p) {
  const prezzo = num(p.prezzoVendita) || 0;
  const spedCliente = num(p.spedizioneAddebitata) || 0;
  const ricavo = prezzo + spedCliente;

  const feePct = num(fee.commissioneValoreFinalePct) || 0;
  const baseFee = fee.commissioneValoreFinaleIncludeSpedizione === false ? prezzo : ricavo;
  const feeValore = baseFee * feePct;
  const feeFissa = num(fee.quotaFissaPerOrdine) || 0;
  const feeIntl = p.internazionale ? ricavo * (num(fee.commissioneInternazionalePct) || 0) : 0;
  const feeReg = ricavo * (num(fee.commissioneRegolamentarePct) || 0);
  const commissioni = feeValore + feeFissa + feeIntl + feeReg;

  const fornitura = (num(p.costoProdotto) || 0) + (num(p.costoSpedizioneFornitore) || 0);
  const tassoReso = num(p.tassoResoAtteso) || 0;
  const costoReso = num(p.costoResoUnitario);
  const resi = tassoReso * (costoReso === null ? fornitura : costoReso);
  const ads = ricavo * (num(p.adRate) || 0);

  const margine = ricavo - commissioni - fornitura - resi - ads;

  /* Prezzo di pareggio: il ricavo che azzera il margine, risolto per il ricavo
     (le voci percentuali dipendono dal ricavo stesso). */
  const quotaPct = feePct + (p.internazionale ? (num(fee.commissioneInternazionalePct) || 0) : 0)
    + (num(fee.commissioneRegolamentarePct) || 0) + (num(p.adRate) || 0);
  const ricavoPareggio = quotaPct < 1 ? (fornitura + resi + feeFissa) / (1 - quotaPct) : null;

  /* Ad rate che azzera il margine, a parita' di prezzo. */
  const adRateMax = ricavo > 0 ? (margine + ads) / ricavo : 0;

  return {
    ricavo, feeValore, feeFissa, feeIntl, feeReg, commissioni,
    fornitura, resi, ads, margine,
    marginePct: ricavo > 0 ? margine / ricavo : 0,
    incidenzaFissa: ricavo > 0 ? feeFissa / ricavo : 0,
    ricavoPareggio, adRateMax
  };
}

/* ---------- verdetto sulle soglie ---------- */
function verdetto(r) {
  const s = (fee.soglie || {});
  const minEuro = num(s.margineMinimoEuro), minPct = num(s.marginePctMinima);
  if (minEuro === null && minPct === null) return null;
  const problemi = [];
  if (minEuro !== null && r.margine < minEuro) problemi.push(`margine ${eur(r.margine)} sotto la soglia di ${eur(minEuro)}`);
  if (minPct !== null && r.marginePct < minPct) problemi.push(`margine ${pct(r.marginePct)} sotto la soglia del ${pct(minPct)}`);
  return problemi.length ? { ok: false, problemi } : { ok: true, problemi: [] };
}

/* ---------- stampa ---------- */
function riga(etichetta, valore, nota) {
  console.log('  ' + etichetta.padEnd(34) + String(valore).padStart(12) + (nota ? '   ' + nota : ''));
}

function stampa(p, r) {
  console.log(`\n── ${p.sku || 'calcolo singolo'}${p.nome ? ' · ' + p.nome : ''} ${'─'.repeat(Math.max(0, 46 - String(p.sku || '').length - String(p.nome || '').length))}`);
  riga('Ricavo dal cliente', eur(r.ricavo), `articolo ${eur(num(p.prezzoVendita) || 0)} + spedizione ${eur(num(p.spedizioneAddebitata) || 0)}`);
  riga('− Commissione valore finale', '-' + eur(r.feeValore), fee.commissioneValoreFinalePct === null ? '⚠ aliquota non compilata' : pct(fee.commissioneValoreFinalePct));
  riga('− Quota fissa per ordine', '-' + eur(r.feeFissa), fee.quotaFissaPerOrdine === null ? '⚠ non compilata' : `incide per ${pct(r.incidenzaFissa)}`);
  if (r.feeIntl) riga('− Commissione internazionale', '-' + eur(r.feeIntl));
  if (r.feeReg) riga('− Commissione regolamentare', '-' + eur(r.feeReg));
  riga('− Fornitura (prodotto + sped.)', '-' + eur(r.fornitura));
  riga('− Resi attesi', '-' + eur(r.resi), `${pct(num(p.tassoResoAtteso) || 0)} × costo reso`);
  riga('− Pubblicita', '-' + eur(r.ads), pct(num(p.adRate) || 0));
  riga('= MARGINE per ordine', eur(r.margine), pct(r.marginePct));
  if (r.ricavoPareggio !== null) riga('  Ricavo di pareggio', eur(r.ricavoPareggio), 'sotto questo prezzo si vende in perdita');
  riga('  Ad rate che azzera il margine', pct(Math.max(0, r.adRateMax)), 'tieniti ben sotto');

  const v = verdetto(r);
  if (v) console.log(v.ok ? '  ✓ Sopra le soglie fissate in fee.json' : '  ✗ ' + v.problemi.join(' · '));

  const d = p.domanda;
  if (d && (d.venduti30gg === null || d.venditori === null)) {
    console.log('  ⓘ Domanda non rilevata: il margine non dice se il prodotto vende. Vedi 04-ricerca-prodotto.md');
  }
}

function avvisi() {
  const mancanti = ['commissioneValoreFinalePct', 'quotaFissaPerOrdine'].filter(k => fee[k] === null);
  if (!fee.verificato || mancanti.length) {
    console.log('\n' + '!'.repeat(72));
    console.log('AVVISO — le commissioni in dropshipping/data/fee.json non sono verificate.');
    if (mancanti.length) console.log('Campi non compilati (trattati come zero): ' + mancanti.join(', '));
    console.log('I risultati sotto NON sono utilizzabili per decidere. Compila fee.json con le');
    console.log('tariffe ufficiali della tua categoria (' + (fee.fonte || 'pagina tariffe eBay') + '), poi metti "verificato": true.');
    console.log('!'.repeat(72));
  }
}

/* ---------- ingresso ---------- */
const argv = process.argv.slice(2);
if (argv.includes('--help') || argv.includes('-h')) { console.log(HELP); process.exit(0); }

const flag = name => {
  const i = argv.indexOf('--' + name);
  return i === -1 ? null : argv[i + 1];
};
const haFlag = argv.some(a => a.startsWith('--'));

avvisi();

if (haFlag) {
  const prezzo = num(flag('prezzo')), costo = num(flag('costo'));
  if (prezzo === null || costo === null) {
    console.error('\nServono almeno --prezzo e --costo. Vedi --help.');
    process.exit(1);
  }
  const p = {
    sku: 'calcolo singolo',
    prezzoVendita: prezzo,
    costoProdotto: costo,
    costoSpedizioneFornitore: num(flag('sped-fornitore')) || 0,
    spedizioneAddebitata: num(flag('sped-addebitata')) || 0,
    tassoResoAtteso: num(flag('reso')) || 0,
    costoResoUnitario: num(flag('costo-reso')),
    adRate: num(flag('ad-rate')) || 0,
    internazionale: argv.includes('--internazionale')
  };
  stampa(p, calcola(p));
  console.log('');
  process.exit(0);
}

const file = path.join(DIR, 'data/prodotti.json');
const dati = JSON.parse(fs.readFileSync(file, 'utf8'));
if (dati.demo) console.log('\nⓘ data/prodotti.json contiene dati dimostrativi ("demo": true). Sostituiscili con i tuoi.');

const sku = argv[0];
const lista = sku ? dati.prodotti.filter(p => p.sku === sku) : dati.prodotti;
if (!lista.length) {
  console.error(`\nNessun prodotto con SKU "${sku}". Disponibili: ${dati.prodotti.map(p => p.sku).join(', ')}`);
  process.exit(1);
}

let totale = 0;
lista.forEach(p => { const r = calcola(p); totale += r.margine; stampa(p, r); });

if (lista.length > 1) {
  console.log(`\n${lista.length} prodotti · margine medio per ordine ${eur(totale / lista.length)}`);
}
console.log('\nIl margine per ordine non e\' profitto: sottrai i costi fissi mensili. Vedi 05-pricing-margini.md §6.\n');
