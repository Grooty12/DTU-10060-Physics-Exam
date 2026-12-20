// ---------- MODULE 07: THERMODYNAMICS I ----------
function calcIdealGas() {
  const pRaw = num('igP'), pU = parseFloat($('igPu').value);
  const vRaw = num('igV'), vU = parseFloat($('igVu').value);
  const nRaw = num('igN'), nU = $('igNu').value;
  const tRaw = num('igT'), tU = $('igTu').value;
  let p = isNum(pRaw) ? pRaw * pU : NaN;
  let V = isNum(vRaw) ? vRaw * vU : NaN;
  let n = isNum(nRaw) ? (nU === 'mol' ? nRaw : nRaw / PHYS.NA) : NaN;
  let T = isNum(tRaw) ? (tU === 'K' ? tRaw : tRaw + 273.15) : NaN;
  const blanks = [p, V, n, T].filter(x => !isNum(x)).length;
  if (blanks !== 1) { setOut('igOut', 'Leave EXACTLY ONE of (p, V, n, T) blank to solve.', 'err'); return; }
  if (!isNum(p)) p = n * PHYS.R * T / V;
  else if (!isNum(V)) V = n * PHYS.R * T / p;
  else if (!isNum(n)) n = p * V / (PHYS.R * T);
  else if (!isNum(T)) T = p * V / (n * PHYS.R);
  setOut('igOut', resGrid([
    ['Pressure p', `${fmt(p)} Pa (${fmt(p / PHYS.atm, 4)} atm)`, !isNum(pRaw)],
    ['Volume V', `${fmt(V)} m³ (${fmt(V * 1e3, 4)} L)`, !isNum(vRaw)],
    ['Amount n / N', `${fmt(n, 5)} mol (${fmt(n * PHYS.NA, 4)} molec.)`, !isNum(nRaw)],
    ['Temperature T', `${fmt(T, 5)} K (${fmt(T - 273.15, 4)} °C)`, !isNum(tRaw)]
  ]), 'ok');
}
function presetQ12() {
  $('igP').value = '1.35'; $('igPu').value = '101325';
  $('igV').value = '3.20'; $('igVu').value = '1e-3';
  $('igN').value = '0.0200'; $('igNu').value = 'mol';
  $('igT').value = ''; $('igTu').value = 'K';
  calcIdealGas();
}

function calcCombinedGas() {
  let p1 = num('cgP1'), V1 = num('cgV1'), T1c = num('cgT1');
  let p2 = num('cgP2'), V2 = num('cgV2'), T2c = num('cgT2');
  let T1 = isNum(T1c) ? T1c + 273.15 : NaN;
  let T2 = isNum(T2c) ? T2c + 273.15 : NaN;
  const blanks = [p1, V1, T1, p2, V2, T2].filter(x => !isNum(x)).length;
  if (blanks !== 1) { setOut('cgOut', 'Leave EXACTLY ONE of (p₁, V₁, T₁, p₂, V₂, T₂) blank to solve.', 'err'); return; }
  let solvedName = '', solvedVal = '';
  if (!isNum(p2)) { p2 = p1 * (V1 / V2) * (T2 / T1); solvedName = 'Final Pressure p₂'; solvedVal = `${fmt(p2, 5)} (same unit as p₁)`; }
  else if (!isNum(V2)) { V2 = V1 * (p1 / p2) * (T2 / T1); solvedName = 'Final Volume V₂'; solvedVal = `${fmt(V2, 5)} (same unit as V₁)`; }
  else if (!isNum(T2)) { T2 = T1 * (p2 * V2) / (p1 * V1); solvedName = 'Final Temp T₂'; solvedVal = `${fmt(T2, 5)} K (${fmt(T2 - 273.15, 4)} °C)`; }
  else if (!isNum(p1)) { p1 = p2 * (V2 / V1) * (T1 / T2); solvedName = 'Initial Pressure p₁'; solvedVal = `${fmt(p1, 5)} (same unit as p₂)`; }
  else if (!isNum(V1)) { V1 = V2 * (p2 / p1) * (T1 / T2); solvedName = 'Initial Volume V₁'; solvedVal = `${fmt(V1, 5)} (same unit as V₂)`; }
  else if (!isNum(T1)) { T1 = T2 * (p1 * V1) / (p2 * V2); solvedName = 'Initial Temp T₁'; solvedVal = `${fmt(T1, 5)} K (${fmt(T1 - 273.15, 4)} °C)`; }
  setOut('cgOut', resGrid([
    [solvedName, solvedVal, true],
    ['Kelvin Temps T₁ → T₂', `${fmt(T1, 5)} K → ${fmt(T2, 5)} K`],
    ['Ratios (V₁/V₂) & (T₂/T₁)', `${fmt(V1 / V2, 4)} × ${fmt(T2 / T1, 4)} = ${fmt((V1 / V2) * (T2 / T1), 5)}`]
  ]), 'ok');
}
function preset2025Q11() {
  $('cgP1').value = '1.0'; $('cgV1').value = '250'; $('cgT1').value = '10';
  $('cgP2').value = ''; $('cgV2').value = '350'; $('cgT2').value = '22';
  calcCombinedGas();
}

