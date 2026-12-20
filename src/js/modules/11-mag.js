// ---------- MODULE 11: MAGNETISM, RHR, VELOCITY SELECTOR, BIOT-SAVART, LENZ & FARADAY ----------
function vecName(v) {
  const [x, y, z] = v;
  const m = Math.hypot(x, y, z);
  if (m < 1e-12) return 'ZERO (parallel vectors → no cross product!)';
  const dirs = [];
  if (Math.abs(x) > 1e-9) dirs.push(x > 0 ? '+x (Right →)' : '−x (Left ←)');
  if (Math.abs(y) > 1e-9) dirs.push(y > 0 ? '+y (Up ↑)' : '−y (Down ↓)');
  if (Math.abs(z) > 1e-9) dirs.push(z > 0 ? '+z (Out of screen ⊙)' : '−z (Into screen ⊗)');
  return dirs.join(' + ');
}

function calcRHR() {
  const mode = $('rhrMode').value, s = num('rhrS');
  const A = $('rhrA').value.split(',').map(Number);
  const B = $('rhrB').value.split(',').map(Number);
  const cx = A[1] * B[2] - A[2] * B[1];
  const cy = A[2] * B[0] - A[0] * B[2];
  const cz = A[0] * B[1] - A[1] * B[0];
  const mult = (mode === 'lorentz' || mode === 'wire') ? s : 1;
  const R = [mult * cx, mult * cy, mult * cz];
  const flipNote = (mode === 'lorentz' && s < 0) ? 'YES — negative charge (electron) REVERSED A × B!' : 'No sign flip (positive scalar).';
  setOut('rhrOut', resGrid([
    ['Raw Cross Product A × B', `${vecName([cx, cy, cz])}  (${cx}, ${cy}, ${cz})`],
    ['Sign Flip Applied?', flipNote],
    ['FINAL Force / Torque Direction', `${vecName(R)}  (${fmt(R[0], 3)}, ${fmt(R[1], 3)}, ${fmt(R[2], 3)})`, true]
  ]), 'ok');
}
function presetQ21() {
  $('rhrMode').value = 'lorentz'; $('rhrS').value = '-1';
  $('rhrA').value = '0,1,0'; $('rhrB').value = '0,0,1';
  calcRHR();
}
function presetQ25() {
  $('rhrMode').value = 'lorentz'; $('rhrS').value = '-1';
  $('rhrA').value = '0,1,0'; $('rhrB').value = '0,0,-1';
  calcRHR();
}

function applyVsPart() {
  const p = $('vsPart').value;
  if (p === 'proton') { $('vsQ').value = '1.602176634e-19'; $('vsM').value = '1.67e-27'; }
  else if (p === 'electron') { $('vsQ').value = '1.602176634e-19'; $('vsM').value = '9.1093837e-31'; }
}
function calcVelSelector() {
  const q = num('vsQ'), m = num('vsM'), dV = num('vsDV'), sig = num('vsSig'), Edir = num('vsE'), Bin = num('vsB');
  const v = Math.sqrt(2 * q * dV / m);
  const E = isNum(Edir) ? Edir : sig / PHYS.eps0;
  const Bsel = E / v;
  const Bcyc = isNum(Bin) ? Bin : Bsel;
  const r = m * v / (q * Bcyc);
  const T = 2 * Math.PI * m / (q * Bcyc);
  setOut('vsOut', resGrid([
    ['Speed from ΔV: v = √(2qΔV/m)', `${fmt(v, 5)} m/s`, true],
    ['Electric Field E (between ±σ plates)', `${fmt(E, 5)} V/m`],
    ['Required B = E / v (Straight Line!)', `${fmt(Bsel, 5)} T`, true],
    ['Cyclotron Radius r = mv/(qB)', `${fmt(r, 4)} m`],
    ['Cyclotron Period T = 2πm/(qB)', `${fmt(T, 4)} s (f = ${fmt(1 / T, 4)} Hz)`]
  ]), 'ok');
}
function presetQ23() {
  $('vsPart').value = 'proton'; $('vsQ').value = '1.602176634e-19'; $('vsM').value = '1.67e-27';
  $('vsDV').value = '200'; $('vsSig').value = '1.00e-6'; $('vsE').value = ''; $('vsB').value = '';
  calcVelSelector();
}

