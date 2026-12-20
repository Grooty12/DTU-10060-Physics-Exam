// ---------- 11. E-FIELD LINES & THERMO DEVICE SCHEMATIC VALIDATOR ----------
function drawDgEfield() {
  const pc = prepCanvas('dgEfCanvas', 460, 220);
  if (!pc) return;
  const { ctx, w, h, col } = pc;
  const pat = $('dgEfPat').value, dir = $('dgEfDir').value;
  const cy = h / 2, x0 = 36, x1 = w - 36;
  [-2, -1, 0, 1, 2].forEach(k => {
    const yL = pat === 'conv_r' ? cy + k * 34 : pat === 'div_r' ? cy + k * 14 : cy + k * 24;
    const yR = pat === 'conv_r' ? cy + k * 14 : pat === 'div_r' ? cy + k * 34 : cy + k * 24;
    ctx.strokeStyle = col.warn; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x0, yL); ctx.lineTo(x1, yR); ctx.stroke();
    const xm = (x0 + x1) / 2, ym = (yL + yR) / 2;
    drawVecArrow(ctx, xm - (dir === 'right' ? 10 : -10), ym, xm + (dir === 'right' ? 12 : -12), ym, col.warn, 2.2, false, 7);
  });
  [['A', w * 0.25, cy], ['B', w * 0.75, cy]].forEach(([l, px, py]) => {
    ctx.fillStyle = col.ink; ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(l, px, py - 10);
  });
  const eRank = pat === 'conv_r' ? '|E_B| > |E_A| (lines denser at B!)' : pat === 'div_r' ? '|E_A| > |E_B| (lines denser at A!)' : '|E_A| = |E_B| (uniform spacing)';
  const vRank = dir === 'right' ? 'V_A > V_B (potential drops along E →!)' : 'V_B > V_A (potential drops along E ←!)';
  setOut('dgEfOut', resGrid([['|E| Comparison', eRank, true], ['Potential V Comparison', vRank, true], ['Force on +q / −q', `+q accelerates ${dir.toUpperCase()} • −q accelerates ${dir === 'right' ? 'LEFT' : 'RIGHT'}`]]), 'ok');
}

function drawDgThermo() {
  const pc = prepCanvas('dgThCanvas', 460, 220);
  if (!pc) return;
  const { ctx, w, h, col } = pc;
  const dev = $('dgThDev').value, TH = num('dgThTH'), TC = num('dgThTC');
  let QH = num('dgThQH'), QC = num('dgThQC'), W = num('dgThW');
  if (!isNum(QC) && isNum(QH) && isNum(W)) QC = QH - W;
  const cx = w / 2, cy = h / 2;
  ctx.strokeStyle = col.err; ctx.lineWidth = 2; ctx.strokeRect(cx - 58, 12, 116, 30);
  ctx.strokeStyle = col.accent; ctx.strokeRect(cx - 58, h - 42, 116, 30);
  ctx.strokeStyle = col.ink; ctx.beginPath(); ctx.arc(cx, cy, 26, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = col.ink; ctx.font = 'bold 11.5px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(`Hot T_H = ${TH} K`, cx, 31); ctx.fillText(`Cold T_C = ${TC} K`, cx, h - 23);
  ctx.fillText(dev === 'engine' ? 'ENG' : 'HP/FR', cx, cy + 4);
  if (dev === 'engine') {
    drawVecArrow(ctx, cx, 42, cx, cy - 26, col.err, 2.5, false, 8);
    drawVecArrow(ctx, cx, cy + 26, cx, h - 42, col.accent, 2.5, false, 8);
    drawVecArrow(ctx, cx + 26, cy, cx + 92, cy, col.ok, 2.8, false, 8);
  } else {
    drawVecArrow(ctx, cx, h - 42, cx, cy + 26, col.accent, 2.5, false, 8);
    drawVecArrow(ctx, cx, cy - 26, cx, 42, col.err, 2.5, false, 8);
    drawVecArrow(ctx, cx + 92, cy, cx + 26, cy, col.ok, 2.8, false, 8);
  }
  ctx.textAlign = 'left'; ctx.fillText(`Q_H=${QH}`, cx + 10, 62); ctx.fillText(`Q_C=${QC}`, cx + 10, h - 52); ctx.fillText(`W=${W}`, cx + 96, cy + 4);
  const law1 = Math.abs(QH - (QC + W)) < 1e-3;
  const dSuniv = dev === 'engine' ? (QC / TC - QH / TH) : (QH / TH - QC / TC);
  const ok2 = dSuniv >= -1e-6, rev = Math.abs(dSuniv) < 1e-4;
  const metric = dev === 'engine'
    ? `e = ${fmt(W / QH * 100, 3)}% (Carnot max ${fmt((1 - TC / TH) * 100, 3)}%)`
    : `K_R = ${fmt(QC / W, 3)} (Carnot ${fmt(TC / (TH - TC), 3)}) | K_P = ${fmt(QH / W, 3)}`;
  setOut('dgThOut', resGrid([
    ['1st Law (Q_H = Q_C + W)', law1 ? 'SATISFIED ✓' : `VIOLATED! (${QH} ≠ ${QC}+${W})`, law1],
    ['2nd Law (ΔS_univ ≥ 0)', ok2 ? (rev ? 'REVERSIBLE CARNOT (ΔS=0)' : `POSSIBLE (ΔS=${fmt(dSuniv, 4)} kJ/K)`) : `IMPOSSIBLE! (ΔS=${fmt(dSuniv, 4)} < 0)`, ok2],
    ['Efficiency / COP', metric]
  ]), (law1 && ok2) ? 'ok' : 'err');
}

