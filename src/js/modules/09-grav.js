// ---------- MODULE 09: GRAVITATION & ORBITS ----------
function applyGravPreset() {
  const b = $('grBody').value;
  const map = { earth: [5.9722e24, 6.371e6], sun: [1.9885e30, 6.957e8], moon: [7.342e22, 1.7374e6], mars: [6.417e23, 3.3895e6], jupiter: [1.898e27, 6.9911e7] };
  $('grM').value = map[b][0]; $('grR').value = map[b][1];
  calcGrav();
}
function calcGrav() {
  const M = num('grM'), R = num('grR'), m = num('grSatM'), h = num('grH') || 0;
  const r = R + h;
  const gSurf = PHYS.G * M / (R * R);
  const gAlt = PHYS.G * M / (r * r);
  const Fg = m * gAlt;
  const vEsc = Math.sqrt(2 * PHYS.G * M / R);
  const vOrb = Math.sqrt(PHYS.G * M / r);
  const T = 2 * Math.PI * Math.pow(r, 1.5) / Math.sqrt(PHYS.G * M);
  const U = -PHYS.G * M * m / r, K = 0.5 * m * vOrb * vOrb, Etot = K + U;
  const Rs = 2 * PHYS.G * M / (PHYS.c * PHYS.c);
  setOut('grOut', resGrid([
    ['Surface g / Orbit g(r)', `${fmt(gSurf, 4)} / ${fmt(gAlt, 4)} m/s²`],
    ['Escape Speed v_esc (from R)', `${fmt(vEsc, 5)} m/s (${fmt(vEsc / 1e3, 4)} km/s)`, true],
    ['Circular Orbit Speed v_orb', `${fmt(vOrb, 5)} m/s (${fmt(vOrb / 1e3, 4)} km/s)`, true],
    ['Orbital Period T', `${fmt(T, 5)} s (${fmt(T / 60, 4)} min = ${fmt(T / 3600, 4)} h)`, true],
    ['Gravity Force F_G', `${fmt(Fg, 4)} N`],
    ['K / U / E_tot', `${fmt(K, 3)} / ${fmt(U, 3)} / ${fmt(Etot, 3)} J`],
    ['Schwarzschild Radius R_S', `${fmt(Rs, 4)} m`]
  ]), 'ok');
}

function calcElliptical() {
  const M = num('grM'), rp = num('ellRp'), ra = num('ellRa'), Ttarget = num('ellT');
  const a = 0.5 * (rp + ra);
  const cFoc = 0.5 * (ra - rp);
  const ecc = cFoc / a;
  const vp = Math.sqrt(PHYS.G * M * (2 / rp - 1 / a));
  const va = Math.sqrt(PHYS.G * M * (2 / ra - 1 / a));
  const Tell = 2 * Math.PI * Math.pow(a, 1.5) / Math.sqrt(PHYS.G * M);
  const rFromT = isNum(Ttarget) ? Math.cbrt(PHYS.G * M * Ttarget * Ttarget / (4 * Math.PI * Math.PI)) : NaN;
  setOut('ellOut', resGrid([
    ['Semi-major a / Eccentricity e', `${fmt(a, 4)} m | e = ${fmt(ecc, 4)}`],
    ['Perigee Speed v_p (FASTEST!)', `${fmt(vp, 5)} m/s`, true],
    ['Apogee Speed v_a (SLOWEST)', `${fmt(va, 5)} m/s`],
    ['Speed Ratio v_p / v_a = r_a / r_p', `${fmt(vp / va, 4)}`],
    ['Elliptical Period T', `${fmt(Tell / 3600, 4)} h (${fmt(Tell, 4)} s)`],
    ['Radius for Target T (Kepler 3)', isNum(rFromT) ? `${fmt(rFromT, 5)} m (alt ${fmt((rFromT - num('grR')) / 1e3, 4)} km)` : '—', true]
  ]), 'ok');

  const b = a * Math.sqrt(1 - ecc * ecc);
  const pts = [];
  for (let i = 0; i <= 100; i++) {
    const th = 2 * Math.PI * i / 100;
    pts.push([a * Math.cos(th), b * Math.sin(th)]);
  }
  drawPlot('ellCanvas', [{
    name: 'Elliptical Orbit', pts,
    labels: [[cFoc, 0, 'Occupied Focus (Fastest nearby!)'], [a, 0, 'Perigee'], [-a, 0, 'Apogee']]
  }], { xlabel: 'x (m)', ylabel: 'y (m)' });
}

