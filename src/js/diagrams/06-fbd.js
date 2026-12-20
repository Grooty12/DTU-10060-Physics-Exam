// ---------- 6. INTERACTIVE FBD & 8-ARROW COMPASS ROSE (A–H) ----------
function drawDgFbd() {
  const pc = prepCanvas('dgFbdCanvas', 540, 360);
  if (!pc) return;
  const { ctx, w, h, col } = pc;
  const surf = $('dgFbdSurf').value;
  const thetaDeg = surf === 'horiz' ? 0 : (num('dgFbdAng') || 22);
  const th = thetaDeg * Math.PI / 180;
  const rough = $('dgFbdRough').value === 'rough';
  const ext = $('dgFbdExt').value;
  const mot = $('dgFbdMot').value;

  const slopeAng = surf === 'slope_dl' ? thetaDeg : surf === 'slope_dr' ? -thetaDeg : 0;
  const perpAng = slopeAng + 90;
  const arrows = {
    A: { ang: 90, name: 'Up' },
    B: { ang: surf === 'slope_dr' ? 180 - thetaDeg : slopeAng, name: 'Up-Slope' },
    C: { ang: 0, name: 'Right' },
    D: { ang: perpAng - 180, name: 'Down-Perp' },
    E: { ang: -90, name: 'Down (Weight mg)' },
    F: { ang: surf === 'slope_dr' ? -thetaDeg : slopeAng + 180, name: 'Down-Slope' },
    G: { ang: 180, name: 'Left' },
    H: { ang: perpAng, name: 'Up-Perp (Normal N)' }
  };

  const included = { E: 'Weight mg (always vertically down)' };
  included[surf === 'horiz' ? 'A' : 'H'] = 'Normal force N (⊥ surface, pushing away)';
  if (ext === 'left') included.G = 'External force F_ext (← left)';
  else if (ext === 'right') included.C = 'External force F_ext (→ right)';
  else if (ext === 'upslope') included.B = 'External force F_ext (up-slope)';
  else if (ext === 'downslope') included.F = 'External force F_ext (down-slope)';

  if (rough) {
    if (mot === 'down' || mot === 'rest') included[surf === 'horiz' ? 'C' : 'B'] = (mot === 'rest' ? 'Static friction f_s' : 'Kinetic friction f_k') + ' (opposes sliding down/left)';
    else if (mot === 'up') included[surf === 'horiz' ? 'G' : 'F'] = 'Kinetic friction f_k (opposes sliding up/right)';
    else if (mot === 'roll_down') included.G = 'Kinetic friction f_k (← left, opposes sliding right & creates CW spin!)';
  }

  const lx = w * 0.27, ly = h * 0.54;
  ctx.save();
  ctx.strokeStyle = col.accent; ctx.lineWidth = 2.5;
  if (surf === 'horiz') {
    ctx.beginPath(); ctx.moveTo(24, ly + 22); ctx.lineTo(w * 0.5, ly + 22); ctx.stroke();
    ctx.fillStyle = col.bg; ctx.strokeStyle = col.ink; ctx.lineWidth = 2;
    ctx.fillRect(lx - 26, ly - 30, 52, 52); ctx.strokeRect(lx - 26, ly - 30, 52, 52);
  } else {
    const dir = surf === 'slope_dl' ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(lx - dir * 105, ly + 52); ctx.lineTo(lx + dir * 105, ly - 35);
    ctx.lineTo(lx + dir * 105, ly + 52); ctx.closePath(); ctx.stroke();
    ctx.translate(lx, ly + 8); ctx.rotate(surf === 'slope_dl' ? -th : th);
    ctx.strokeStyle = col.ink; ctx.lineWidth = 2.2;
    ctx.fillStyle = col.bg; ctx.fillRect(-24, -44, 48, 44); ctx.strokeRect(-24, -44, 48, 44);
  }
  ctx.restore();
  if (ext !== 'none') {
    const eAng = ext === 'left' ? 180 : ext === 'right' ? 0 : ext === 'upslope' ? arrows.B.ang : arrows.F.ang;
    const rad = eAng * Math.PI / 180;
    drawVecArrow(ctx, lx, ly - 24, lx + 56 * Math.cos(rad), ly - 24 - 56 * Math.sin(rad), col.warn, 2.6, false, 8);
  }
  ctx.fillStyle = col.ink; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('Physical Setup', w * 0.27, 26);

  const rx = w * 0.74, ry = h * 0.54, R = 88;
  ctx.fillText('DTU Force Rose (A–H)', rx, 26);
  Object.entries(arrows).forEach(([k, info]) => {
    const rad = info.ang * Math.PI / 180;
    const ex = rx + R * Math.cos(rad), ey = ry - R * Math.sin(rad);
    const on = !!included[k];
    drawVecArrow(ctx, rx, ry, ex, ey, on ? col.ok : col.axis, on ? 3.2 : 1.3, !on, on ? 10 : 6);
    ctx.fillStyle = on ? col.ok : col.axis;
    ctx.font = on ? 'bold 13px sans-serif' : '11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(k, rx + (R + 18) * Math.cos(rad), ry - (R + 18) * Math.sin(rad) + 4);
  });

  const keys = Object.keys(included).sort();
  const listHtml = keys.map(k => `<li><strong>${k}:</strong> ${included[k]}</li>`).join('');
  setOut('dgFbdOut', `<div class="callout ok" style="margin:0 0 8px;padding:7px 10px"><strong>Include Forces:</strong> <span style="font-family:var(--mono);font-size:14px">${keys.join(', ')}</span></div><ul style="margin:4px 0 0 18px;font-size:12.5px;line-height:1.5">${listHtml}</ul><div style="font-size:11.5px;color:var(--ink-muted);margin-top:6px">Trap check: Do NOT include "ma", "centripetal force", or velocity arrows in an FBD!</div>`, 'ok');
}
function presetDgFbd2025Q6() {
  $('dgFbdSurf').value = 'slope_dl'; $('dgFbdAng').value = '22'; $('dgFbdRough').value = 'rough';
  $('dgFbdExt').value = 'left'; $('dgFbdMot').value = 'down'; drawDgFbd();
}
function presetDgFbd2024Q7() {
  $('dgFbdSurf').value = 'slope_dl'; $('dgFbdAng').value = '25'; $('dgFbdRough').value = 'smooth';
  $('dgFbdExt').value = 'upslope'; $('dgFbdMot').value = 'up'; drawDgFbd();
}
function presetDgFbd2025Jun13() {
  $('dgFbdSurf').value = 'horiz'; $('dgFbdRough').value = 'rough';
  $('dgFbdExt').value = 'none'; $('dgFbdMot').value = 'roll_down'; drawDgFbd();
}