function calcKineticGas() {
  const T = num('ktT'), M_g = num('ktM'), d = parseFloat($('ktD').value);
  const M = M_g * 1e-3; // kg/mol
  const vmp = Math.sqrt(2 * PHYS.R * T / M);
  const vav = Math.sqrt(8 * PHYS.R * T / (Math.PI * M));
  const vrms = Math.sqrt(3 * PHYS.R * T / M);
  const Kavg = 1.5 * PHYS.kB * T;
  const CV = 0.5 * d * PHYS.R, CP = CV + PHYS.R, gamma = CP / CV;
  setOut('ktOut', resGrid([
    ['v_mp / v_av / v_rms', `${fmt(vmp, 4)} / ${fmt(vav, 4)} / ${fmt(vrms, 4)} m/s`, true],
    ['Mean Trans. KE (3/2 k_B T)', `${fmt(Kavg, 4)} J (${fmt(Kavg / PHYS.e, 4)} eV)`],
    ['C_V / C_P', `${fmt(CV, 4)} / ${fmt(CP, 4)} J/(mol·K)`],
    ['Adiabatic Index γ = C_P/C_V', `${fmt(gamma, 4)}`, true]
  ]), 'ok');
}

function calcWaterHeating() {
  const m = num('calM'), T1 = num('calT1'), T2 = num('calT2');
  const P = num('calP') || 1000;
  const cop = isNum(num('calCop')) && num('calCop') > 0 ? num('calCop') : 1;
  const phase = $('calPhase') ? $('calPhase').value : 'auto';
  if (![m, T1, T2].every(isNum) || m <= 0) { setOut('calOut', 'Enter valid m, T₁, T₂.', 'err'); return; }
  const cIce = 2100, Lf = 334000, cW = 4186, Lv = 2256000, cS = 2010;
  const dir = T2 >= T1 ? 1 : -1;
  const lo = Math.min(T1, T2), hi = Math.max(T1, T2);
  let Q_ice = 0, Q_melt = 0, Q_liq = 0, Q_boil = 0, Q_stm = 0;
  if (lo < 0) Q_ice = m * cIce * (Math.min(hi, 0) - lo);
  if ((lo < 0 && hi > 0) || (phase === 'freeze' && lo <= 0 && hi >= 0)) Q_melt = m * Lf;
  if (lo < 100 && hi > 0) Q_liq = m * cW * (Math.min(hi, 100) - Math.max(lo, 0));
  if ((lo < 100 && hi > 100) || (phase === 'boil' && lo <= 100 && hi >= 100)) Q_boil = m * Lv;
  if (hi > 100) Q_stm = m * cS * (hi - Math.max(lo, 100));
  const Qtot = dir * (Q_ice + Q_melt + Q_liq + Q_boil + Q_stm);
  const Qdot = P * cop;
  const time = Math.abs(Qtot) / Qdot;
  setOut('calOut', resGrid([
    ['Total Heat Q (|Q|)', `${fmt(Qtot / 1e3, 5)} kJ (${fmt(Math.abs(Qtot) / 1e6, 4)} MJ)`, true],
    [`Heat Rate Q̇ = P·COP (${P}×${cop})`, `${fmt(Qdot, 5)} W`],
    ['Required Time t = |Q| / Q̇', `${fmt(time, 5)} s = ${fmt(time / 60, 4)} min`, true],
    ['Sensible Liquid / Latent Freeze (0°C)', `${fmt(dir * Q_liq / 1e3, 4)} / ${fmt(dir * Q_melt / 1e3, 4)} kJ`],
    ['Ice / Boil (100°C) / Steam', `${fmt(dir * Q_ice / 1e3, 3)} / ${fmt(dir * Q_boil / 1e3, 3)} / ${fmt(dir * Q_stm / 1e3, 3)} kJ`]
  ]), 'ok');
}
function preset2025Q10() {
  $('calM').value = '1'; $('calT1').value = '20'; $('calT2').value = '0';
  $('calPhase').value = 'freeze'; $('calP').value = '150'; $('calCop').value = '2.50';
  calcWaterHeating();
}

