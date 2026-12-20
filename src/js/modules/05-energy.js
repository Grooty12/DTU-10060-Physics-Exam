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


// ---------- Pendulum / vertical circle launched with speed v₀ at the bottom (June 2025 Q10) ----------
// θ measured from straight down: 90° = string horizontal, 180° = top.
// v² = v₀² − 2gR(1 − cosθ);  T = m v²/R + m g cosθ  (string must stay taut: T ≥ 0)
function calcPendLaunch() {
  const m = num('plM'), R = num('plR'), v0 = num('plV0'), th = num('plTh'), g = PHYS.g;
  if (![m, R, v0, th].every(isNum) || m <= 0 || R <= 0 || v0 < 0) { setOut('plOut', 'Enter m > 0, R > 0, v₀ ≥ 0 and θ.', 'err'); return; }
  if (th < 0 || th > 180) { setOut('plOut', 'θ must be between 0° (bottom) and 180° (top).', 'err'); return; }
  let c = Math.cos(th * Math.PI / 180); if (Math.abs(c) < 1e-12) c = 0;   // exact 0 at 90°
  const v0sq = v0 * v0;
  // How far along the circle does the bob get while the string is taut?
  let reach = 180, why = 'completes the full circle (v₀ ≥ √(5gR))';
  if (v0sq <= 2 * g * R) { reach = Math.acos(1 - v0sq / (2 * g * R)) * 180 / Math.PI; why = 'swings up and stops (v = 0)'; }
  else if (v0sq < 5 * g * R) { reach = Math.acos((2 * g * R - v0sq) / (3 * g * R)) * 180 / Math.PI; why = 'string goes slack (T = 0) and the bob leaves the circle'; }
  const rows = [
    ['Highest angle on circle', `${fmt(reach, 4)}° — ${why}`],
    ['Min v₀ for full loop √(5gR)', `${fmt(Math.sqrt(5 * g * R))} m/s`],
    ['Tension at bottom T₀ = m(g + v₀²/R)', `${fmt(m * (g + v0sq / R))} N`]
  ];
  if (th > reach + 1e-9) {
    rows.unshift(['⚠ Not reached', `The bob never reaches θ = ${fmt(th, 4)}° on the circle.`]);
    setOut('plOut', resGrid(rows), 'err'); return;
  }
  const vsq = v0sq - 2 * g * R * (1 - c), T = m * vsq / R + m * g * c;
  setOut('plOut', resGrid([
    ['Height above bottom h = R(1 − cosθ)', `${fmt(R * (1 - c))} m`],
    ['Speed at θ', `${fmt(Math.sqrt(Math.max(0, vsq)))} m/s`],
    ['String tension at θ', `${fmt(T)} N`, true],
    ['  = m v²/R + m g cosθ', `${fmt(m * vsq / R)} + ${fmt(m * g * c)} N`]
  ].concat(rows)), 'ok');
}
function presetJune25Q10() {
  $('plM').value = '1.00'; $('plR').value = '1.00'; $('plV0').value = '10.0'; $('plTh').value = '90';
  calcPendLaunch();
}

// ---------- Spring release / explosion from rest (June 2025 Q11) ----------
// Total momentum stays 0: m_A v_A = m_B v_B (opposite directions); spring energy → kinetic energy.
function calcSpringRelease() {
  const mA = num('srMA'), mB = num('srMB'), mode = $('srMode').value;
  if (!isNum(mA) || !isNum(mB) || mA <= 0 || mB <= 0) { setOut('srOut', 'Enter both masses (> 0).', 'err'); return; }
  let vA, vB, E;
  if (mode === 'vB' || mode === 'vA') {
    const known = num('srV');
    if (!isNum(known) || known < 0) { setOut('srOut', 'Enter the known speed (≥ 0).', 'err'); return; }
    if (mode === 'vB') { vB = known; vA = mB * vB / mA; } else { vA = known; vB = mA * vA / mB; }
    E = 0.5 * mA * vA * vA + 0.5 * mB * vB * vB;
  } else {
    E = mode === 'E' ? num('srE') : 0.5 * num('srK') * num('srX') ** 2;
    if (!isNum(E) || E < 0) { setOut('srOut', mode === 'E' ? 'Enter the stored energy E ≥ 0.' : 'Enter spring constant k and compression x.', 'err'); return; }
    // E = ½mA vA² + ½mB vB², mA vA = mB vB  ⇒  vA = √(2E·mB / (mA(mA + mB)))
    vA = Math.sqrt(2 * E * mB / (mA * (mA + mB))); vB = mA * vA / mB;
  }
  setOut('srOut', resGrid([
    ['Speed of A', `${fmt(vA)} m/s (opposite to B)`, true],
    ['Speed of B', `${fmt(vB)} m/s`, true],
    ['Momentum p_A = p_B', `${fmt(mA * vA)} kg·m/s (total = 0)`],
    ['K_A / K_B', `${fmt(0.5 * mA * vA * vA)} J / ${fmt(0.5 * mB * vB * vB)} J (ratio m_B/m_A = ${fmt(mB / mA, 4)})`],
    ['Spring energy released', `${fmt(E)} J`]
  ]), 'ok');
}
function presetJune25Q11() {
  $('srMA').value = '2.00'; $('srMB').value = '6.00'; $('srMode').value = 'vB'; $('srV').value = '1.00';
  calcSpringRelease();
}
