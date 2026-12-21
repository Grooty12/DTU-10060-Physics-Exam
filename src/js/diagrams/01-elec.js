// ---------- 1. 2D ELECTROSTATICS CHARGE & MULTI-PROBE SKETCHPAD ----------
function parseDgElec() {
  const charges = $('dgElecList').value.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const p = l.split(/[,\s]+/).filter(Boolean).map(Number);
    return p.length >= 3 && p.every(isNum) ? { q: p[0], x: p[1], y: p[2] } : null;
  }).filter(Boolean);
  const probes = $('dgElecProbes').value.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const p = l.split(/[,\s]+/).filter(Boolean);
    return p.length >= 3 && isNum(+p[1]) && isNum(+p[2]) ? { lbl: p[0], x: +p[1], y: +p[2] } : null;
  }).filter(Boolean);
  return { charges, probes };
}

function drawDgElec() {
  const pc = prepCanvas('dgElecCanvas', 540, 370);
  if (!pc) return;
  const { c, ctx, w, h, col } = pc;
  const { charges, probes } = parseDgElec();
  const q0 = parseFloat($('dgElecTestQ').value || '-1');
  const maxC = Math.max(1.5, ...charges.flatMap(ch => [Math.abs(ch.x), Math.abs(ch.y)]), ...probes.flatMap(p => [Math.abs(p.x), Math.abs(p.y)]));
  const lim = Math.ceil((maxC + 0.35) * 2) / 2;
  const xf = drawGrid2D(ctx, w, h, lim, col);
  c._xform = xf;

  const probeResults = probes.map(pr => {
    let Ex = 0, Ey = 0, V = 0;
    for (const ch of charges) {
      const dx = pr.x - ch.x, dy = pr.y - ch.y;
      const r = Math.hypot(dx, dy);
      if (r < 1e-6) continue;
      const f = ch.q / (r * r * r);
      Ex += f * dx; Ey += f * dy;
      V += ch.q / r;
    }
    if (Math.abs(Ex) < 1e-5) Ex = 0; if (Math.abs(Ey) < 1e-5) Ey = 0;
    const Emag = Math.hypot(Ex, Ey);
    return { ...pr, Ex, Ey, Emag, V, Fx: q0 * Ex, Fy: q0 * Ey };
  });

  charges.forEach(ch => {
    const px = xf.sx(ch.x), py = xf.sy(ch.y);
    ctx.beginPath(); ctx.arc(px, py, 13, 0, Math.PI * 2);
    ctx.fillStyle = ch.q >= 0 ? '#dc2626' : '#2563eb';
    ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 11.5px sans-serif'; ctx.textAlign = 'center';
    const lbl = (ch.q >= 0 ? '+' : '−') + (Math.abs(ch.q) === 1 ? 'q' : fmt(Math.abs(ch.q), 2));
    ctx.fillText(lbl, px, py + 4);
  });

  probeResults.forEach(pr => {
    const px = xf.sx(pr.x), py = xf.sy(pr.y);
    ctx.strokeStyle = col.ink; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(px - 6, py - 6); ctx.lineTo(px + 6, py + 6);
    ctx.moveTo(px + 6, py - 6); ctx.lineTo(px - 6, py + 6); ctx.stroke();
    ctx.fillStyle = col.ink; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(pr.lbl, px + 8, py - 8);
    if (pr.Emag > 1e-5) {
      const u = 46 / pr.Emag;
      drawVecArrow(ctx, px, py, px + pr.Ex * u, py - pr.Ey * u, col.accent, 2.7, false, 9);
      drawVecArrow(ctx, px, py, px - pr.Ex * u * 0.78, py + pr.Ey * u * 0.78, col.warn, 2.0, true, 7);
      const fLen = 38, fAng = Math.atan2(-pr.Fy, pr.Fx);
      drawVecArrow(ctx, px, py, px + fLen * Math.cos(fAng), py + fLen * Math.sin(fAng), col.ok, 2.3, false, 8);
    }
  });

  if (!charges.length || !probeResults.length) {
    setOut('dgElecOut', 'Place at least 1 source charge and 1 probe point ×.', 'warn');
    return;
  }

  let rows = '';
  probeResults.forEach(pr => {
    const eDir = compassLabel(pr.Ex, pr.Ey);
    const gvDir = compassLabel(-pr.Ex, -pr.Ey);
    const vSgn = Math.abs(pr.V) < 1e-5 ? '0' : pr.V > 0 ? '> 0 (+)' : '< 0 (−)';
    const fNegDir = compassLabel(-pr.Ex, -pr.Ey);
    const wNeg = Math.abs(pr.V) < 1e-5 ? 'W<sub>ext</sub> = 0' : (-pr.V > 0 ? 'W<sub>ext</sub> > 0' : 'W<sub>ext</sub> < 0');
    const wPos = Math.abs(pr.V) < 1e-5 ? 'W<sub>ext</sub> = 0' : (pr.V > 0 ? 'W<sub>ext</sub> > 0' : 'W<sub>ext</sub> < 0');
    rows += `<tr class="mono">
      <td><strong>${pr.lbl}</strong></td>
      <td>${fmt(pr.V, 4)} <span class="badge-dir ${pr.V > 1e-5 ? 'ok' : pr.V < -1e-5 ? 'err' : ''}">${vSgn}</span></td>
      <td style="font-family:inherit;font-size:11.5px"><strong>${eDir}</strong><br><span style="color:var(--ink-muted)">|<b>E</b>| = ${fmt(pr.Emag, 3)}</span></td>
      <td style="font-family:inherit;font-size:11.5px"><strong>${gvDir}</strong></td>
      <td style="font-family:inherit;font-size:11.5px">−q<sub>0</sub>: <strong>${fNegDir}</strong>, ${wNeg}<br>+q<sub>0</sub>: <strong>${eDir}</strong>, ${wPos}</td>
    </tr>`;
  });

  let rankHtml = '';
  if (probeResults.length >= 2) {
    const sorted = [...probeResults].sort((a, b) => b.V - a.V);
    const parts = [];
    for (let i = 0; i < sorted.length; i++) {
      if (i > 0) parts.push(Math.abs(sorted[i - 1].V - sorted[i].V) < 1e-4 ? ' = ' : ' > ');
      parts.push(`V<sub>${sorted[i].lbl}</sub>`);
    }
    rankHtml = `<div class="callout ok" style="margin:6px 0 8px;padding:7px 10px;font-size:12.5px"><strong>Potential Ranking:</strong> <code style="font-size:13px">${parts.join('')}</code></div>`;
  }
  const q0Note = q0 < 0
    ? `At ${probeResults[0].lbl}: <strong>∇U = −F(−q<sub>0</sub>) = ${compassLabel(probeResults[0].Ex, probeResults[0].Ey)}</strong>.`
    : `At ${probeResults[0].lbl}: <strong>∇U = −F(+q<sub>0</sub>) = ${compassLabel(-probeResults[0].Ex, -probeResults[0].Ey)}</strong>.`;
  setOut('dgElecOut', `${rankHtml}<div class="tbl-wrap"><table class="data-tbl"><thead><tr><th>Probe</th><th>V (k·q/a)</th><th>E-field</th><th>∇V (= −E)</th><th>Force &amp; W<sub>ext</sub></th></tr></thead><tbody>${rows}</tbody></table></div><div style="font-size:11.5px;color:var(--ink-2);margin-top:6px">${q0Note} (Zero potential at ∞.)</div>`, 'ok');
}
function presetDgElec2025Q19() {
  $('dgElecList').value = '1, 0, 1\n-1, -0.8660254, -0.5\n-1, 0.8660254, -0.5';
  $('dgElecProbes').value = 'X, 0, 0';
  $('dgElecTestQ').value = '-1';
  drawDgElec();
}
function presetDgElecW2Ex1() {
  $('dgElecList').value = '1, -1, 1\n1, 1, 1\n-1, -1, -1\n-1, 1, -1';
  $('dgElecProbes').value = 'A, -1, 0\nB, 0, 1\nC, 0, 0\nD, 0, -1';
  drawDgElec();
}
function presetDgElecW1Ex1() {
  $('dgElecList').value = '1, -1, 1\n-1, 1, 1\n-1, -1, -1\n1, 1, -1';
  $('dgElecProbes').value = 'X, 1, 0';
  drawDgElec();
}
function presetDgElecW2Ex6() {
  $('dgElecList').value = '-4, 0, 0\n0.5, 1, 0\n2, 0.5, 0.866';
  $('dgElecProbes').value = 'V1, 0.5, 0\nV2, 0.75, 0.433\nV3, 0.25, 0.433';
  drawDgElec();
}
function clearDgElec() { $('dgElecList').value = ''; $('dgElecProbes').value = 'X, 0, 0'; drawDgElec(); }

