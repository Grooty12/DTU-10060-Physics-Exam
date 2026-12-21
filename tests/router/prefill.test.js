'use strict';
// Question-router prefill smoke tests & past-exam verification: node --test tests/router/prefill.test.js
// Runs automatically as part of `python3 build.py --test`.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const L = require('./lib.js');

const QR = L.loadRouter();
const QRP = L.loadPrefill();
const CARDS = L.loadCards(process.env.ROUTER_CARDS || null);
const BY_KEY = new Map(CARDS.map(c => [c.key, c]));
const DEV = JSON.parse(fs.readFileSync(L.DEV_JSON, 'utf8'));

function fillMap(plan) {
  return new Map(plan.fills.map(f => [f.id, f]));
}
function selMap(plan) {
  return new Map(plan.selects.map(s => [s.id, s.value]));
}

// ------------------------------------------------------------------------------------------------
// 1. Unit & Smoke Tests: Quantity extraction, conversions, option isolation, invariants, speed
// ------------------------------------------------------------------------------------------------
test.describe('prefill smoke: quantity extraction & unit conversion', () => {
  test('extracts SI prefixes, compound units, scientific notation & Danish commas', () => {
    const qs = QRP.extractQuantities(
      'A particle of mass 1,5 kg and charge -5 μC moves at 72 km/h in a 20 mT magnetic field and 1.6 × 10^-19 J energy at -20 °C.'
    );
    const byDim = new Map(qs.map(q => [q.dim, q]));
    assert.equal(byDim.get('mass').siVal, 1.5);
    assert.ok(Math.abs(byDim.get('charge').siVal - (-5e-6)) < 1e-12);
    assert.ok(Math.abs(byDim.get('vel').siVal - 20) < 1e-9);
    assert.ok(Math.abs(byDim.get('bfield').siVal - 0.02) < 1e-9);
    assert.ok(Math.abs(byDim.get('energy').siVal - 1.6e-19) < 1e-25);
    assert.ok(Math.abs(byDim.get('temp').siVal - 253.15) < 1e-9);
  });

  test('preserves SI unit case so lowercase algebraic symbols do not false-match', () => {
    const qs = QRP.extractQuantities('The speed at B is 2 v and the time is 3 t with mass 4 M.');
    assert.equal(qs.filter(q => q.dim === 'voltage').length, 0);
    assert.equal(qs.filter(q => q.dim === 'bfield').length, 0);
  });

  test('extracts implicit physics zeros (from rest, stops, frictionless, constant velocity)', () => {
    const qs = QRP.extractQuantities('A block starts from rest on a frictionless ramp and later comes to a stop.');
    assert.ok(qs.some(q => q.dim === 'vel' && q.siVal === 0 && q.roles.has('initial') && q.implicit));
    assert.ok(qs.some(q => q.dim === 'vel' && q.siVal === 0 && q.roles.has('final') && q.implicit));
    assert.ok(qs.some(q => q.dim === 'mu' && q.siVal === 0 && q.roles.has('kinetic') && q.implicit));
  });

  test('never leaks MCQ answer options into extracted quantities or prefill plans', () => {
    const q = 'A 2.0 kg block slides down a 30° frictionless incline. What is its acceleration?\n' +
      'A) 1.5 m/s^2\nB) 4.91 m/s^2\nC) 8.5 m/s^2\nD) 9.82 m/s^2';
    const qs = QRP.extractQuantities(q);
    assert.equal(qs.filter(x => x.dim === 'accel').length, 0);
    const plan = QRP.planPrefill(q, BY_KEY.get('incOut'));
    const fm = fillMap(plan);
    assert.equal(fm.get('incM').numValue, 2);
    assert.equal(fm.get('incAng').numValue, 30);
    assert.equal(fm.get('incMus').numValue, 0);
    assert.equal(fm.get('incMuk').numValue, 0);
    assert.equal(fm.has('incTargetA'), false);
  });

  test('preserves microscopic physics values (1.6e-19 C, 6.64e-27 kg) without zeroing', () => {
    const q = 'An ion of mass 6.64e-27 kg and charge 3.20e-19 C is accelerated through 500 V into a 450 mT magnetic field with E = 12 kV/m.';
    const plan = QRP.planPrefill(q, BY_KEY.get('vsOut'));
    const fm = fillMap(plan);
    assert.ok(Math.abs(fm.get('vsM').numValue - 6.64e-27) < 1e-30);
    assert.ok(Math.abs(fm.get('vsQ').numValue - 3.20e-19) < 1e-22);
    assert.equal(fm.get('vsDV').numValue, 500);
    assert.equal(fm.get('vsE').numValue, 12000);
    assert.equal(fm.get('vsB').numValue, 0.45);
  });

  test('converts diameter to radius (d/2) when a solver asks for radius', () => {
    const q = 'A circular loop of diameter 20 cm carries a current of 5 A.';
    const plan = QRP.planPrefill(q, BY_KEY.get('bfOut'));
    const fm = fillMap(plan);
    const radFill = [...fm.values()].find(f => f.dim === 'pos');
    assert.ok(radFill, 'expected a radius/length field to be filled');
    assert.ok(Math.abs(radFill.numValue - 0.1) < 1e-6, `expected 0.1 m (d/2), got ${radFill.numValue}`);
  });

  test('never leaks g = 9.82 m/s² into acceleration fields & parses 5 g accel as g-force', () => {
    const q1 = 'A 5 kg block slides down a 30° incline with mu_k = 0.2. Use g = 9.82 m/s^2. Find its acceleration.';
    const p1 = QRP.planPrefill(q1, BY_KEY.get('incOut'));
    assert.equal(fillMap(p1).has('incTargetA'), false);

    const q2 = 'A rocket accelerates at 5 g for 10 s.';
    const p2 = QRP.planPrefill(q2, BY_KEY.get('suvOut'));
    const fm2 = fillMap(p2);
    assert.equal(fm2.get('suvA').numValue, 5);
    assert.equal(fm2.get('suvA').unitSelectId, 'suvAu');
    assert.equal(fm2.has('suvM'), false);
  });

  test('parses Ω/mΩ/kΩ, parenthesized units, trailing dots, rad/s², and Danish sekunder', () => {
    const pOhm = QRP.planPrefill('A 40 mΩ resistor carries (10 A) with R = 20. Ω? No, 40 mΩ and (10 A).', BY_KEY.get('ohmOut'));
    const fmOhm = fillMap(pOhm);
    assert.ok(Math.abs(fmOhm.get('ohmR').numValue - 0.04) < 1e-9);
    assert.equal(fmOhm.get('ohmI').numValue, 10);

    const pRs = QRP.planPrefill('A wheel starts from rest with angular acceleration 4 rad/s^2 for 5.0 sekunder.', BY_KEY.get('rsOut'));
    const fmRs = fillMap(pRs);
    assert.equal(fmRs.get('rsW0').numValue, 0);
    assert.equal(fmRs.get('rsA').numValue, 4);
    assert.equal(fmRs.get('rsT').numValue, 5);
  });

  test('handles ΔT in °C without +273.15, K⁻¹ expansion coeff, and cgOut shared °C unit', () => {
    const pExp = QRP.planPrefill('A 10 m steel rod with α = 1.2e-5 K^-1 is heated by ΔT = 25 °C.', BY_KEY.get('expOut'));
    const fmExp = fillMap(pExp);
    assert.equal(fmExp.get('expL0').numValue, 10);
    assert.ok(Math.abs(fmExp.get('expA').numValue - 1.2e-5) < 1e-10);
    assert.equal(fmExp.get('expDT').numValue, 25);

    const pCg = QRP.planPrefill('A sealed bag at 10 °C and 100 kPa is warmed to 22 °C.', BY_KEY.get('cgOut'));
    const fmCg = fillMap(pCg);
    assert.equal(fmCg.get('cgT1').numValue, 10);
    assert.equal(fmCg.get('cgT2').numValue, 22);
  });

  test('distinguishes M vs m, I vs i, unsigned |q|, deceleration, below horizontal, colOut & pulOut', () => {
    const pGr = QRP.planPrefill('A 500 kg satellite orbits Earth (M = 5.97e24 kg, R = 6371 km) at altitude h = 400 km.', BY_KEY.get('grOut'));
    const fmGr = fillMap(pGr);
    assert.ok(Math.abs(fmGr.get('grM').numValue - 5.97e24) < 1e22);
    assert.equal(fmGr.get('grSatM').numValue, 500);

    const pLw = QRP.planPrefill('A square loop carrying i = 2.0 A sits near a long wire carrying I = 10.0 A.', BY_KEY.get('lwOut'));
    const fmLw = fillMap(pLw);
    assert.equal(fmLw.get('lwI').numValue, 10);
    assert.equal(fmLw.get('lwLoopI').numValue, 2);

    const pVs = QRP.planPrefill('An electron with q = -1.602e-19 C and m = 9.11e-31 kg enters B = 0.2 T.', BY_KEY.get('vsOut'));
    assert.ok(fillMap(pVs).get('vsQ').numValue > 0, '|q| field should receive positive magnitude');

    const pDec = QRP.planPrefill('A car moving at 25 m/s decelerates at 3 m/s^2 until it stops.', BY_KEY.get('suvOut'));
    assert.equal(fillMap(pDec).get('suvA').numValue, -3);

    const pProj = QRP.planPrefill('A stone is thrown from a 40 m cliff at 20 m/s at 30° below the horizontal.', BY_KEY.get('projOut'));
    assert.equal(fillMap(pProj).get('projAng').numValue, -30);

    const pCol = QRP.planPrefill('Two carts collide: m_1 = 2 kg, v_1 = 5 m/s, m_2 = 3 kg, v_2 = -2 m/s. Elastic collision.', BY_KEY.get('colOut'));
    const fmCol = fillMap(pCol);
    const smCol = selMap(pCol);
    assert.equal(fmCol.get('colM1').numValue, 2);
    assert.equal(fmCol.get('colV1').numValue, 5);
    assert.equal(smCol.get('colV1d'), '1');
    assert.equal(fmCol.get('colM2').numValue, 3);
    assert.equal(fmCol.get('colV2').numValue, 2);
    assert.equal(smCol.get('colV2d'), '-1');
    assert.equal(fmCol.get('colE').numValue, 1);

    const pPul = QRP.planPrefill('A 4 kg block on a horizontal table with kinetic friction mu_k = 0.25 is pulled by a 2 kg hanging mass.', BY_KEY.get('pulOut'));
    assert.equal(fillMap(pPul).get('pulMu').numValue, 0.25);

    const pEn = QRP.planPrefill('A 2 kg block starts at v_1 = 4 m/s and y_1 = 5 m with specific heat c = 4186 J/(kg·K).', BY_KEY.get('enOut'));
    const fmEn = fillMap(pEn);
    assert.equal(fmEn.get('enV1').numValue, 4);
    assert.equal(fmEn.get('enC').numValue, 4186);

    const pGe = QRP.planPrefill('A rocket is launched at 8.0 km/s from Earth (M = 5.97e24 kg).', BY_KEY.get('geOut'));
    const fmGe = fillMap(pGe);
    assert.equal(fmGe.get('geV1').numValue, 8);
    assert.equal(fmGe.get('geV1').unitSelectId, 'geV1u');

    const pCal = QRP.planPrefill('A freezer runs at P = 150 W with COP = 2.50. Freeze 2.50 L of water from 20.0 °C with c = 4.186 kJ/(kg·K).', BY_KEY.get('calOut'));
    const fmCal = fillMap(pCal);
    assert.equal(fmCal.get('calM').numValue, 2.5);
    assert.equal(fmCal.get('calP').numValue, 150);
    assert.equal(fmCal.get('calCop').numValue, 2.5);
    assert.equal(fmCal.get('calT1').numValue, 20);
    assert.equal(fmCal.get('calCw').numValue, 4186);
  });

  test('handles empty, malformed, and Object.prototype-key inputs without throwing', () => {
    const sampleCard = BY_KEY.get('incOut');
    for (const bad of ['', null, undefined, '__proto__ constructor toString 5 kg', 'NaN m/s ± ???']) {
      assert.doesNotThrow(() => QRP.planPrefill(bad, sampleCard));
    }
    assert.doesNotThrow(() => QRP.planPrefill('2 kg 30 deg', null));
  });

  test('completes in < 150 ms on 5,000-char repetitive input (no ReDoS)', () => {
    const big = 'A 2.5 kg block moves at 10 m/s over 50 cm in 0.4 s. '.repeat(100).slice(0, 5000);
    const card = BY_KEY.get('suvOut');
    const t0 = performance.now();
    QRP.planPrefill(big, card);
    const dt = performance.now() - t0;
    assert.ok(dt < 150, `planPrefill took ${dt.toFixed(1)} ms`);
  });
});

