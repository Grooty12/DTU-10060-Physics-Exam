// ---------- MODULE 03: FORCES ----------
function calcIncline() {
  const m = num('incM'), ang = num('incAng'), mus = num('incMus'), muk = num('incMuk'), Fapp = num('incF') || 0, g = PHYS.g;
  const rad = ang * Math.PI / 180;
  const N = m * g * Math.cos(rad);
  const Fg_par = m * g * Math.sin(rad); // downhill
  const fsMax = mus * N, fk = muk * N;
  const FnetNoFric = Fapp - Fg_par; // positive = uphill
  let status, a;
  if (Math.abs(FnetNoFric) <= fsMax) {
    status = `STAYS AT REST (static f_s = ${fmt(-FnetNoFric)} N ≤ ${fmt(fsMax)} N)`;
    a = 0;
  } else if (FnetNoFric > 0) {
    a = (FnetNoFric - fk) / m;
    status = `SLIDES UPHILL (a = +${fmt(a)} m/s²)`;
  } else {
    a = (FnetNoFric + fk) / m;
    status = `SLIDES DOWNHILL (a = ${fmt(a)} m/s²)`;
  }
  setOut('incOut', resGrid([
    ['Normal Force N', `${fmt(N)} N`],
    ['Gravity along slope mg·sinθ', `${fmt(Fg_par)} N`],
    ['Max Static f_s,max / Kinetic f_k', `${fmt(fsMax)} / ${fmt(fk)} N`],
    ['State & Acceleration (+ uphill)', status, true],
    ['Critical slip angle atan(μ_s)', `${fmt(Math.atan(mus) * 180 / Math.PI)}°`]
  ]), 'ok');
}

function calcPulley() {
  const type = $('pulType').value, m1 = num('pulM1'), m2 = num('pulM2'), p3 = num('pulMu') || 0, g = PHYS.g;
  if (type === 'table') {
    const fk = p3 * m1 * g;
    const a_away = -(m2 * g + fk) / (m1 + m2);
    const a_toward = -(m2 * g - fk) / (m1 + m2);
    const T_toward = m2 * (g + a_toward); // wait a_toward is negative (toward left pulley = down for m2)
    const T_down = m2 * (g - Math.abs(a_toward));
    setOut('pulOut', resGrid([
      ['Moving AWAY from pulley (Q5 t<t_stop)', `a = ${fmt(a_away)} m/s² (friction + tension same dir!)`, true],
      ['Moving TOWARD pulley (Q5 t>t_stop)', m2 * g > fk ? `a = ${fmt(a_toward)} m/s² (smaller |a|!)` : 'Stops (m₂g ≤ μ_k m₁g)', true],
      ['Tension T (moving toward pulley)', `${fmt(T_down)} N`],
      ['Frictionless table (μ_k=0)', `a = ${fmt(m2 * g / (m1 + m2))} m/s²`]
    ]), 'ok');
  } else if (type === 'atwood') {
    const a = (m2 - m1) * g / (m1 + m2);
    const T = 2 * m1 * m2 * g / (m1 + m2);
    setOut('pulOut', resGrid([
      ['Acceleration a (+ toward m₂)', `${fmt(a)} m/s²`, true],
      ['String Tension T', `${fmt(T)} N`, true]
    ]), 'ok');
  } else {
    const T1 = (m1 + m2) * (g + p3), T2 = (m1 + 2 * m2) * (g + p3);
    setOut('pulOut', resGrid([
      ['Tension w/ 1 person T₁', `${fmt(T1)} N`],
      ['Tension w/ 2 people T₂', `${fmt(T2)} N`],
      ['Difference T₂ − T₁ = m(g + a) (Q6!)', `${fmt(T2 - T1)} N`, true]
    ]), 'ok');
  }
}

function calcDrag() {
  const m = num('drgM'), rho = num('drgRho'), Cd = num('drgCd'), A = num('drgA'), ang = num('drgAng'), v = num('drgV'), g = PHYS.g;
  const D = 0.5 * rho * Cd * A;
  const Fd = D * v * v;
  const Fdrive = m * g * Math.sin(ang * Math.PI / 180);
  const vt = Math.sqrt(Fdrive / D);
  setOut('drgOut', resGrid([
    ['Drag Coefficient D = ½ρC_D A', `${fmt(D)} kg/m`],
    [`Drag Force at v=${v} m/s`, `${fmt(Fd)} N`],
    ['Terminal Speed v_t', `${fmt(vt)} m/s (${fmt(vt * 3.6)} km/h)`, true],
    ['Net Accel at v', `${fmt((Fdrive - Fd) / m)} m/s²`]
  ]), 'ok');
}

function calcConical() {
  const L = num('conL'), ang = num('conAng'), m = num('conM'), mu = num('conMu'), g = PHYS.g;
  const rad = ang * Math.PI / 180;
  const R = L * Math.sin(rad);
  const T = m * g / Math.cos(rad);
  const omega = Math.sqrt(g / (L * Math.cos(rad)));
  const v = omega * R;
  const period = 2 * Math.PI / omega;
  const vRotorMin = Math.sqrt(g * L / mu);
  setOut('conOut', resGrid([
    ['Conical Orbit Radius R = L·sinθ', `${fmt(R)} m`],
    ['String Tension T = mg/cosθ', `${fmt(T)} N`],
    ['Angular Speed ω / Period', `${fmt(omega)} rad/s | ${fmt(period)} s`, true],
    ['Tangential Speed v', `${fmt(v)} m/s`],
    ['Rotor Wall v_min = √(gR/μ_s)', `${fmt(vRotorMin)} m/s`, true]
  ]), 'ok');
}

function calcSpring() {
  const k1 = num('sprK1'), k2 = num('sprK2'), x1 = num('sprX1') || 0, x2 = num('sprX2') || 0;
  const F_twoEnd = k1 * (x1 + x2);
  const kPar = k1 + (isNum(k2) ? k2 : 0);
  const kSer = isNum(k2) && k2 > 0 ? (k1 * k2) / (k1 + k2) : k1;
  setOut('sprOut', resGrid([
    ['Two-End Stretch Force k₁(Δx_A+Δx_B) (Q7!)', `${fmt(F_twoEnd)} N on BOTH ends`, true],
    ['Stored Energy ½k₁(Δx_A+Δx_B)²', `${fmt(0.5 * k1 * (x1 + x2) ** 2)} J`],
    ['Parallel k_eq = k₁ + k₂', `${fmt(kPar)} N/m`],
    ['Series k_eq = k₁k₂/(k₁+k₂)', `${fmt(kSer)} N/m`]
  ]), 'ok');
}

