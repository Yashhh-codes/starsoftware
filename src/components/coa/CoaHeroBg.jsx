import React, { useRef } from 'react';
import useCanvasLoop from '../../hooks/useCanvasLoop';

// The COA hero's moving background, in lab language: three analysis
// traces (like a chromatograph's) scroll slowly to the left, their peaks
// passing through soft teal "within specification" bands, while faint
// molecule rings drift above. Runs only on screen; still with reduced motion.

const RINGS = 7;

function setup(w, h) {
  return {
    traces: [0.6, 0.73, 0.86].map((y, i) => ({
      base: h * y,
      speed: 26 + i * 9,
      period: Math.max(420, w * 0.42) + i * 70,
      // peaks within one period: [position 0..1, height, width]
      peaks: [[0.12, 0.5, 9], [0.3, 1, 7], [0.38, 0.35, 12], [0.62, 0.75, 8], [0.84, 0.45, 14]],
      amp: h * (0.13 - i * 0.022),
      alpha: 0.5 - i * 0.1,
    })),
    rings: Array.from({ length: RINGS }, (_, i) => ({
      x: w * ((i * 0.149 + 0.05) % 1),
      y: h * (0.08 + ((i * 0.31) % 0.42)),
      r: 14 + (i % 3) * 7,
      vx: 4 + (i % 4) * 2,
      spin: (i % 2 ? 1 : -1) * (0.05 + (i % 3) * 0.03),
    })),
  };
}

function ring(ctx, x, y, r, a) {
  ctx.beginPath();
  for (let k = 0; k <= 6; k += 1) {
    const ang = a + (k * Math.PI) / 3;
    const px = x + r * Math.cos(ang); const py = y + r * Math.sin(ang);
    if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py);
  }
  ctx.stroke();
  for (let k = 0; k < 6; k += 2) { // atoms on alternate corners, with a bond out
    const ang = a + (k * Math.PI) / 3;
    const px = x + r * Math.cos(ang); const py = y + r * Math.sin(ang);
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x + r * 1.6 * Math.cos(ang), y + r * 1.6 * Math.sin(ang)); ctx.stroke();
    ctx.beginPath(); ctx.arc(px, py, 2, 0, Math.PI * 2); ctx.fill();
  }
}

function draw(ctx, w, h, time, s) {
  // molecule rings drifting right, wrapping round
  ctx.strokeStyle = 'rgba(11,110,76,0.22)';
  ctx.fillStyle = 'rgba(14,138,95,0.35)';
  ctx.lineWidth = 1.2;
  s.rings.forEach((m) => {
    const x = ((m.x + time * m.vx) % (w + 120)) - 60;
    ring(ctx, x, m.y + Math.sin(time * 0.4 + m.r) * 8, m.r, time * m.spin);
  });

  // the analysis traces
  s.traces.forEach((t) => {
    const shift = (time * t.speed) % t.period;
    const yAt = (x) => {
      const u = (x + shift) % t.period;
      let y = 0;
      t.peaks.forEach(([p, a, wd]) => {
        for (const c of [p * t.period, p * t.period + t.period, p * t.period - t.period]) {
          const d = (u - c) / wd;
          if (Math.abs(d) < 5) y += a * Math.exp(-d * d * 0.5);
        }
      });
      return t.base - y * t.amp;
    };

    // "within spec" bands under the tallest peaks
    t.peaks.forEach(([p, a, wd]) => {
      if (a < 0.7) return;
      for (let n = -1; n <= Math.ceil(w / t.period); n += 1) {
        const cx = p * t.period + n * t.period - shift;
        if (cx < -60 || cx > w + 60) continue;
        ctx.fillStyle = `rgba(14,138,95,${0.07 * t.alpha * 2})`;
        ctx.fillRect(cx - wd * 2.4, t.base - a * t.amp * 1.12, wd * 4.8, a * t.amp * 0.24);
        ctx.fillStyle = `rgba(14,122,85,${0.5 * t.alpha})`;
        ctx.beginPath(); ctx.arc(cx, t.base - a * t.amp - 12, 2.4, 0, Math.PI * 2); ctx.fill();
      }
    });

    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, `rgba(14,138,95,${t.alpha * 0.3})`);
    grad.addColorStop(1, `rgba(11,110,76,${t.alpha})`);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 3) { const y = yAt(x); if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
    ctx.stroke();
    ctx.strokeStyle = `rgba(11,110,76,${t.alpha * 0.25})`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, t.base + 0.5); ctx.lineTo(w, t.base + 0.5); ctx.stroke();
  });
}

export default function CoaHeroBg() {
  const ref = useRef(null);
  useCanvasLoop(ref, setup, draw);
  return (
    <div className="cz-hero-bg" aria-hidden="true">
      <i className="cz-aura a1" /><i className="cz-aura a2" />
      <canvas ref={ref} />
    </div>
  );
}