// ------------------------------------------------------------------------------------------------
// 2. Universal Card Invariants across all 127 dev.exams questions
// ------------------------------------------------------------------------------------------------
test.describe('prefill invariants across all cards & dev.exams', () => {
  test('0 <= filledCount <= totalVars and all filled IDs/values are valid on every exam question', () => {
    let filledAny = 0, filled2Plus = 0;
    for (const item of DEV.exams) {
      const card = BY_KEY.get(item.targets[0]);
      assert.ok(card, `missing card ${item.targets[0]}`);
      const fieldIds = new Set((card.fields || []).map(f => f.id).filter(Boolean));
      const plan = QRP.planPrefill(item.text, card);

      assert.ok(plan.filledCount >= 0, `${item.id}: negative filledCount`);
      assert.ok(plan.filledCount <= plan.totalVars, `${item.id} (${card.key}): filledCount ${plan.filledCount} > totalVars ${plan.totalVars}`);
      for (const fl of plan.fills) {
        assert.ok(fieldIds.has(fl.id), `${item.id}: filled unknown field ${fl.id} on ${card.key}`);
        assert.ok(Number.isFinite(fl.numValue), `${item.id}: non-finite value "${fl.value}" for ${fl.id}`);
      }
      if (plan.filledCount >= 1) filledAny++;
      if (plan.filledCount >= 2) filled2Plus++;
    }
    assert.ok(filledAny >= 60, `expected >= 60 exam Qs with >=1 prefilled var, got ${filledAny}`);
    assert.ok(filled2Plus >= 45, `expected >= 45 exam Qs with >=2 prefilled vars, got ${filled2Plus}`);
  });
});

