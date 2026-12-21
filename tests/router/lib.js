'use strict';
// Shared helpers for eval.js and router.test.js (node built-ins only).
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const ROUTER_JS = path.join(ROOT, 'src', 'js', 'app', '03-question-router.js');
const PREFILL_JS = path.join(ROOT, 'src', 'js', 'app', '04-router-prefill.js');
const EXTRACT_PY = path.join(__dirname, 'extract_cards.py');
const DEV_JSON = path.join(__dirname, 'data', 'dev.json');
const BASELINE_DEV = path.join(__dirname, 'baseline.dev.json');

// Pure core: QR plus QR.PROFILES / QR.META.
function loadRouter() {
  return require(ROUTER_JS);
}

// Pure prefill core: QRPrefill (loads QR into globalThis first so QR.splitZones is available).
function loadPrefill() {
  globalThis.QR = loadRouter();
  return require(PREFILL_JS);
}

// The DOM-glue module QRUI is not exported; evaluate the file in a sandbox to reach it.
// Only QRUI's DOM-free members (e.g. isQuestion) are usable here.
function loadQRUI() {
  const ctx = vm.createContext({});
  const src = fs.readFileSync(ROUTER_JS, 'utf8');
  vm.runInContext(src + '\n;globalThis.__QRUI = QRUI;', ctx, { filename: ROUTER_JS });
  return ctx.__QRUI;
}

// ROUTER_HTML overrides the page to read (build.py --test sets it to the page it just built).
function runExtractor(args = []) {
  const html = process.env.ROUTER_HTML ? ['--html', process.env.ROUTER_HTML] : [];
  const out = execFileSync('python3', [EXTRACT_PY, ...html, ...args], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 });
  return JSON.parse(out);
}

// Card sections, either from a JSON file (extract_cards.py output or a browser export) or freshly extracted.
function loadCards(cardsPath) {
  return cardsPath ? JSON.parse(fs.readFileSync(cardsPath, 'utf8')) : runExtractor();
}

// Mirror QRUI.build(): keep sections with a profile and attach it.
function makeDocs(cards, PROFILES) {
  return cards
    .filter(c => Object.prototype.hasOwnProperty.call(PROFILES, c.key))
    .map(c => ({
      key: c.key, title: c.title, profile: PROFILES[c.key], meta: c.meta, ui: c.ui,
      fields: c.fields || [], mod: c.mod, pane: c.pane,
    }));
}

// Accepts {suite: [...]}, {"items": [...]} or a bare array. Keys starting with "_" are notes.
function loadSuites(file) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (Array.isArray(data)) return { [path.basename(file, '.json')]: data };
  const suites = {};
  for (const [k, v] of Object.entries(data)) if (!k.startsWith('_') && Array.isArray(v)) suites[k] = v;
  if (!Object.keys(suites).length) throw new Error(`${file}: no suites (expected {suite: [...]} or {"items": [...]})`);
  return suites;
}

// 95% Wilson score interval for k successes out of n.
function wilson(k, n, z = 1.96) {
  if (!n) return [0, 0];
  const p = k / n, z2 = z * z;
  const centre = (p + z2 / (2 * n)) / (1 + z2 / n);
  const half = (z * Math.sqrt(p * (1 - p) / n + z2 / (4 * n * n))) / (1 + z2 / n);
  return [Math.max(0, centre - half), Math.min(1, centre + half)];
}

// Rank of the best-placed target among results with score > 0 (what the UI shows), or Infinity.
function bestRank(results, targets) {
  let best = Infinity;
  results.forEach((r, i) => { if (r.score > 0 && targets.includes(r.key) && i + 1 < best) best = i + 1; });
  return best;
}

function evaluate(rank, items) {
  let t1 = 0, t3 = 0, t5 = 0, rr = 0;
  const misses = [];
  for (const it of items) {
    const res = rank(it.text);
    const r = bestRank(res, it.targets);
    if (r <= 1) t1++;
    if (r <= 3) t3++;
    if (r <= 5) t5++;
    if (Number.isFinite(r)) rr += 1 / r;
    if (r > 1) misses.push({ id: it.id, rank: r, want: it.targets, got: res.filter(x => x.score > 0).slice(0, 5).map(x => x.key) });
  }
  const n = items.length || 1;
  return {
    metrics: {
      n: items.length, top1: t1 / n, top3: t3 / n, top5: t5 / n, mrr: rr / n,
      top1_ci95: wilson(t1, items.length), top3_ci95: wilson(t3, items.length),
    },
    misses,
  };
}

module.exports = {
  ROOT, ROUTER_JS, PREFILL_JS, EXTRACT_PY, DEV_JSON, BASELINE_DEV,
  loadRouter, loadPrefill, loadQRUI, runExtractor, loadCards, makeDocs, loadSuites, wilson, bestRank, evaluate,
};
