// ---------- MODULE 06: ROTATION & FLYWHEELS ----------
let moiParts = [];
function partInertia(shape, M, r1, r2, d) {
  let icm = 0;
  if (shape === 'disk') icm = 0.5 * M * r1 * r1;
  else if (shape === 'hoop') icm = M * r1 * r1;
  else if (shape === 'annular') icm = 0.5 * M * (r1 * r1 + r2 * r2);
  else if (shape === 'rod_c') icm = (1 / 12) * M * r1 * r1;
  else if (shape === 'rod_e') icm = (1 / 3) * M * r1 * r1;
  else if (shape === 'sphere') icm = 0.4 * M * r1 * r1;
  else if (shape === 'shell') icm = (2 / 3) * M * r1 * r1;
  else if (shape === 'slab') icm = (1 / 12) * M * (r1 * r1 + r2 * r2);
  else if (shape === 'point') icm = 0;
  return icm + M * d * d;
}
function addMoiPart() {
  const shape = $('moiShape').value, M = num('moiM'), r1 = num('moiR1') || 0, r2 = num('moiR2') || 0, d = num('moiD') || 0;
  if (!isNum(M)) return;
  const I = partInertia(shape, M, r1, r2, d);
  moiParts.push({ shape, M, r1, r2, d, I });
  renderMoi();
}
function removeMoiPart(idx) { moiParts.splice(idx, 1); renderMoi(); }
function clearMoi() { moiParts = []; renderMoi(); }
function renderMoi() {
  const tb = document.querySelector('#moiTable tbody');
  tb.innerHTML = moiParts.map((p, i) =>
    `<tr class="mono"><td>${p.shape}</td><td>${fmt(p.M, 4)}</td><td>${fmt(p.r1, 3)}${p.r2 ? ',' + fmt(p.r2, 3) : ''}</td><td>${fmt(p.d, 3)}</td><td><strong>${fmt(p.I, 5)}</strong></td><td><button class="btn btn-sm btn-ghost" onclick="removeMoiPart(${i})">✕</button></td></tr>`
  ).join('');
  const Itot = moiParts.reduce((s, p) => s + p.I, 0);
  const Mtot = moiParts.reduce((s, p) => s + p.M, 0);
  setOut('moiOut', resGrid([
    ['Total Moment of Inertia I', `${fmt(Itot, 6)} kg·m²`, true],
    ['Net Mass ΣM', `${fmt(Mtot, 5)} kg`]
  ]), 'ok');
}
function presetMoiHole() {
  // Repetition p.15: disk mass M=1, radius 6R=6, minus hole mass -1/36, radius R=1 at d=5 => 415/24 = 17.29167
  moiParts = [
    { shape: 'disk', M: 1, r1: 6, r2: 0, d: 0, I: partInertia('disk', 1, 6, 0, 0) },
    { shape: 'disk', M: -1 / 36, r1: 1, r2: 0, d: 5, I: partInertia('disk', -1 / 36, 1, 0, 5) }
  ];
  renderMoi();
}

function calcRolling() {
  const c = parseFloat($('rollC').value), ang = num('rollAng'), h = num('rollH'), M = num('rollM'), R = num('rollR'), g = PHYS.g;
  const rad = ang * Math.PI / 180;
  const a = g * Math.sin(rad) / (1 + c);
  const v = Math.sqrt(2 * g * h / (1 + c));
  const omega = v / R;
  const s = h / Math.sin(rad);
  const t = Math.sqrt(2 * s / a);
  const fMin = M * g * Math.sin(rad) * (c / (1 + c));
  const muMin = Math.tan(rad) * (c / (1 + c));
  setOut('rollOut', resGrid([
    ['Acceleration a_cm', `${fmt(a)} m/s²`, true],
    ['Speed at bottom v', `${fmt(v)} m/s (ω = ${fmt(omega)} rad/s)`, true],
    ['Time to bottom t', `${fmt(t)} s (dist = ${fmt(s)} m)`],
    ['Min Static Friction μ_s', `${fmt(muMin, 4)} (f_s = ${fmt(fMin)} N)`],
    ['K_trans / K_rot split', `${(100 / (1 + c)).toFixed(1)}% / ${(100 * c / (1 + c)).toFixed(1)}%`]
  ]), 'ok');
}

function calcAngCons() {
  const I1 = num('angI1'), w1 = num('angW1'), I2 = num('angI2');
  const L = I1 * w1, w2 = L / I2;
  const K1 = 0.5 * I1 * w1 * w1, K2 = 0.5 * I2 * w2 * w2;
  setOut('angConsOut', resGrid([
    ['Conserved L = I₁ω₁', `${fmt(L)} kg·m²/s`],
    ['Final ω₂', `${fmt(w2)} rad/s`, true],
    ['ΔK_rot = K₂ − K₁', `${fmt(K2 - K1)} J (${K2 > K1 ? 'internal work added!' : 'energy dissipated'})`]
  ]), 'ok');
}

