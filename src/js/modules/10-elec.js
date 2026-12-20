// ---------- MODULE 10: ELECTROSTATICS & CIRCUITS ----------
function calcCharges() {
  const lines = $('chgList').value.trim().split('\n').map(l => l.trim()).filter(Boolean);
  const qs = [];
  for (const l of lines) {
    const p = l.split(/[,\s]+/).map(Number);
    if (p.length >= 4 && p.every(isNum)) qs.push({ q: p[0], x: p[1], y: p[2], z: p[3] });
  }
  const P = $('chgP').value.split(/[,\s]+/).map(Number);
  const q0 = num('chgQ0') || 0;
  if (!qs.length || P.length < 3) { setOut('chgOut', 'Enter source charges and field point P(x,y,z).', 'err'); return; }
  let Ex = 0, Ey = 0, Ez = 0, V = 0;
  for (const c of qs) {
    const dx = P[0] - c.x, dy = P[1] - c.y, dz = P[2] - c.z;
    const r = Math.hypot(dx, dy, dz);
    if (r === 0) continue;
    const f = PHYS.kC * c.q / (r * r * r);
    Ex += f * dx; Ey += f * dy; Ez += f * dz;
    V += PHYS.kC * c.q / r;
  }
  let Usys = 0;
  for (let i = 0; i < qs.length; i++) {
    for (let j = i + 1; j < qs.length; j++) {
      const r = Math.hypot(qs[i].x - qs[j].x, qs[i].y - qs[j].y, qs[i].z - qs[j].z);
      if (r > 0) Usys += PHYS.kC * qs[i].q * qs[j].q / r;
    }
  }
  const Emag = Math.hypot(Ex, Ey, Ez);
  setOut('chgOut', resGrid([
    ['E(P) Vector', `(${fmt(Ex, 4)}, ${fmt(Ey, 4)}, ${fmt(Ez, 4)}) N/C`, true],
    ['Magnitude |E(P)|', `${fmt(Emag, 5)} N/C (V/m)`, true],
    ['Electric Potential V(P)', `${fmt(V, 5)} V`, true],
    ['Force on q₀ at P: |q₀E|', `${fmt(Math.abs(q0) * Emag, 4)} N`],
    ['System Assembly Work W_sys', `${fmt(Usys, 5)} J`]
  ]), 'ok');
}

function calcFieldDist() {
  const lam = num('edLam'), z = num('edZ'), sig = num('edSig'), dV = num('edDV'), part = $('edPart').value;
  const Eline = lam / (2 * Math.PI * PHYS.eps0 * z);
  const Eplane = sig / (2 * PHYS.eps0);
  const Eplates = sig / PHYS.eps0;
  const pmap = { proton: [PHYS.e, PHYS.mp], electron: [PHYS.e, PHYS.me], alpha: [2 * PHYS.e, 6.644657e-27] };
  const [q, m] = pmap[part];
  const v = Math.sqrt(2 * q * Math.abs(dV) / m);
  setOut('edOut', resGrid([
    ['Infinite Line E = λ/(2πε₀z)', `${fmt(Eline, 5)} V/m`],
    ['Single Plane E = σ/(2ε₀)', `${fmt(Eplane, 5)} V/m`],
    ['Parallel Plates (±σ): E = σ/ε₀', `${fmt(Eplates, 5)} V/m`, true],
    [`Speed after ΔV=${dV} V (${part})`, `${fmt(v, 5)} m/s (${fmt(v / PHYS.c * 100, 3)}% c)`, true]
  ]), 'ok');
}

function calcEFieldFall() {
  const m = num('efM') * 1e-3; // g -> kg
  const q = num('efQ') * 1e-3; // mC -> C (signed)
  const h = num('efH') * 1e-2; // cm -> m
  const t = num('efT');
  const v0 = num('efV0') || 0;
  if (![m, q, h, t].every(isNum) || m <= 0 || t <= 0 || q === 0) {
    setOut('efOut', 'Enter positive m, t, h and non-zero signed charge q.', 'err');
    return;
  }
  const g = PHYS.g;
  const a = 2 * (h - v0 * t) / (t * t); // downward +
  const v = v0 + a * t;
  // Downward +: m*g + q*E_down = m*a => E_down = m*(a - g)/q
  const Fe_down = m * (a - g);
  const E_down = Fe_down / q;
  const Emag = Math.abs(E_down);
  const dirF = Math.abs(Fe_down) < 1e-12 ? 'ZERO' : (Fe_down < 0 ? 'UPWARDS ↑ (opposes gravity)' : 'DOWNWARDS ↓ (aids gravity)');
  const dirE = Math.abs(E_down) < 1e-12 ? 'ZERO (free fall a = g)' : (E_down < 0 ? 'UPWARDS ↑' : 'DOWNWARDS ↓');
  setOut('efOut', resGrid([
    ['Downward Acceleration a', `${fmt(a, 5)} m/s² (vs g = ${g} m/s²)`, true],
    ['Impact Velocity v = v₀ + at', `${fmt(v, 5)} m/s`, true],
    ['Electric Force F_E = m(a−g)', `${fmt(Math.abs(Fe_down), 5)} N — ${dirF}`],
    ['E-Field Direction (q ' + (q > 0 ? '> 0' : '< 0') + ')', dirE, true],
    ['E-Field Magnitude |E| = m|g−a|/|q|', `${fmt(Emag, 5)} V/m = ${fmt(Emag / 1e3, 4)} kV/m`, true]
  ]), 'ok');
}
function preset2025Q16_18() {
  $('efM').value = '53'; $('efQ').value = '0.13'; $('efH').value = '20'; $('efT').value = '0.65'; $('efV0').value = '0';
  calcEFieldFall();
}

