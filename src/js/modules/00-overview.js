// ---------- MODULE 00: CONSTANTS, UNIT CONVERTER & SCRATCHPAD ----------
function renderConstants() {
  const tb = document.querySelector('#constantsTable tbody');
  tb.innerHTML = CONST_LIST.map(([name, sym, val, unit]) =>
    `<tr><td>${name}</td><td><button class="pill-btn mono" onclick="copyToScratch('${sym.split(' ')[0]}')">${sym}</button></td><td class="mono">${val}</td><td class="mono">${unit}</td></tr>`
  ).join('');
}
function copyToScratch(sym) {
  openDrawer();
  insScr(sym);
}

const UNIT_DEFS = {
  pressure: { Pa: 1, kPa: 1e3, MPa: 1e6, bar: 1e5, atm: 101325, mmHg: 133.322368 },
  energy: { J: 1, kJ: 1e3, MJ: 1e6, Wh: 3600, kWh: 3.6e6, eV: 1.602176634e-19, keV: 1.602176634e-16, MeV: 1.602176634e-13, cal: 4.184, kcal: 4184 },
  volume: { 'm³': 1, L: 1e-3, mL: 1e-6, 'cm³': 1e-6, 'mm³': 1e-9 },
  speed: { 'm/s': 1, 'km/h': 1 / 3.6, 'cm/s': 0.01, mph: 0.44704, c: 299792458 },
  temp: { K: 'K', '°C': 'C', '°F': 'F' },
  angle: { rad: 1, deg: Math.PI / 180, rev: 2 * Math.PI, 'rad/s': 1, rpm: 2 * Math.PI / 60, 'Hz (rev/s)': 2 * Math.PI },
  length: { m: 1, km: 1e3, cm: 1e-2, mm: 1e-3, 'µm': 1e-6, nm: 1e-9, AU: 1.495978707e11 },
  mass: { kg: 1, g: 1e-3, mg: 1e-6, tonne: 1e3, 'u (amu)': 1.6605390666e-27 }
};

function populateUnits() {
  const cat = $('ucCat').value;
  const keys = Object.keys(UNIT_DEFS[cat]);
  $('ucFrom').innerHTML = keys.map(k => `<option value="${k}">${k}</option>`).join('');
  $('ucTo').innerHTML = keys.map((k, i) => `<option value="${k}"${i === 1 ? ' selected' : ''}>${k}</option>`).join('');
  updateUnitConv();
}
function updateUnitConv() {
  const cat = $('ucCat').value, v = num('ucVal'), f = $('ucFrom').value, t = $('ucTo').value;
  if (!isNum(v)) { $('ucOut').textContent = 'Enter a numeric value'; return; }
  let res;
  if (cat === 'temp') {
    let K = f === 'K' ? v : f === '°C' ? v + 273.15 : (v - 32) * 5 / 9 + 273.15;
    res = t === 'K' ? K : t === '°C' ? K - 273.15 : (K - 273.15) * 9 / 5 + 32;
  } else {
    res = v * UNIT_DEFS[cat][f] / UNIT_DEFS[cat][t];
  }
  $('ucOut').textContent = `${v} ${f}  =  ${fmt(res, 7)} ${t}`;
}

function openDrawer() { $('scratchDrawer').classList.add('open'); $('drawerBackdrop').classList.add('open'); $('scrInput').focus(); }
function closeDrawer() { $('scratchDrawer').classList.remove('open'); $('drawerBackdrop').classList.remove('open'); }
function insScr(tok) { const inp = $('scrInput'); inp.value += tok; inp.focus(); }
function evalScratch() {
  const expr = $('scrInput').value.trim();
  if (!expr) return;
  try {
    const val = evalMath(expr);
    if (!Number.isFinite(val)) throw new Error('Non-finite result');
    lastAns = val;
    const item = document.createElement('div');
    item.className = 'res-item hi';
    item.innerHTML = `<div class="res-label mono">${expr}</div><div class="res-val mono">= ${fmt(val, 8)} <span style="font-size:11px;color:var(--ink-muted)">(${val.toExponential(4)})</span></div>`;
    $('scrHistory').prepend(item);
  } catch (e) {
    const item = document.createElement('div');
    item.className = 'out-box err';
    item.style.marginTop = '0';
    item.textContent = `Error: ${e.message}`;
    $('scrHistory').prepend(item);
  }
}
function clearScratch() { $('scrHistory').innerHTML = ''; }