function calcAngParticles() {
  const lines = $('angParts').value.trim().split('\n').map(l => l.trim()).filter(Boolean);
  const rows = [];
  for (const l of lines) {
    const p = l.split(/[,\s]+/);
    if (p.length < 8) continue;
    const lbl = p[0], m = +p[1], rx = +p[2], ry = +p[3], rz = +p[4], vx = +p[5], vy = +p[6], vz = +p[7];
    const Lx = m * (ry * vz - rz * vy), Ly = m * (rz * vx - rx * vz), Lz = m * (rx * vy - ry * vx);
    const Lmag = Math.hypot(Lx, Ly, Lz);
    rows.push({ lbl, Lx, Ly, Lz, Lmag });
  }
  const sorted = [...rows].sort((a, b) => a.Lmag - b.Lmag);
  const rankStr = sorted.map(r => `${r.lbl} (${fmt(r.Lmag, 4)})`).join('  <  ');
  let html = `<div class="callout ok" style="margin-top:0"><strong>Ranking:</strong> <span class="mono">${rankStr}</span></div>`;
  html += `<table class="data-tbl"><thead><tr><th>Particle</th><th>L = (Lx, Ly, Lz)</th><th>Magnitude |L|</th></tr></thead><tbody>`;
  rows.forEach(r => { html += `<tr class="mono"><td><strong>${r.lbl}</strong></td><td>(${fmt(r.Lx, 3)}, ${fmt(r.Ly, 3)}, ${fmt(r.Lz, 3)})</td><td><strong>${fmt(r.Lmag, 4)}</strong></td></tr>`; });
  html += '</tbody></table>';
  setOut('angPartsOut', html, 'ok');
}
function presetQ10() {
  $('angParts').value = 'A, 1, -1, 1, 0, 0, 1, 0\nB, 1, 1, 1, 0, 2, 0, 0\nC, 1, -1, -1, 0, -1.41421356, -1.41421356, 0\nD, 1, 1, -1, 0, 1.41421356, 1.41421356, 0';
  calcAngParticles();
}

function applyFwPreset() {
  const m = $('fwMat').value;
  if (m === 'steel') { $('fwRho').value = 7850; $('fwSig').value = 1000; $('fwR').value = 0.5; $('fwM').value = 50; }
  else if (m === 'carbon') { $('fwRho').value = 1600; $('fwSig').value = 3500; $('fwR').value = 0.5; $('fwM').value = 50; }
  else if (m === 'titanium') { $('fwRho').value = 4500; $('fwSig').value = 900; $('fwR').value = 0.5; $('fwM').value = 50; }
  else if (m === 'jet') { $('fwRho').value = 7850; $('fwSig').value = 500; $('fwR').value = 4.5; $('fwM').value = 775000; }
  calcFlywheel();
}
function calcFlywheel() {
  const rho = num('fwRho'), sigMPa = num('fwSig'), R = num('fwR'), m = num('fwM'), shape = $('fwShape').value;
  const sig = sigMPa * 1e6;
  const vRimMax = Math.sqrt(sig / rho);
  const wMax = vRimMax / R;
  const rpmMax = wMax * 60 / (2 * Math.PI);
  const K = shape === 'rim' ? 0.5 : 0.25;
  const eSpec = K * sig / rho; // J/kg
  const Etot = eSpec * m;
  setOut('fwOut', resGrid([
    ['Max Rim Speed √(σ/ρ)', `${fmt(vRimMax)} m/s`],
    ['Max ω_max / RPM', `${fmt(wMax)} rad/s (${fmt(rpmMax, 4)} rpm)`, true],
    ['Energy Density E/m', `${fmt(eSpec / 1e3)} kJ/kg (${fmt(eSpec / 3600)} Wh/kg)`, true],
    ['Total Stored Energy', `${fmt(Etot / 1e6)} MJ (${fmt(Etot / 3.6e6)} kWh)`]
  ]), 'ok');
}


