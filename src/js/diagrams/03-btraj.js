// ---------- 3. CHARGED PARTICLE TRAJECTORY IN 1- OR 2-REGION B-FIELDS ----------
function drawDgBtraj() {
  const pc = prepCanvas('dgBtCanvas', 540, 370);
  if (!pc) return;
  const { ctx, w, h, col } = pc;
  const know = $('dgBtKnow').value;
  const c1 = $('dgBtC1').value, c2 = $('dgBtC2').value, rad = $('dgBtRad').value;
  const bend1 = (c1 === 'left' || c1 === 'spiral_in_left' || c1 === 'ccw_circle') ? 1 : -1;
  let qSign = 0, b1Sign = 0;
  if (know === 'B1_in') { b1Sign = -1; qSign = bend1; }
  else if (know === 'B1_out') { b1Sign = +1; qSign = -bend1; }
  else if (know === 'q_pos') { qSign = +1; b1Sign = -bend1; }
  else { qSign = -1; b1Sign = bend1; }

  let b2Sign = 0;
  if (c2 !== 'none') b2Sign = -(c2 === 'left' ? 1 : -1) * qSign;

  const splitY = h * 0.48, hasR2 = c2 !== 'none';
  ctx.fillStyle = b1Sign > 0 ? 'rgba(16,185,129,0.08)' : 'rgba(59,130,246,0.08)';
  ctx.fillRect(14, hasR2 ? splitY : 14, w - 28, hasR2 ? h - splitY - 14 : h - 28);
  if (hasR2) {
    ctx.fillStyle = b2Sign > 0 ? 'rgba(16,185,129,0.08)' : 'rgba(59,130,246,0.08)';
    ctx.fillRect(14, 14, w - 28, splitY - 14);
    ctx.strokeStyle = col.axis; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(14, splitY); ctx.lineTo(w - 14, splitY); ctx.stroke();
    ctx.setLineDash([]);
  }
  const drawSymbols = (y0, y1, sym) => {
    for (let x = 44; x < w - 30; x += 62) {
      for (let y = y0 + 28; y < y1 - 14; y += 54) drawFieldSymbol(ctx, x, y, sym, col.axis, 7.5);
    }
  };
  drawSymbols(hasR2 ? splitY : 14, h - 14, b1Sign > 0 ? 'out' : 'in');
  if (hasR2) drawSymbols(14, splitY, b2Sign > 0 ? 'out' : 'in');

  ctx.fillStyle = col.ink; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(`Region 1: B₁ ${b1Sign > 0 ? '⊙ OUT' : '⊗ INTO'}`, 24, (hasR2 ? splitY : 14) + 22);
  if (hasR2) ctx.fillText(`Region 2: B₂ ${b2Sign > 0 ? '⊙ OUT' : '⊗ INTO'}`, 24, 34);

  const cx = w / 2;
  ctx.strokeStyle = col.err; ctx.lineWidth = 3.0; ctx.beginPath();
  if (c1 === 'spiral_in_right' || c1 === 'spiral_in_left') {
    const dir = c1 === 'spiral_in_right' ? 1 : -1;
    for (let i = 0; i <= 180; i++) {
      const th = i * 0.085, r = Math.max(8, 120 * Math.exp(-th * 0.14));
      const x = cx + dir * (120 - r * Math.cos(th)), y = h / 2 + 40 - r * Math.sin(th);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    drawVecArrow(ctx, cx, h - 40, cx, h - 95, col.accent, 2.5, false, 8);
  } else if (c1 === 'ccw_circle') {
    ctx.arc(cx, h / 2, 92, 0, Math.PI * 2); ctx.stroke();
    drawVecArrow(ctx, cx + 92, h / 2 + 12, cx + 92, h / 2 - 34, col.accent, 2.5, false, 8);
    drawVecArrow(ctx, cx + 92, h / 2, cx + 44, h / 2, col.ok, 2.3, false, 8);
  } else {
    const r2 = rad === 'r2_lt_r1' ? 50 : rad === 'r2_gt_r1' ? 132 : 96;
    const s1 = bend1 > 0 ? -1 : 1, startY = h - 34, midX = cx + s1 * 48, midY = hasR2 ? splitY : 44;
    ctx.moveTo(cx, startY);
    ctx.quadraticCurveTo(cx, (startY + midY) / 2, midX, midY);
    if (hasR2) {
      const s2 = c2 === 'left' ? -1 : 1;
      ctx.quadraticCurveTo(midX + s2 * r2 * 0.05, Math.max(26, midY - r2 * 1.15), midX + s2 * r2 * 0.85, Math.max(26, midY - r2 * 1.15));
    }
    ctx.stroke();
    drawVecArrow(ctx, cx, startY, cx, startY - 46, col.accent, 2.6, false, 9);
  }

  const cmpB = rad === 'r2_lt_r1' ? '|B₁| < |B₂|  (tighter radius = stronger B!)' : rad === 'r2_gt_r1' ? '|B₁| > |B₂|' : '|B₁| = |B₂|';
  const items = [
    ['Deduced Charge Sign q', qSign > 0 ? 'POSITIVE (q > 0)' : 'NEGATIVE (q < 0 / e⁻)', true],
    ['Region 1 Field B₁', b1Sign > 0 ? 'OUT of plane (⊙, +z)' : 'INTO plane (⊗, −z)', true]
  ];
  if (hasR2) {
    items.push(['Region 2 Field B₂', b2Sign > 0 ? 'OUT of plane (⊙, +z)' : 'INTO plane (⊗, −z)', true]);
    items.push(['Field Strength Comparison', cmpB, true]);
  }
  if (c1.startsWith('spiral_in')) items.push(['Time-Varying |B(t)|', 'INCREASING with time (r = mv/(qB) shrinks!)', true]);
  setOut('dgBtOut', resGrid(items), 'ok');
  calcBBox();
}
function calcBBox() {
  const m = num('dgBoxM') * PHYS.u, v = num('dgBoxV'), B = num('dgBoxB');
  const wh = $('dgBoxWH').value.split(/[,\s]+/).filter(Boolean).map(Number);
  if (![m, v, B].every(isNum) || B <= 0 || wh.length < 2) return;
  const r = m * v / (PHYS.e * B);
  const [W, H] = wh.map(x => x * 1e-2);
  const verdict = r * 2 <= H && r <= W ? 'Turns back to entry edge!' : (W < r ? `Exits far side (W=${fmt(W * 100, 2)} cm < r=${fmt(r * 100, 2)} cm)!` : 'Curves sharply inside box');
  setOut('dgBoxOut', resGrid([['Cyclotron Radius r', `${fmt(r * 100, 4)} cm (${fmt(r, 4)} m)`, true], ['Box Outcome', verdict]]), 'ok');
}
function presetDgBt2025Q21() {
  $('dgBtV').value = 'up'; $('dgBtKnow').value = 'B1_in'; $('dgBtC1').value = 'left';
  $('dgBtC2').value = 'right'; $('dgBtRad').value = 'r2_lt_r1'; drawDgBtraj();
}
function presetDgBt2024Q25() {
  $('dgBtV').value = 'up'; $('dgBtKnow').value = 'q_neg'; $('dgBtC1').value = 'spiral_in_right';
  $('dgBtC2').value = 'none'; drawDgBtraj();
}
function presetDgBt2024Q21() {
  $('dgBtV').value = 'up'; $('dgBtKnow').value = 'q_neg'; $('dgBtC1').value = 'ccw_circle';
  $('dgBtC2').value = 'none'; drawDgBtraj();
}
function presetDgBtTrainQ20() {
  $('dgBtV').value = 'right'; $('dgBtKnow').value = 'q_neg'; $('dgBtC1').value = 'right';
  $('dgBtC2').value = 'none';
  $('dgBoxM').value = '35.45'; $('dgBoxV').value = '2.76e4'; $('dgBoxB').value = '1.0'; $('dgBoxWH').value = '5, 10';
  drawDgBtraj();
}

