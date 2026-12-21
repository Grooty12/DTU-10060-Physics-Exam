#!/usr/bin/env node
'use strict';
// Evaluate the question router on labelled questions (node built-ins only).
//
//   node tests/router/eval.js                          # dev.json, cards freshly extracted from dist/
//   node tests/router/eval.js --misses                 # also list every question whose target is not ranked 1st
//   node tests/router/eval.js --data other.json        # {suite: [...]} or {"items": [...]}
//   node tests/router/eval.js --cards cards.json       # card docs from a file instead of extract_cards.py
//   node tests/router/eval.js --json out.json          # write metrics
//   node tests/router/eval.js --compare tests/router/baseline.dev.json
//
// A question scores at the rank of its best-placed target among results with score > 0 (what the UI lists).
const fs = require('node:fs');
const path = require('node:path');
const L = require('./lib.js');

function parseArgs(argv) {
  const a = { data: L.DEV_JSON, cards: null, json: null, compare: null, misses: false };
  for (let i = 0; i < argv.length; i++) {
    const f = argv[i];
    const val = () => { if (i + 1 >= argv.length) throw new Error(`${f} needs a value`); return argv[++i]; };
    if (f === '--data') a.data = val();
    else if (f === '--cards') a.cards = val();
    else if (f === '--json') a.json = val();
    else if (f === '--compare') a.compare = val();
    else if (f === '--misses') a.misses = true;
    else if (f === '-h' || f === '--help') { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(2, 12).join('\n')); process.exit(0); }
    else throw new Error(`unknown argument: ${f}`);
  }
  return a;
}

const pct = x => (100 * x).toFixed(1).padStart(5);
const ci = ([lo, hi]) => `[${pct(lo)}, ${pct(hi)}]`;
const signed = (x, digits) => (x >= 0 ? '+' : '') + x.toFixed(digits);

function main() {
  const args = parseArgs(process.argv.slice(2));
  const QR = L.loadRouter();
  const cards = L.loadCards(args.cards);
  const docs = L.makeDocs(cards, QR.PROFILES);
  const rank = QR.makeFieldRouter(docs);
  const suites = L.loadSuites(args.data);

  const rel = p => { const r = path.relative(L.ROOT, path.resolve(p)); return r.startsWith('..') ? path.resolve(p) : r; };
  const result = {
    data: rel(args.data),
    cards: docs.length,
    suites: {},
  };
  console.log(`router: ${path.relative(L.ROOT, L.ROUTER_JS)} | cards: ${docs.length} | data: ${result.data}`);
  const w = Math.max(8, ...Object.keys(suites).map(s => s.length));
  for (const [name, items] of Object.entries(suites)) {
    const { metrics: m, misses } = L.evaluate(rank, items);
    result.suites[name] = m;
    console.log(`${name.padEnd(w)} n=${String(m.n).padStart(3)} | top-1 ${pct(m.top1)}% ${ci(m.top1_ci95)} | top-3 ${pct(m.top3)}% ${ci(m.top3_ci95)} | top-5 ${pct(m.top5)}% | MRR ${m.mrr.toFixed(3)}`);
    if (args.misses) {
      for (const x of misses) {
        console.log(`   miss ${String(x.id).padEnd(16)} rank=${Number.isFinite(x.rank) ? x.rank : '-'} want=[${x.want.join(',')}] got=[${x.got.join(',')}]`);
      }
    }
  }

  if (args.compare) {
    const base = JSON.parse(fs.readFileSync(args.compare, 'utf8'));
    console.log(`\nvs ${args.compare} (percentage points; MRR absolute)`);
    for (const [name, m] of Object.entries(result.suites)) {
      const b = base.suites && base.suites[name];
      if (!b) { console.log(`${name.padEnd(w)} (not in baseline)`); continue; }
      const d = k => signed(100 * (m[k] - b[k]), 1).padStart(6);
      console.log(`${name.padEnd(w)} top-1 ${d('top1')} | top-3 ${d('top3')} | top-5 ${d('top5')} | MRR ${signed(m.mrr - b.mrr, 3)}${m.n !== b.n ? ` | n ${b.n}→${m.n}` : ''}`);
    }
  }

  if (args.json) {
    fs.writeFileSync(args.json, JSON.stringify(result, null, 2) + '\n');
    console.log(`\nmetrics → ${args.json}`);
  }
}

try {
  main();
} catch (e) {
  console.error(`eval.js: ${e.message}`);
  process.exit(1);
}