function calcBField() {
  const t = $('bfType').value, I1 = num('bfI1'), I2 = num('bfI2'), R = num('bfR'), y = num('bfY'), N = num('bfN') || 1, chi = num('bfChi') || 0;
  const mu = (1 + chi) * PHYS.mu0;
  if (t === 'wire') {
    const B = mu * I1 / (2 * Math.PI * R);
    setOut('bfOut', resGrid([['B (Straight Wire)', `${fmt(B, 5)} T`, true]]), 'ok');
  } else if (t === 'parallel') {
    const Fpl = PHYS.mu0 * I1 * I2 / (2 * Math.PI * R);
    setOut('bfOut', resGrid([
      ['Force per Length F/l', `${fmt(Fpl, 5)} N/m`, true],
      ['Direction', 'Same current direction → ATTRACT; Opposite → REPEL']
    ]), 'ok');
  } else if (t === 'loop') {
    const B = mu * N * I1 * R * R / (2 * Math.pow(R * R + y * y, 1.5));
    const B0 = mu * N * I1 / (2 * R);
    setOut('bfOut', resGrid([
      [`B on axis at y=${y} m`, `${fmt(B, 5)} T`, true],
      ['B at center (y = 0)', `${fmt(B0, 5)} T`]
    ]), 'ok');
  } else if (t === 'solenoid') {
    const B = mu * (N / y) * I1;
    const mat = chi > 10 ? 'Ferromagnetic' : chi > 0 ? 'Paramagnetic' : chi < 0 ? 'Diamagnetic' : 'Vacuum / Air';
    setOut('bfOut', resGrid([
      ['Solenoid B = (1+χ)μ₀(N/L)I', `${fmt(B, 5)} T`, true],
      ['Material Type', `${mat} (μ_r = ${fmt(1 + chi, 4)})`]
    ]), 'ok');
  } else if (t === 'toroid') {
    const B = mu * N * I1 / (2 * Math.PI * R);
    setOut('bfOut', resGrid([['Toroid B = μNI/(2πr)', `${fmt(B, 5)} T`, true]]), 'ok');
  } else if (t === 'concentric') {
    // Rep p.42-43: outer radius b=y, inner radius a=R, currents I1, I2
    const Bout = PHYS.mu0 * I1 / (2 * y);
    const muIn = Math.PI * R * R * I2;
    const W = 2 * muIn * Bout;
    setOut('bfOut', resGrid([
      ['Outer Loop B at center', `${fmt(Bout, 5)} T`],
      ['Inner Dipole μ = πa²I₂', `${fmt(muIn, 5)} A·m²`],
      ['Work to Flip 180°: W = 2μB', `${fmt(W, 5)} J (${fmt(W * 1e9, 4)} nJ)`, true]
    ]), 'ok');
  }
}
function presetRep42() {
  $('bfType').value = 'concentric'; $('bfI1').value = '2'; $('bfI2').value = '5'; $('bfR').value = '0.01'; $('bfY').value = '2';
  calcBField();
}

function calcLenz() {
  const bDir = $('lenzB').value, chg = $('lenzChg').value;
  if (chg === 'zero') {
    setOut('lenzOut', resGrid([
      ['Induced EMF & Current', 'ZERO (I = 0) — because dB/dt = 0!', true],
      ['Why', 'Even if B is at its maximum, an extremum has slope dB/dt = 0 → no flux change → ε = 0.']
    ]), 'ok');
    return;
  }
  // Convention: +z = out of screen (⊙). If dB/dt > 0, change points OUT (+z) -> induced B opposes -> INTO (-z) -> CLOCKWISE!
  // If dB/dt < 0, change points IN (-z) -> induced B opposes -> OUT (+z) -> ANTI-CLOCKWISE!
  const bInd = chg === 'pos' ? 'INTO screen (⊗, −z)' : 'OUT of screen (⊙, +z)';
  const curDir = chg === 'pos' ? 'CLOCKWISE (↻)' : 'ANTI-CLOCKWISE / CCW (↺)';
  setOut('lenzOut', resGrid([
    ['Induced B_ind (opposes dB/dt!)', bInd],
    ['Induced Current Direction', curDir, true],
    ['Key Insight (Q26!)', 'Lenz depends ONLY on the sign of dB/dt, NOT on the sign of B itself! (Even at B = 0, if dB/dt ≠ 0, current is NON-ZERO!)']
  ]), 'ok');
}

