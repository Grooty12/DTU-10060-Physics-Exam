# Learned re-ranker for the question router

The router (`src/js/app/03-question-router.js`) ranks cards with BM25F. A small linear model trained
offline re-ranks those candidates. The model ships inside the page
(`src/js/app/03-question-router-model.js`, about 0.5 MB, generated). It needs no network and no
dependencies, and it adds only a few ms per query.

```
final score = BM25F score (normalised, top = 1) + fuse · ln(p_model(card) + 1e-5)    over cards with BM25F score > 0
```

- **Model:** multinomial logistic regression over `QR.mlFeatures(text)`. The features are the router's
  own analysed query terms (`analyzeQuery().qtf`, so units, phrases, Danish forms and ask/option
  features are included), log-damped and L2-normalised, plus a mode bucket and a count bucket for the
  numbers given. Training and the browser share the same feature function.
- **Export:** each feature's weight row is centred on its median. Softmax ignores a constant shift, so
  this is exact. Only the 8 largest weights with |w| ≥ 0.05 are kept, and they are stored as integers
  ×100. Features seen in fewer than 4 training texts are dropped.
- **Fallback:** without `QR_MODEL` (or with `makeFieldRouter(docs, { model: null })`) the router is
  pure BM25F, exactly as before.

## Data (`data/`)

| file | what |
|---|---|
| `syn1.json` | 18 questions per card (MCQ EN/DA, short, PDF-pasted, maths-heavy, conceptual), written by Haiku agents from card descriptions only |
| `syn2.json` | 12 per card in real exam/worksheet styles (symbolic, continuation, Danish, mangled PDF text) |
| `syn3.json` | 12 per card (statement lists, numeric options, multi-part problems, Danish, short queries) |
| `syn4.json` | contrastive: questions for card A worded like card B, for 48 confusable pairs |
| `relabel.json` | consensus labels for the real dev questions (`suite\|id` → acceptable cards): the original label plus two blind Haiku labellers, majority vote. `exams` labels also apply to `stem_only`. |

The real questions come from `tests/router/data/dev.json`, plus `tests/router/data/worksheets.json`
(114 worksheet questions). The synthetic generators never saw any real question text.
**`tests/router/data/test.json` is never used for training or tuning.**

## Commands

```sh
python3 build.py                       # dist/ is needed for the card docs
node tests/router/ml/train.js          # regenerates src/js/app/03-question-router-model.js (deterministic)
node tests/router/ml/oof.js            # honest estimate: leave-one-source-out top-1 for BM25 / model / fused
python3 build.py --test                # router tests include model/section consistency checks
```

Run `train.js` again whenever cards are added, removed or renamed. The test
`model classes are exactly the router sections` fails until you do. A new card with no synthetic
questions still works: it gets a uniform prior from the model, so it is neither boosted nor penalised.

## Results (top-1)

| | BM25F | fused |
|---|---|---|
| leave-one-source-out, all real suites (n=490, consensus labels) | 76.4 % | 80.3 % |
| frozen `test.json` (n=96, original labels, evaluated once) | 76.0 % | **90.6 %** |
| frozen `test.json`, with 9 items that resemble any training text (Jaccard > 0.6) removed (n=87) | 74.7 % | 89.7 % |

Top-3 on `test.json` rose from 91.7 % to 99.0 %. `baseline.dev.json` now reflects a model trained on
dev, so it is a regression guard and not an accuracy estimate.
