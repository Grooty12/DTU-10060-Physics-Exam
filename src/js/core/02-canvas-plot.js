// ---------- CANVAS PLOTTING UTILITY ----------
function getCanvasColors() {
  const cs = getComputedStyle(document.documentElement);
  return {
    bg: cs.getPropertyValue('--canvas-bg').trim() || '#ffffff',
    grid: cs.getPropertyValue('--canvas-grid').trim() || '#e2e8f0',
    axis: cs.getPropertyValue('--canvas-axis').trim() || '#475569',
    ink: cs.getPropertyValue('--ink').trim() || '#0f172a',
    accent: cs.getPropertyValue('--accent').trim() || '#1d4ed8',
    ok: cs.getPropertyValue('--ok').trim() || '#047857',
    warn: cs.getPropertyValue('--warn').trim() || '#b45309',
    err: cs.getPropertyValue('--err').trim() || '#b91c1c'
  };
}

function drawPlot(canvasId, series, opts = {}) {
  const c = $(canvasId);
  if (!c) return;
  const dpr = window.devicePixelRatio || 1;
  const w = c.clientWidth || 520;
  const h = c.clientHeight || 230;
  c.width = Math.round(w * dpr);
  c.height = Math.round(h * dpr);
  const ctx = c.getContext('2d');
  ctx.scale(dpr, dpr);
  const col = getCanvasColors();

  ctx.fillStyle = col.bg;
  ctx.fillRect(0, 0, w, h);

  let xs = [], ys = [];
  series.forEach(s => {
    s.pts.forEach(p => {
      if (Number.isFinite(p[0]) && Number.isFinite(p[1])) { xs.push(p[0]); ys.push(p[1]); }
    });
  });
  if (!xs.length) return;
  let xmin = opts.xmin ?? Math.min(...xs), xmax = opts.xmax ?? Math.max(...xs);
  let ymin = opts.ymin ?? Math.min(...ys), ymax = opts.ymax ?? Math.max(...ys);
  if (xmax === xmin) { xmin -= 1; xmax += 1; }
  if (ymax === ymin) { ymin -= 1; ymax += 1; }
  const ypad = (ymax - ymin) * 0.1;
  ymin -= ypad; ymax += ypad;
  const xpad = (xmax - xmin) * 0.05;
  if (opts.xpad !== false) { xmin -= xpad; xmax += xpad; }

  const padL = 52, padR = 16, padT = 22, padB = 32;
  const pw = w - padL - padR, ph = h - padT - padB;
  const sx = x => padL + (x - xmin) / (xmax - xmin) * pw;
  const sy = y => padT + ph - (y - ymin) / (ymax - ymin) * ph;

  // Grid lines
  ctx.strokeStyle = col.grid; ctx.lineWidth = 1;
  ctx.font = '11px ui-monospace, Menlo, monospace';
  ctx.fillStyle = col.axis;
  for (let i = 0; i <= 4; i++) {
    const gx = xmin + (xmax - xmin) * i / 4;
    const px = sx(gx);
    ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, padT + ph); ctx.stroke();
    ctx.textAlign = 'center'; ctx.fillText(fmt(gx, 3), px, h - 14);
    const gy = ymin + (ymax - ymin) * i / 4;
    const py = sy(gy);
    ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(padL + pw, py); ctx.stroke();
    ctx.textAlign = 'right'; ctx.fillText(fmt(gy, 3), padL - 6, py + 4);
  }

  // Zero axes
  ctx.strokeStyle = col.axis; ctx.lineWidth = 1.2;
  if (ymin <= 0 && ymax >= 0) {
    ctx.beginPath(); ctx.moveTo(padL, sy(0)); ctx.lineTo(padL + pw, sy(0)); ctx.stroke();
  }
  if (xmin <= 0 && xmax >= 0) {
    ctx.beginPath(); ctx.moveTo(sx(0), padT); ctx.lineTo(sx(0), padT + ph); ctx.stroke();
  }

  // Axis labels
  ctx.fillStyle = col.ink; ctx.font = 'bold 11.5px -apple-system, sans-serif';
  if (opts.xlabel) { ctx.textAlign = 'center'; ctx.fillText(opts.xlabel, padL + pw / 2, h - 2); }
  if (opts.ylabel) { ctx.textAlign = 'left'; ctx.fillText(opts.ylabel, 6, 14); }

  const palette = [col.accent, col.ok, col.warn, col.err];
  series.forEach((s, idx) => {
    const sc = s.color || palette[idx % palette.length];
    ctx.strokeStyle = sc; ctx.lineWidth = s.width || 2.2;
    ctx.setLineDash(s.dashed ? [5, 4] : []);
    ctx.beginPath();
    s.pts.forEach((p, i) => {
      const px = sx(p[0]), py = sy(p[1]);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    if (s.fillZero && s.pts.length > 1) {
      ctx.save();
      ctx.lineTo(sx(s.pts[s.pts.length - 1][0]), sy(0));
      ctx.lineTo(sx(s.pts[0][0]), sy(0));
      ctx.closePath();
      ctx.fillStyle = sc + '22';
      ctx.fill();
      ctx.restore();
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Optional arrows on segments (for straight polygon pV cycles)
    const drawArrowAt = (x1, y1, x2, y2) => {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      const ang = Math.atan2(y2 - y1, x2 - x1);
      if (!Number.isFinite(ang)) return;
      ctx.fillStyle = sc;
      ctx.beginPath();
      ctx.moveTo(mx + 7 * Math.cos(ang), my + 7 * Math.sin(ang));
      ctx.lineTo(mx - 6 * Math.cos(ang - 0.5), my - 6 * Math.sin(ang - 0.5));
      ctx.lineTo(mx - 6 * Math.cos(ang + 0.5), my - 6 * Math.sin(ang + 0.5));
      ctx.closePath(); ctx.fill();
    };
    if (s.arrows) {
      for (let i = 0; i < s.pts.length - 1; i++) {
        drawArrowAt(sx(s.pts[i][0]), sy(s.pts[i][1]), sx(s.pts[i + 1][0]), sy(s.pts[i + 1][1]));
      }
    } else if (s.midArrow && s.pts.length >= 2) {
      const m = Math.max(0, Math.min(s.pts.length - 2, Math.floor((s.pts.length - 1) / 2)));
      drawArrowAt(sx(s.pts[m][0]), sy(s.pts[m][1]), sx(s.pts[m + 1][0]), sy(s.pts[m + 1][1]));
    }
    if (s.labels) {
      ctx.fillStyle = col.ink; ctx.font = 'bold 12px sans-serif';
      s.labels.forEach(([x, y, txt]) => {
        const px = sx(x), py = sy(y);
        ctx.beginPath(); ctx.arc(px, py, 3.8, 0, Math.PI * 2); ctx.fill();
        const nearRight = px > w - 85;
        ctx.textAlign = nearRight ? 'right' : 'left';
        ctx.fillText(txt, nearRight ? px - 7 : px + 7, py < padT + 16 ? py + 14 : py - 6);
      });
    }
  });

  // Legend (right-aligned so it never overlaps top-left ylabel)
  if (series.some(s => s.name)) {
    ctx.font = '11px sans-serif'; ctx.textAlign = 'left';
    let rx = w - padR;
    for (let idx = series.length - 1; idx >= 0; idx--) {
      const s = series[idx];
      if (!s.name) continue;
      const tw = ctx.measureText(s.name).width;
      rx -= (tw + 16);
      ctx.fillStyle = s.color || palette[idx % palette.length];
      ctx.fillRect(rx, 7, 10, 8);
      ctx.fillStyle = col.ink;
      ctx.fillText(s.name, rx + 14, 15);
      rx -= 12;
    }
  }
}