function calcExpansion() {
  const L0 = num('expL0'), a = num('expA'), dT = num('expDT');
  const dL = a * L0 * dT, dA = 2 * a * L0 * dT, dV = 3 * a * L0 * dT;
  setOut('expOut', resGrid([
    ['Linear ΔL (L_f)', `${fmt(dL)} (${fmt(L0 + dL, 6)})`, true],
    ['Area ΔA (if A₀=input)', `${fmt(dA)} (+${fmt(2 * a * dT * 100, 3)}%)`],
    ['Volume ΔV (β=3α)', `${fmt(dV)} (+${fmt(3 * a * dT * 100, 3)}%)`]
  ]), 'ok');
}

function calcHeatTransfer() {
  const A = num('htA'), Th = num('htTh'), Tc = num('htTc'), k = num('htK'), d = num('htD'), e = num('htE');
  const Pcond = k * A * (Th - Tc) / d;
  const Prad = A * e * PHYS.sigma * Math.pow(Th, 4);
  const PradNet = A * e * PHYS.sigma * (Math.pow(Th, 4) - Math.pow(Tc, 4));
  const items = [
    ['Single-Layer Conduction k₁AΔT/d₁', `${fmt(Pcond)} W`, true],
    ['Emitted Radiation AeσT_h⁴', `${fmt(Prad)} W`],
    ['Net Radiation Aeσ(T_h⁴−T_c⁴)', `${fmt(PradNet)} W`, true]
  ];
  const k2raw = ($('htK2')?.value || '').trim();
  if (k2raw) {
    const parts = k2raw.split(/[,\s]+/).map(Number);
    if (parts.length >= 2 && isNum(parts[0]) && isNum(parts[1]) && parts[0] > 0 && parts[1] > 0) {
      const [k2, d2] = parts;
      const R1 = d / (k * A), R2 = d2 / (k2 * A);
      const Pser = (Th - Tc) / (R1 + R2);
      const Tj = Th - Pser * R1;
      items.push(['Series 2-Layer Heat Flow P_series', `${fmt(Pser, 5)} W (R_th = ${fmt(R1 + R2, 4)} K/W)`, true]);
      items.push(['Junction Temperature T_junction', `${fmt(Tj, 5)} K (${fmt(Tj - 273.15, 4)} °C)`, true]);
    }
  }
  setOut('htOut', resGrid(items), 'ok');
}

