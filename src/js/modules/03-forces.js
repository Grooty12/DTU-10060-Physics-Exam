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
  if ($('pulElevOpts')) $('pulElevOpts').style.display = type === 'elevator' ? '' : 'none';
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
    // Sign of a (+ = up) from direction of travel and speeding up / slowing down:
    // speeding up ⇒ a along v; slowing down ⇒ a opposite v.
    const dir = $('pulElevDir').value, sense = $('pulElevSense').value;
    const aMag = Math.abs(p3);
    const vSign = dir === 'up' ? 1 : -1;
    const a = sense === 'const' ? 0 : (sense === 'speed' ? vSign : -vSign) * aMag;
    if (!isNum(m1) || !isNum(m2) || m1 < 0 || m2 < 0) { setOut('pulOut', 'Enter non-negative masses M_cab and m_person.', 'err'); return; }
    const T1 = (m1 + m2) * (g + a), T2 = (m1 + 2 * m2) * (g + a), N = m2 * (g + a);
    const aDir = a > 0 ? 'upward' : a < 0 ? 'downward' : 'zero';
    const rows = [
      ['Acceleration a (+ up)', `${fmt(a)} m/s² (${aDir}${p3 < 0 ? '; |a| used' : ''})`],
      ['Cable tension T = (M + m)(g + a)', `${fmt(T1)} N`, true],
      ['Normal force on person = m(g + a)', `${fmt(N)} N (scale reads ${fmt(N / g, 4)} kg)`],
      ['Tension w/ 2 people T₂', `${fmt(T2)} N`],
      ['Difference T₂ − T₁ = m(g + a) (Q6!)', `${fmt(T2 - T1)} N`],
      ['g used', `${fmt(g, 6)} m/s²`]
    ];
    if (g + a < 0) rows.unshift(['⚠ Non-physical', 'Downward a > g: the cable would have to push (slack cable ⇒ free fall).']);
    setOut('pulOut', resGrid(rows), g + a < 0 ? 'err' : 'ok');
  }
}
function presetElevatorSlowUp() {
  // 400 kg cab + 100 kg person, moving up but slowing at 2 m/s², g = 10 m/s²
  $('globalG').value = 'custom'; $('globalGCustom').value = '10';
  $('pulType').value = 'elevator';
  $('pulM1').value = '400'; $('pulM2').value = '100'; $('pulMu').value = '2';
  $('pulElevDir').value = 'up'; $('pulElevSense').value = 'slow';
  updateGravity();   // refreshes badge + all g-dependent solvers (incl. calcPulley)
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

