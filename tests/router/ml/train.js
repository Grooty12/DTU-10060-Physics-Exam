'use strict';
// Fits the question-router re-ranking model and writes src/js/app/03-question-router-model.js.
// Training data: synthetic questions (tests/router/ml/data/syn*.json), every card's own text, and the
// labelled real questions in tests/router/data/dev.json (+ worksheets.json), using the consensus labels
// in tests/router/ml/data/relabel.json where present. tests/router/data/test.json is NEVER used.
// usage: node tests/router/ml/train.js [--cards cards.json] [--out path] [--fuse 0.2] [--l2 1e-4] [--realw 3]
//        [--prune 0.05] [--topk 8] [--mindf 4] [--digits 2]   (defaults = the shipped model)
const fs = require('node:fs');
const path = require('node:path');
const lib = require('../lib');
const M = require('./model');

const args = process.argv.slice(2);
const arg = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const DATA = path.join(__dirname, 'data');
const OUT = arg('--out', path.join(lib.ROOT, 'src', 'js', 'app', '03-question-router-model.js'));
const FUSE_A = +arg('--fuse', 0.2);

const QR = lib.loadRouter();
const docs = lib.makeDocs(lib.loadCards(arg('--cards', null)), QR.PROFILES);
const classes = docs.map(d => d.key);

const ex = [];
for (const f of fs.readdirSync(DATA).filter(f => /^syn.*\.json$/.test(f)).sort())
  for (const q of JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8')))
    if (q && q.text && classes.includes(q.key)) ex.push({ text: q.text, targets: [q.key], weight: 1 });
const nSyn = ex.length;
for (const d of docs) ex.push({ text: [d.title, d.title, d.meta, d.profile].join('. '), targets: [d.key], weight: 1 });

const relabel = fs.existsSync(path.join(DATA, 'relabel.json')) ? JSON.parse(fs.readFileSync(path.join(DATA, 'relabel.json'), 'utf8')) : {};
const realFiles = [lib.DEV_JSON, path.join(lib.ROOT, 'tests', 'router', 'data', 'worksheets.json')].filter(f => fs.existsSync(f));
let nReal = 0;
for (const file of realFiles) for (const [suite, items] of Object.entries(lib.loadSuites(file))) for (const it of items) {
  const lk = (suite === 'stem_only' ? 'exams' : suite) + '|' + it.id;
  const targets = (relabel[lk] || it.targets).filter(t => classes.includes(t));
  if (targets.length) { ex.push({ text: it.text, targets, weight: +arg('--realw', 3) }); nReal++; }
}
for (const e of ex) e.x = M.featurize(QR, e.text);
console.error(`training on ${nSyn} synthetic + ${docs.length} card docs + ${nReal} real questions, ${classes.length} classes`);

const model = M.exportModel(M.train(ex, classes, { l2: +arg('--l2', 1e-4), epochs: +arg('--epochs', 40), lr: +arg('--lr', 0.4), minDf: +arg('--mindf', 4) }), +arg('--prune', 0.05), +arg('--digits', 2), +arg('--topk', 8));
model.fuse = FUSE_A;
const json = JSON.stringify(model);
const src = `// ---------- QR_MODEL: learned re-ranker for the question router (generated — do not edit) ----------
// Sparse multinomial logistic regression over QR.mlFeatures(); fused with BM25F as score + fuse·ln p.
// Regenerate with: node tests/router/ml/train.js   (see tests/router/ml/README.md)
const QR_MODEL = ${json};
if (typeof module !== 'undefined' && module.exports) module.exports = QR_MODEL;
`;
fs.writeFileSync(OUT, src);
const nW = Object.values(model.weights).reduce((a, r) => a + r.length / 2, 0);
console.error(`wrote ${path.relative(lib.ROOT, OUT)}: ${(src.length / 1024).toFixed(0)} KiB, ${Object.keys(model.weights).length} features, ${nW} weights`);
