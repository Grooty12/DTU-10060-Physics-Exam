// ---------- 4. 2D ANGULAR MOMENTUM SKETCHPAD ----------
let dgAngPending = null;
function drawDgAng() {
  const pc = prepCanvas('dgAngCanvas', 540, 370);
  if (!pc) return;
  const { c, ctx, w, h, col } = pc;
  const pts = $('dgAngList').value.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const p = l.split(/[,\s]+/).filter(Boolean);
    return p.length >= 6 ? { lbl: p[0], m: +p[1], x: +p[2], y: +p[3], vx: +p[4], vy: +p[5] } : null;
  }).filter(p => p && [p.m, p.x, p.y, p.vx, p.vy].every(isNum));

  const maxC = Math.max(1.5, ...pts.flatMap(p => [Math.abs(p.x), Math.abs(p.y)]));
  const lim = Math.ceil((maxC + 0.5) * 2) / 2;
  const xf = drawGrid2D(ctx, w, h, lim, col);
  c._xform = xf;

  ctx.strokeStyle = col.ink; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(xf.cx - 6, xf.cy); ctx.lineTo(xf.cx + 6, xf.cy); ctx.moveTo(xf.cx, xf.cy - 6); ctx.lineTo(xf.cx, xf.cy + 6); ctx.stroke();

  if (dgAngPending) {
    const px = xf.sx(dgAngPending.x), py = xf.sy(dgAngPending.y);
    ctx.strokeStyle = col.warn; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  }

  const res = pts.map(p => {
    const Lz = p.m * (p.x * p.vy - p.y * p.vx);
    const L = Math.abs(Lz);
    const px = xf.sx(p.x), py = xf.sy(p.y);
    ctx.save(); ctx.strokeStyle = col.axis; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(xf.cx, xf.cy); ctx.lineTo(px, py); ctx.stroke(); ctx.restore();
    ctx.fillStyle = col.accent; ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
    drawVecArrow(ctx, px, py, px + p.vx * 22, py - p.vy * 22, col.err, 2.5, false, 8);
    ctx.fillStyle = col.ink; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(`${p.lbl} (|L|=${fmt(L, 3)})`, px + 8, py - 8);
    return { ...p, Lz, L };
  });

  if (!res.length) { setOut('dgAngOut', 'Click the grid or press a preset to add particles.', 'warn'); return; }
  const sorted = [...res].sort((a, b) => a.L - b.L);
  const rankStr = sorted.map((p, i) => (i > 0 ? (Math.abs(p.L - sorted[i - 1].L) < 1e-3 ? ' = ' : ' < ') : '') + `L_${p.lbl}`).join('');
  const ineqs = [];
  for (let i = 0; i < res.length; i++) {
    for (let j = i + 1; j < res.length; j++) {
      const a = res[i], b = res[j];
      if (Math.abs(a.L - b.L) < 1e-3) ineqs.push(`L_${a.lbl} = L_${b.lbl}`);
      else if (a.L < b.L) ineqs.push(`L_${a.lbl} < L_${b.lbl}`);
      else ineqs.push(`L_${a.lbl} > L_${b.lbl}`);
    }
  }
  const rows = res.map(p => `<tr class="mono"><td><strong>${p.lbl}</strong></td><td>(${fmt(p.x, 2)}, ${fmt(p.y, 2)})</td><td>(${fmt(p.vx, 2)}, ${fmt(p.vy, 2)})</td><td><strong>${fmt(p.L, 4)}</strong></td><td>${Math.abs(p.Lz) < 1e-3 ? '0' : p.Lz > 0 ? '⊙ CCW (+z)' : '⊗ CW (−z)'}</td></tr>`).join('');
  setOut('dgAngOut', `<div class="callout ok" style="margin:0 0 8px;padding:7px 10px;font-size:12.5px"><strong>Sorted Order:</strong> <code>${rankStr}</code><br><strong>ALL True Pairwise Inequalities (${ineqs.length}):</strong> <code>${ineqs.join(' • ')}</code></div><div class="tbl-wrap"><table class="data-tbl"><thead><tr><th>P</th><th>r (x,y)</th><th>v (vx,vy)</th><th>|L|</th><th>Dir</th></tr></thead><tbody>${rows}</tbody></table></div>`, 'ok');
}
function presetDgAng2024Q10() {
  $('dgAngList').value = 'A, 1, -1, 1, 0, 1\nB, 1, 1, 1, 2, 0\nC, 1, -1, -1, -1.4142, -1.4142\nD, 1, 1, -1, 1.4142, 1.4142';
  dgAngPending = null; drawDgAng();
}