function calcFaraday() {
  const mode = $('farMode').value, B = num('farB'), L = num('farL'), V = num('farV'), R = num('farR'), ex = num('farExtra') || 0;
  if (mode === 'lin') {
    // B(t) = B0 * (c + omega * t), square loop side a = L, dB/dt = B0 * omega (V), N = ex || 1
    const N = ex > 0 ? ex : 1;
    const A = L * L;
    const dBdt = B * V;
    const emf = Math.abs(N * A * dBdt);
    const I = emf / R;
    const P = emf * I;
    setOut('farOut', resGrid([
      ['Flux Rate |dΦ/dt| = a²·B₀ω', `${fmt(A * Math.abs(dBdt), 5)} Wb/s (Area a² = ${fmt(A, 4)} m²)`],
      ['Induced EMF |ε| = N·a²·B₀ω', `${fmt(emf, 5)} V (${fmt(emf * 1e3, 4)} mV)`, true],
      ['Induced Current I = ε / R', `${fmt(I, 5)} A (${fmt(I * 1e3, 4)} mA)`, true],
      ['Power P = εI & Scaling (Q23!)', `${fmt(P * 1e3, 4)} mW • 2a → 4ε & 4I | 2R → same ε, ½I`]
    ]), 'ok');
  } else if (mode === 'rail') {
    const emf = B * L * V, I = emf / R, Fm = B * I * L, P = emf * I;
    setOut('farOut', resGrid([
      ['Motional EMF ε = Blv', `${fmt(emf, 5)} V`, true],
      ['Induced Current I = ε/R', `${fmt(I, 5)} A`, true],
      ['Braking Force F_m = B²l²v/R', `${fmt(Fm, 5)} N`],
      ['Dissipated Power P = I²R', `${fmt(P, 5)} W`]
    ]), 'ok');
  } else if (mode === 'rod') {
    const emf = 0.5 * B * L * L * V, I = emf / R, tau = 0.5 * I * B * L * L, P = emf * I;
    setOut('farOut', resGrid([
      ['Rotating Rod EMF ε = ½Br²ω', `${fmt(emf, 5)} V`, true],
      ['Current I = Br²ω/(2R)', `${fmt(I, 5)} A`, true],
      ['Magnetic Torque τ = ½IBr²', `${fmt(tau, 5)} N·m`],
      ['Power P = B²r⁴ω²/(4R)', `${fmt(P, 5)} W`]
    ]), 'ok');
  } else if (mode === 'exp') {
    // B(t) = B0 * exp(-alpha * t), circular coil radius r=L, alpha=V, R=R, t=ex
    const A = Math.PI * L * L;
    const Bt = B * Math.exp(-V * ex);
    const emf = Math.abs(A * B * V * Math.exp(-V * ex));
    const I = emf / R;
    const Eind = emf / (2 * Math.PI * L);
    setOut('farOut', resGrid([
      [`B(t=${ex}s)`, `${fmt(Bt, 4)} T`],
      ['Induced EMF |ε| = α·πr²B(t)', `${fmt(emf, 5)} V`, true],
      ['Current I = ε/R', `${fmt(I, 5)} A`],
      ['Induced E-field = ε/(2πr)', `${fmt(Eind, 5)} V/m`, true]
    ]), 'ok');
  } else if (mode === 'ac') {
    const N = ex || 1, emfMax = N * B * L * V, Imax = emfMax / R;
    setOut('farOut', resGrid([
      ['Peak AC EMF ε_max = NBAω', `${fmt(emfMax, 5)} V`, true],
      ['RMS EMF ε_rms = ε_max/√2', `${fmt(emfMax / Math.SQRT2, 5)} V`],
      ['Peak Current I_max', `${fmt(Imax, 5)} A`]
    ]), 'ok');
  } else if (mode === 'hall') {
    // V_H = I*B*l / (n*e*A), where B=B, width l=L, I=V, n=R, A=ex
    const A = ex || 2e-5;
    const VH = (V * B * L) / (R * PHYS.e * A);
    const vd = V / (R * PHYS.e * A);
    setOut('farOut', resGrid([
      ['Hall Voltage V_H = IBl/(neA)', `${fmt(VH, 5)} V (${fmt(VH * 1e6, 4)} µV)`, true],
      ['Drift Velocity v_d', `${fmt(vd, 4)} m/s`]
    ]), 'ok');
  }
}
function preset2025Q24() {
  $('farMode').value = 'lin'; $('farB').value = '0.21'; $('farL').value = '0.10';
  $('farV').value = '6.0'; $('farR').value = '0.035'; $('farExtra').value = '1';
  calcFaraday();
}

