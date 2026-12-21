'use strict';
// Out-of-source predictions for every real question: the model is trained on synthetic data plus every
// OTHER real suite (leave-one-source-out), then scores the held-out suite. Dumps BM25 + model top-30
// lists so fusion variants can be compared without retraining.
// Prints top-1 per suite for BM25, the model alone, and the fusion score + a·ln p over a grid of a.
// usage: node tests/router/ml/oof.js [--cards cards.json] [--out oof.json] [--syn dir,dir] [--extra suites.json]
//        [--labels relabel.json] [--l2 1e-4] [--realw 3] [--prune 0.05] [--topk 8] [--mindf 4]
// Defaults are the shipped settings and the data in tests/router/ml/data + tests/router/data/worksheets.json.
const fs = require('node:fs');
const path = require('node:path');
const lib = require('../lib');
const M = require('./model');

const args = process.argv.slice(2);
const arg = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const QR = lib.loadRouter();
const docs = lib.makeDocs(lib.loadCards(arg('--cards', null)), QR.PROFILES);
const classes = docs.map(d => d.key);
const rank = QR.makeFieldRouter(docs, { model: null });
const featurize = text => M.featurize(QR, text);

const DATA = path.join(__dirname, 'data');
const WORKSHEETS = path.join(lib.ROOT, 'tests', 'router', 'data', 'worksheets.json');
const labelsFile = arg('--labels', path.join(DATA, 'relabel.json'));
const relabel = fs.existsSync(labelsFile) ? JSON.parse(fs.readFileSync(labelsFile, 'utf8')) : null;
const dev = lib.loadSuites(lib.DEV_JSON);
const extra = arg('--extra', WORKSHEETS);
if (fs.existsSync(extra)) Object.assign(dev, lib.loadSuites(extra));
const real = [];
for (const [suite, items] of Object.entries(dev)) for (const it of items) {
  const lk = (suite === 'stem_only' ? 'exams' : suite) + '|' + it.id;
  const targets = ((relabel && relabel[lk]) || it.targets).filter(t => classes.includes(t));
  if (targets.length) real.push({ suite, id: it.id, text: it.text, targets, old: it.targets });
}
const syn = [];
for (const dir of arg('--syn', DATA).split(','))
  for (const f of fs.readdirSync(dir).filter(f => /^(syn|batch).*\.json$/.test(f)).sort())
    for (const q of JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')))
      if (q && q.text && classes.includes(q.key)) syn.push({ text: q.text, targets: [q.key] });
for (const d of docs) syn.push({ text: [d.title, d.title, d.meta, d.profile].join('. '), targets: [d.key] });
for (const e of [...real, ...syn]) e.x = featurize(e.text);

const cfg = { l2: +arg('--l2', 1e-4), epochs: +arg('--epochs', 40), lr: +arg('--lr', 0.4), minDf: +arg('--mindf', 4) };
const realW = +arg('--realw', 3);
const top = (m, n) => [...m].sort((a, b) => b[1] - a[1]).slice(0, n);
const out = [];
const twin = (a, b) => a === b || (a === 'exams' && b === 'stem_only') || (a === 'stem_only' && b === 'exams');
for (const S of [...new Set(real.map(e => e.suite))]) {
  if (S === 'stem_only') continue; // trained/scored together with exams
  const tr = syn.map(e => ({ ...e, weight: 1 })).concat(real.filter(e => !twin(e.suite, S)).map(e => ({ ...e, weight: realW })));
  const model = M.exportModel(M.train(tr, classes, cfg), +arg('--prune', 0.05), +arg('--digits', 2), +arg('--topk', 8));
  for (const e of real.filter(e => twin(e.suite, S))) {
    const p = M.predictCompact(model, e.x);
    out.push({ suite: e.suite, id: e.id, targets: e.targets, old: e.old,
      bm: rank(e.text).slice(0, 30).map(r => [r.key, +r.score.toFixed(4)]),
      p: top(p, 30).map(([k, v]) => [k, +v.toFixed(5)]) });
  }
  console.error('done', S);
}
if (arg('--out', null)) fs.writeFileSync(arg('--out'), JSON.stringify(out));

// Top-1 per suite: BM25 alone, model alone, and score + a·ln(p + 1e-5) over the BM25 candidates.
const top1 = order => {
  const S = {};
  for (const e of out) {
    const k = order(e), hit = k !== undefined && e.targets.includes(k) ? 1 : 0;
    for (const s of [e.suite, 'ALL']) { S[s] = S[s] || [0, 0]; S[s][0]++; S[s][1] += hit; }
  }
  return Object.entries(S).map(([s, [n, h]]) => `${s} ${(100 * h / n).toFixed(1)}`).join('  ');
};
const fused = a => e => {
  const p = new Map(e.p);
  let best, bs = -Infinity;
  for (const [k, v] of e.bm) if (v > 0) { const s = v + a * Math.log((p.get(k) ?? 1e-5) + 1e-5); if (s > bs) { bs = s; best = k; } }
  return best;
};
console.log('bm25      ', top1(e => (e.bm.find(([, v]) => v > 0) || [])[0]));
console.log('model     ', top1(e => e.p[0][0]));
for (const a of [0.1, 0.15, 0.2, 0.25, 0.3]) console.log(`fuse a=${a}`.padEnd(10), top1(fused(a)));
