// ---------- MODULE 05: WORK, ENERGY, COLLISIONS & LENNARD-JONES ----------
function calcEnergy() {
  const m = num('enM'), k = num('enK') || 0, v1 = num('enV1') || 0, y1 = num('enY1') || 0, x1 = num('enX1') || 0;
  const y2 = num('enY2') || 0, x2 = num('enX2') || 0, W = num('enW') || 0, g = PHYS.g;
  const E1 = 0.5 * m * v1 * v1 + m * g * y1 + 0.5 * k * x1 * x1;
  const U2 = m * g * y2 + 0.5 * k * x2 * x2;
  const K2 = E1 + W - U2;
  if (K2 < 0) { setOut('enOut', `Impossible! Final K₂ = ${fmt(K2)} J < 0 (not enough energy to reach state 2).`, 'err'); return; }
  const v2 = Math.sqrt(2 * K2 / m);
  setOut('enOut', resGrid([
    ['Initial Mechanical E₁', `${fmt(E1)} J`],
    ['Final Potential U₂', `${fmt(U2)} J`],
    ['Final Kinetic K₂', `${fmt(K2)} J`],
    ['Final Speed v₂', `${fmt(v2)} m/s`, true]
  ]), 'ok');
}

function calcCollision() {
  const m1 = num('colM1'), v1 = num('colV1'), m2 = num('colM2'), v2 = num('colV2'), e = num('colE');
  if (![m1, v1, m2, v2, e].every(isNum) || (m1 + m2) <= 0) { setOut('colOut', 'Check inputs.', 'err'); return; }
  const pTot = m1 * v1 + m2 * v2;
  const v1f = (m1 * v1 + m2 * v2 + m2 * e * (v2 - v1)) / (m1 + m2);
  const v2f = (m1 * v1 + m2 * v2 + m1 * e * (v1 - v2)) / (m1 + m2);
  const Ki = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  const Kf = 0.5 * m1 * v1f * v1f + 0.5 * m2 * v2f * v2f;
  const dK = Kf - Ki;
  const pctLost = Ki > 0 ? (-dK / Ki) * 100 : 0;
  setOut('colOut', resGrid([
    ['Final v₁f', `${fmt(v1f, 5)}`, true],
    ['Final v₂f', `${fmt(v2f, 5)}`, true],
    ['Total Momentum p', `${fmt(pTot, 5)}`],
    ['ΔK = K_f − K_i', `${fmt(dK, 4)} (${fmt(pctLost, 3)}% lost)`]
  ]), 'ok');
}
function presetColQ8() {
  $('colM1').value = '7500'; $('colV1').value = '10';
  $('colM2').value = '30000'; $('colV2').value = '0'; $('colE').value = '0';
  calcCollision();
}

function calcDoubleBlock() {
  const m = num('blkM'), v = num('blkV'), M1 = num('blkM1'), M2 = num('blkM2');
  const v2 = (m / (M1 + M2 + m)) * v;
  const v1 = ((M2 + m) / (M1 + M2 + m)) * v;
  setOut('blkOut', resGrid([
    ['Bullet speed after M₁: v₁', `${fmt(v1)} m/s`, true],
    ['Common speed of M₁ & (M₂+m): v₂', `${fmt(v2)} m/s`, true]
  ]), 'ok');
}

function calcLJ() {
  const U0 = num('ljU0'), x0 = num('ljX0'), x = num('ljX');
  if (![U0, x0, x].every(isNum) || x <= 0 || x0 <= 0) { setOut('ljOut', 'Inputs must be positive.', 'err'); return; }
  const r = x0 / x;
  const U = 4 * U0 * (Math.pow(r, 12) - Math.pow(r, 6));
  // F = -dU/dx = 4U0 * [ 12*x0^12/x^13 - 6*x0^6/x^7 ]
  const F = 4 * U0 * (12 * Math.pow(r, 12) - 6 * Math.pow(r, 6)) / (x * 1e-9);
  const xEq = Math.pow(2, 1 / 6) * x0;
  const dir = F > 0 ? 'Repulsive (+x)' : F < 0 ? 'Attractive (−x)' : 'Equilibrium (F = 0)';
  setOut('ljOut', resGrid([
    ['Equilibrium x_eq = 2^(1/6)·x₀', `${fmt(xEq, 4)} nm (U_min = −U₀ = ${fmt(-U0, 3)} J)`, true],
    [`U(${x} nm)`, `${fmt(U, 4)} J`],
    [`Force F(${x} nm)`, `${fmt(F, 4)} N — ${dir}`, true]
  ]), 'ok');

  const pts = [];
  for (let i = 0; i <= 100; i++) {
    const xi = x0 * (0.94 + 1.56 * i / 100);
    const ri = x0 / xi;
    const ui = 4 * (Math.pow(ri, 12) - Math.pow(ri, 6));
    pts.push([xi, Math.min(ui, 3)]);
  }
  drawPlot('ljCanvas', [{ name: 'U(x) / U₀', pts }], { xlabel: 'Distance x (nm)', ylabel: 'U / U₀', ymin: -1.2, ymax: 3 });
}