function calcResRatio() {
  const La = num('rrLa'), Da = num('rrDa'), Lb = num('rrLb'), Db = num('rrDb'), rRatio = num('rrRho') || 1;
  const ratio = rRatio * (La / Lb) * Math.pow(Db / Da, 2);
  setOut('rrOut', resGrid([
    ['Resistance Ratio R_A / R_B', `${fmt(ratio, 5)}  (inverse R_B/R_A = ${fmt(1 / ratio, 5)})`, true],
    ['Formula', '(ρ_A/ρ_B) · (L_A/L_B) · (d_B/d_A)²']
  ]), 'ok');
}
function presetQ19() {
  $('rrLa').value = '10'; $('rrDa').value = '1'; $('rrLb').value = '50'; $('rrDb').value = '2'; $('rrRho').value = '1';
  calcResRatio();
}

function calcWire() {
  const rho0 = num('wrRho'), L = num('wrL'), dmm = num('wrD'), alp = num('wrAlp'), dT = num('wrDT') || 0, I = num('wrI'), n = num('wrN');
  const A = Math.PI * Math.pow((dmm * 1e-3) / 2, 2);
  const rho = rho0 * (1 + alp * dT);
  const R = rho * L / A;
  const V = I * R, P = I * V;
  const vd = I / (n * PHYS.e * A);
  setOut('wrOut', resGrid([
    ['Resistance R(T)', `${fmt(R, 5)} Ω (ρ = ${fmt(rho, 4)} Ω·m)`, true],
    ['Voltage Drop V / Power P', `${fmt(V, 4)} V | ${fmt(P, 4)} W`],
    ['Drift Velocity v_d = I/(nqA)', `${fmt(vd, 4)} m/s (${fmt(vd * 1e3, 4)} mm/s)`, true]
  ]), 'ok');
}

function calcOhm() {
  let V = num('ohmV'), I = num('ohmI'), R = num('ohmR'), P = num('ohmP');
  const k = [V, I, R, P].filter(isNum).length;
  if (k < 2) { setOut('ohmOut', 'Enter any 2 of (V, I, R, P).', 'err'); return; }
  if (isNum(V) && isNum(R)) { I = V / R; P = V * I; }
  else if (isNum(V) && isNum(I)) { R = V / I; P = V * I; }
  else if (isNum(I) && isNum(R)) { V = I * R; P = I * I * R; }
  else if (isNum(P) && isNum(V)) { I = P / V; R = V / I; }
  else if (isNum(P) && isNum(I)) { V = P / I; R = V / I; }
  else if (isNum(P) && isNum(R)) { I = Math.sqrt(P / R); V = I * R; }
  setOut('ohmOut', resGrid([
    ['Voltage V', `${fmt(V, 5)} V`, true],
    ['Current I', `${fmt(I, 5)} A`, true],
    ['Resistance R', `${fmt(R, 5)} Ω`, true],
    ['Power P', `${fmt(P, 5)} W`, true]
  ]), 'ok');
}

function calcResNet() {
  const arr = $('resList').value.split(/[\s,;]+/).map(Number).filter(x => isNum(x) && x > 0);
  if (!arr.length) return;
  const Rs = arr.reduce((a, b) => a + b, 0);
  const Rp = 1 / arr.reduce((a, b) => a + 1 / b, 0);
  setOut('resNetOut', resGrid([
    ['Series R_eq = ΣRᵢ', `${fmt(Rs, 5)} Ω`, true],
    ['Parallel R_eq = (Σ1/Rᵢ)⁻¹', `${fmt(Rp, 5)} Ω`, true]
  ]), 'ok');
}

