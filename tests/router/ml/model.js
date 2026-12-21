'use strict';
// Learned re-ranker for the question router: a sparse multinomial logistic-regression model over the
// router's own query features (QR.analyzeQuery), fused with the BM25F score.
// Node built-ins only. Shared by train.js (fitting) and the router (inference uses the same featurize()).

// ---- Features: the router's weighted query terms, log-damped and L2-normalised -----------------------
function featurize(QR, text) {
  // Single source of truth: the router's own feature function (identical in the browser).
  return QR.mlFeatures(text);
}

// ---- Training: AdaGrad on softmax cross-entropy with L2, dense weights over a pruned vocabulary --------
function train(examples, classes, opts = {}) {
  const epochs = opts.epochs ?? 40, lr = opts.lr ?? 0.4, l2 = opts.l2 ?? 1e-4, minDf = opts.minDf ?? 2;
  const cIdx = new Map(classes.map((c, i) => [c, i]));
  const dfc = new Map();
  for (const ex of examples) for (const k of ex.x.keys()) dfc.set(k, (dfc.get(k) || 0) + 1);
  const vocab = [...dfc].filter(([, n]) => n >= minDf).map(([k]) => k).sort();
  const fIdx = new Map(vocab.map((k, i) => [k, i]));
  const C = classes.length, F = vocab.length;
  const W = new Float64Array(C * F), G = new Float64Array(C * F).fill(1e-8);
  const b = new Float64Array(C), Gb = new Float64Array(C).fill(1e-8);
  const data = examples.map(ex => ({
    idx: [...ex.x].filter(([k]) => fIdx.has(k)).map(([k, v]) => [fIdx.get(k), v]),
    ys: ex.targets.map(t => cIdx.get(t)).filter(i => i !== undefined),
    w: ex.weight ?? 1,
  })).filter(d => d.ys.length);
  // deterministic shuffle (LCG) so results are reproducible
  let seed = opts.seed ?? 12345;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const z = new Float64Array(C);
  for (let ep = 0; ep < epochs; ep++) {
    for (let i = data.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [data[i], data[j]] = [data[j], data[i]]; }
    for (const d of data) {
      let mx = -Infinity;
      for (let c = 0; c < C; c++) {
        let s = b[c];
        const off = c * F;
        for (const [fi, v] of d.idx) s += W[off + fi] * v;
        z[c] = s; if (s > mx) mx = s;
      }
      let sum = 0;
      for (let c = 0; c < C; c++) { z[c] = Math.exp(z[c] - mx); sum += z[c]; }
      // multi-label target: probability mass spread evenly over acceptable cards
      const tgt = 1 / d.ys.length;
      for (let c = 0; c < C; c++) {
        let g = z[c] / sum - (d.ys.includes(c) ? tgt : 0);
        g *= d.w;
        if (Math.abs(g) < 1e-6) continue;
        const off = c * F;
        for (const [fi, v] of d.idx) {
          const k = off + fi;
          const gr = g * v + l2 * W[k];
          G[k] += gr * gr;
          W[k] -= lr * gr / Math.sqrt(G[k]);
        }
        Gb[c] += g * g; b[c] -= lr * g / Math.sqrt(Gb[c]);
      }
    }
  }
  return { classes, vocab, W, b, F };
}

// Compact sparse export: per feature, flat [classIndex, round(w*scale), ...] for the topk largest |w| >= prune.
function exportModel(m, prune = 0.02, digits = 3, topk = Infinity) {
  const weights = {};
  const p = 10 ** digits;
  for (let fi = 0; fi < m.F; fi++) {
    // Softmax is invariant to adding one constant to every class's weight for a feature, so centre each
    // feature's row on its median first: most entries become ~0 and prune away without changing ranks.
    const col = [];
    for (let c = 0; c < m.classes.length; c++) col.push(m.W[c * m.F + fi]);
    const med = col.slice().sort((a, b) => a - b)[col.length >> 1];
    const row = [];
    for (let c = 0; c < m.classes.length; c++) {
      const w = col[c] - med;
      if (Math.abs(w) >= prune) row.push([c, Math.round(w * p)]);
    }
    row.sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
    row.length = Math.min(row.length, topk);
    row.sort((a, b) => a[0] - b[0]);
    const flat = row.flat();
    if (flat.length) weights[m.vocab[fi]] = flat;
  }
  return { classes: m.classes, bias: [...m.b].map(x => Math.round(x * 1000) / 1000), scale: p, weights };
}

// Inference on the compact model (same code path the browser uses).
function predictCompact(cm, x) {
  const C = cm.classes.length;
  const z = cm.bias.slice();
  for (const [k, v] of x) {
    const row = cm.weights[k];
    if (!row) continue;
    for (let i = 0; i < row.length; i += 2) z[row[i]] += row[i + 1] * v / (cm.scale || 1);
  }
  let mx = -Infinity;
  for (let c = 0; c < C; c++) if (z[c] > mx) mx = z[c];
  let sum = 0;
  for (let c = 0; c < C; c++) { z[c] = Math.exp(z[c] - mx); sum += z[c]; }
  const out = new Map();
  for (let c = 0; c < C; c++) out.set(cm.classes[c], z[c] / sum);
  return out;
}

// Late fusion of BM25F (scores normalised to max 1) and model probabilities.
function fuse(bm25, probs, lambda) {
  const res = bm25.map(r => ({ ...r, score: (r.score > 0 ? r.score : 0) + lambda * (probs.get(r.key) || 0) }));
  return res.sort((a, b) => b.score - a.score);
}

module.exports = { featurize, train, exportModel, predictCompact, fuse };