// ------------------------------------------------------------------------------------------------
// 3. Past DTU Exam Verification (exact field IDs, converted values, unit/mode selects, X of Y)
// ------------------------------------------------------------------------------------------------
test.describe('past exam prefill verification (dev.json)', () => {
  const getExam = id => {
    const q = DEV.exams.find(x => x.id === id);
    assert.ok(q, `exam question ${id} not found in dev.json`);
    return q;
  };

  test('Dec 2024 Q12 (igOut — Ideal Gas Law: 1.35 atm, 3.2 L, 0.02 mol)', () => {
    const q = getExam('202412:Q12');
    const plan = QRP.planPrefill(q.text, BY_KEY.get('igOut'));
    assert.equal(plan.filledCount, 3);
    assert.equal(plan.totalVars, 4);
    const fm = fillMap(plan);
    assert.equal(fm.get('igP').numValue, 1.35);
    assert.equal(fm.get('igP').unitSelectId, 'igPu');
    assert.equal(fm.get('igV').numValue, 3.2);
    assert.equal(fm.get('igV').unitSelectId, 'igVu');
    assert.equal(fm.get('igN').numValue, 0.02);
  });

  test('Dec 2024 Q15 (tpOut — Isobaric Cooling: 0.78 mol, 1500 Pa, 74 °C, V2=0.85 m³)', () => {
    const q = getExam('202412:Q15');
    const plan = QRP.planPrefill(q.text, BY_KEY.get('tpOut'));
    assert.equal(plan.filledCount, 4);
    assert.equal(plan.totalVars, 4);
    const fm = fillMap(plan);
    const sm = selMap(plan);
    assert.equal(sm.get('tpType'), 'isobaric');
    assert.equal(sm.get('tpD'), '5');
    assert.equal(sm.get('tpTu'), 'C');
    assert.equal(fm.get('tpN').numValue, 0.78);
    assert.equal(fm.get('tpP1').numValue, 1500);
    assert.equal(fm.get('tpT1').numValue, 74);
    assert.equal(fm.get('tpV2').numValue, 0.85);
  });

  test('Dec 2024 Q16 (casOut — Cascaded Heat Engine: 1000 J, 500 J, 300 J)', () => {
    const q = getExam('202412:Q16');
    const plan = QRP.planPrefill(q.text, BY_KEY.get('casOut'));
    assert.equal(plan.filledCount, 3);
    assert.equal(plan.totalVars, 3);
    const fm = fillMap(plan);
    assert.equal(fm.get('casQh').numValue, 1000);
    assert.equal(fm.get('casQc').numValue, 500);
    assert.equal(fm.get('casQc2').numValue, 300);
  });

  test('June 2025 Q18 (tpOut — Adiabatic Ratio-Only: 20 °C, γ=1.4, -10% volume)', () => {
    const q = getExam('202506:Q18');
    const plan = QRP.planPrefill(q.text, BY_KEY.get('tpOut'));
    assert.equal(plan.filledCount, 3);
    assert.equal(plan.totalVars, 3);
    const fm = fillMap(plan);
    const sm = selMap(plan);
    assert.equal(sm.get('tpType'), 'adiab_ratio');
    assert.equal(sm.get('tpD'), '5');
    assert.equal(sm.get('tpTu'), 'C');
    assert.equal(fm.get('tpGamma').numValue, 1.4);
    assert.equal(fm.get('tpT1').numValue, 20);
    assert.equal(fm.get('tpVpct').numValue, -10);
  });

  test('June 2025 Q19 (engOut — Heat Engine: T_hot=500 K, T_cold=300 K, Q_H=100 kJ, W=20 kJ, no distractor leak)', () => {
    const q = getExam('202506:Q19');
    const plan = QRP.planPrefill(q.text, BY_KEY.get('engOut'));
    const fm = fillMap(plan);
    const sm = selMap(plan);
    assert.equal(sm.get('engUnit'), 'kJ');
    assert.equal(fm.get('engTh').numValue, 500);
    assert.equal(fm.get('engTc').numValue, 300);
    assert.equal(fm.get('engQh').numValue, 100);
    assert.equal(fm.get('engW').numValue, 20);
    assert.equal(fm.has('engQc'), false, 'must not leak Danish option G) |Q_c| = 20 kJ');
  });

  test('Dec 2025 Q7 (suvOut — Airbus A330: v0=0, v=280 km/h, m=242 t, F=200 kN)', () => {
    const q = getExam('202512:Q7');
    const plan = QRP.planPrefill(q.text, BY_KEY.get('suvOut'));
    assert.equal(plan.filledCount, 4);
    const fm = fillMap(plan);
    assert.equal(fm.get('suvV0').numValue, 0);
    assert.equal(fm.get('suvV').numValue, 280);
    assert.equal(fm.get('suvV').unitSelectId, 'suvVu');
    assert.equal(fm.get('suvM').numValue, 242);
    assert.equal(fm.get('suvF').numValue, 200);
  });

  test('Training 2025 Q2 (suvOut — Braking: v0=220 km/h, v=0, t=4.6 s)', () => {
    const q = getExam('2025_train_en:Q2');
    const plan = QRP.planPrefill(q.text, BY_KEY.get('suvOut'));
    assert.equal(plan.filledCount, 3);
    assert.equal(plan.totalVars, 6);
    const fm = fillMap(plan);
    assert.equal(fm.get('suvV0').numValue, 220);
    assert.equal(fm.get('suvV').numValue, 0);
    assert.equal(fm.get('suvT').numValue, 4.6);
  });

  test('Training 2025 Q9 (mpOut — Movable Pulley: M=10 kg, m=2 kg, μ_k=0, a=0)', () => {
    const q = getExam('2025_train_en:Q9');
    const plan = QRP.planPrefill(q.text, BY_KEY.get('mpOut'));
    assert.equal(plan.filledCount, 4);
    assert.equal(plan.totalVars, 4);
    const fm = fillMap(plan);
    assert.equal(fm.get('mpM').numValue, 10);
    assert.equal(fm.get('mpm').numValue, 2);
    assert.equal(fm.get('mpMu').numValue, 0);
    assert.equal(fm.get('mpA').numValue, 0);
  });

  test('Training 2025 Q10 (oiOut — Circular Orbit Inverter: star M=2.43e29 kg, T=1039 days)', () => {
    const q = getExam('2025_train_en:Q10');
    const plan = QRP.planPrefill(q.text, BY_KEY.get('oiOut'));
    assert.equal(plan.filledCount, 2);
    assert.equal(plan.totalVars, 5);
    const fm = fillMap(plan);
    assert.ok(Math.abs(fm.get('oiM').numValue - 2.43e29) < 1e27, `expected star mass 2.43e29, got ${fm.get('oiM').numValue}`);
    assert.equal(fm.get('oiT').numValue, 1039);
    assert.equal(fm.get('oiT').unitSelectId, 'oiTu');
  });

  test('Summer 2024 Q14 (wsOut — R=1.0 m not halved by nearby word "diameter")', () => {
    const q = getExam('202405:Q14');
    const plan = QRP.planPrefill(q.text, BY_KEY.get('wsOut'));
    const fm = fillMap(plan);
    assert.equal(fm.get('wsR').numValue, 1);
  });

  test('Training 2025 Q19 (lwOut — wire I=7 A vs loop i=3 A not swapped)', () => {
    const q = getExam('2025_train_en:Q19');
    const plan = QRP.planPrefill(q.text, BY_KEY.get('lwOut'));
    const fm = fillMap(plan);
    assert.equal(fm.get('lwI').numValue, 7);
    assert.equal(fm.get('lwLoopI').numValue, 3);
  });

  test('Training 2025 Q20 (vsOut — 35 AMU converts to 5.81e-26 kg, not 1 AMU)', () => {
    const q = getExam('2025_train_en:Q20');
    const plan = QRP.planPrefill(q.text, BY_KEY.get('vsOut'));
    const fm = fillMap(plan);
    assert.ok(Math.abs(fm.get('vsM').numValue - 35 * 1.6605390666e-27) < 1e-27, `got ${fm.get('vsM').numValue}`);
  });
});