// ---------- Hanging mass driving a massive pulley OR a rolling body on an incline ----------
// (Summer 2024 Q12, Training 2025 Q11). Shape factor c = I/(M r²).
//  pulley : a = m g / (m + cM)
//  incline: rope from hanging m over a light pulley to the axle of a body rolling on the incline:
//           a = g (m − M sinθ) / (m + M(1 + c))   (+ = hanging mass moves down)
function calcHangRot() {
  const mode = $('hrMode').value, m = num('hrm'), M = num('hrM'), r = num('hrR'), c = parseFloat($('hrC').value);
  const th = num('hrTh') || 0, d = num('hrD'), g = PHYS.g;
  if ($('hrThField')) $('hrThField').style.display = mode === 'incline' ? '' : 'none';
  if (![m, M, r, d].every(isNum) || m <= 0 || M < 0 || r <= 0 || d < 0) { setOut('hrOut', 'Enter m > 0, M ≥ 0, r > 0 and distance d ≥ 0.', 'err'); return; }
  const s = Math.sin(th * Math.PI / 180);
  const a = mode === 'pulley' ? m * g / (m + c * M) : g * (m - M * s) / (m + M * (1 + c));
  const v = Math.sqrt(2 * Math.abs(a) * d), w = v / r, T = m * (g - a);
  const rows = [
    ['Acceleration a', `${fmt(a)} m/s²${a < 0 ? ' (hanging mass moves UP — body rolls down)' : ''}`, true],
    [`Speed after d = ${fmt(d)} m (from rest)`, `${fmt(v)} m/s`, true],
    [mode === 'pulley' ? 'Pulley ω after d' : 'Rolling body ω after d', `${fmt(w)} rad/s`],
    ['Rope tension T = m(g − a)', `${fmt(T)} N`],
    ['Formula', mode === 'pulley' ? 'a = mg/(m + cM)' : 'a = g(m − M sinθ)/(m + M(1 + c)) — independent of r'],
    ['ω vs distance y', 'ω = √(2a·y)/r ∝ √y — concave-down, steep at y = 0 (Summer 2024 Q12 ⇒ C)']
  ];
  setOut('hrOut', resGrid(rows), 'ok');
  const pts = [];
  const ymax = Math.max(d, 1e-6);
  for (let i = 0; i <= 60; i++) { const y = ymax * i / 60; pts.push([y, Math.sqrt(2 * Math.abs(a) * y) / r]); }
  drawPlot('hrCanvas', [{ name: 'ω(y) [rad/s]', pts }], { xlabel: 'Distance fallen y (m)', ylabel: 'ω (rad/s)' });
}
function presetSum24Q12() {
  $('hrMode').value = 'pulley'; $('hrm').value = '1'; $('hrM').value = '2'; $('hrR').value = '0.10';
  $('hrC').value = '0.5'; $('hrD').value = '1';
  calcHangRot();
}
function presetTrain25Q11() {
  $('hrMode').value = 'incline'; $('hrm').value = '1.00'; $('hrM').value = '1.00'; $('hrR').value = '0.08';
  $('hrC').value = '0.5'; $('hrTh').value = '30'; $('hrD').value = '0.10';
  calcHangRot();
}

// ---------- Whirling mass on a rod/string: tension, stress σ = F/A, minimum diameter (Summer 2024 Q14) ----------
function calcWhirlStress() {
  const m = num('wsM'), R = num('wsR'), spd = num('wsV'), unit = $('wsVU').value, sigMPa = num('wsSig'), dmm = num('wsD');
  if (![m, R, spd, sigMPa].every(isNum) || m <= 0 || R <= 0 || spd < 0 || sigMPa <= 0) { setOut('wsOut', 'Enter m > 0, R > 0, speed ≥ 0 and σ_max > 0.', 'err'); return; }
  const v = unit === 'rpm' ? spd * 2 * Math.PI / 60 * R : spd;
  const F = m * v * v / R, sig = sigMPa * 1e6, Amin = F / sig, dmin = Math.sqrt(4 * Amin / Math.PI);
  const rows = [
    ['Tension F = m v²/R', `${fmt(F)} N`],
    ['Speed v', `${fmt(v)} m/s`],
    ['Minimum area A = F/σ_max', `${fmt(Amin * 1e6)} mm²`],
    ['Minimum diameter d = √(4A/π)', `${fmt(dmin * 1e3, 4)} mm (${fmt(dmin * 100, 3)} cm)`, true]
  ];
  if (isNum(dmm) && dmm > 0) {
    const sAct = F / (Math.PI * (dmm / 1e3) ** 2 / 4);
    rows.push([`Stress with d = ${fmt(dmm)} mm`, `${fmt(sAct / 1e6)} MPa — ${sAct > sig ? 'BREAKS' : `holds (safety factor ${fmt(sig / sAct, 3)})`}`]);
  }
  rows.push(['Assumption', 'Horizontal circle, gravity & rod mass neglected']);
  setOut('wsOut', resGrid(rows), 'ok');
}
function presetSum24Q14() {
  $('wsM').value = '50'; $('wsR').value = '1.0'; $('wsV').value = '100'; $('wsVU').value = 'ms';
  $('wsSig').value = '1600'; $('wsD').value = '';
  calcWhirlStress();
}