function calcFourWires() {
  const I1 = num('sqW1'), I2 = num('sqW2'), I3 = num('sqW3');
  if (![I1, I2, I3].every(isNum)) { setOut('sqWOut', 'Enter signed currents for Wires #1, #2, and #3.', 'err'); return; }
  // +z = OUT of screen (⊙), -z = INTO screen (⊗) at square center:
  // Left wire (#1, +Up) -> INTO (-I1); Right wire (#2, +Up) -> OUT (+I2); Top wire (#3, +Right) -> INTO (-I3); Bottom wire (#4, +Right) -> OUT (+I4)
  const b1 = -I1, b2 = +I2, b3 = -I3;
  const sum123 = b1 + b2 + b3;
  const I4 = -sum123; // + means Right, - means Left
  const zLbl = x => Math.abs(x) < 1e-12 ? '0' : `${fmt(Math.abs(x), 4)} A ${x > 0 ? '⊙ OUT' : '⊗ INTO'}`;
  const dir4 = Math.abs(I4) < 1e-12 ? '0 A (already cancelled!)' : `${fmt(Math.abs(I4), 4)} A directed ${I4 > 0 ? 'RIGHT (→)' : 'LEFT (←)'}`;
  setOut('sqWOut', resGrid([
    ['Wire #1 (Left) / #2 (Right) / #3 (Top)', `${zLbl(b1)} | ${zLbl(b2)} | ${zLbl(b3)}`],
    ['Net B from Wires #1–#3 (∝ ΣI_z)', zLbl(sum123)],
    ['Required Wire #4 (Bottom) for B=0', dir4, true]
  ]), 'ok');
}
function preset2025Q20() {
  $('sqW1').value = '7'; $('sqW2').value = '13'; $('sqW3').value = '5';
  calcFourWires();
}

function calcLoopWire() {
  const I = num('lwI'), i = num('lwLoopI'), a = num('lwA'), h = num('lwH');
  if (![I, i, a, h].every(isNum) || a <= 0 || h <= 0) { setOut('lwOut', 'Enter positive a and h.', 'err'); return; }
  const Fnear = (PHYS.mu0 * I * i * a) / (2 * Math.PI * h);
  const Ffar = (PHYS.mu0 * I * i * a) / (2 * Math.PI * (h + a));
  const Fnet = Fnear - Ffar;
  setOut('lwOut', resGrid([
    ['Near-Side Force F_near', `${fmt(Fnear, 5)} N (${fmt(Fnear * 1e6, 4)} µN)`],
    ['Far-Side Force F_far', `${fmt(Ffar, 5)} N (${fmt(Ffar * 1e6, 4)} µN)`],
    ['Net Force F_net = F_near − F_far', `${fmt(Fnet, 5)} N (${fmt(Fnet * 1e6, 4)} µN)`, true],
    ['Direction Rule', 'Near side parallel to wire I → ATTRACTED; antiparallel → REPELLED (side legs cancel!)']
  ]), 'ok');
}

