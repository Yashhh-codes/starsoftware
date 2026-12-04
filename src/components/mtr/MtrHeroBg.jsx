import React, { useRef } from 'react';
import useCanvasLoop from '../../hooks/useCanvasLoop';

// The MTR hero's moving background, in mill language: the cross-section of
// a steel coil turning slowly behind the certificate (rings of wraps, each
// at its own pace), fine particles rising like a mill floor, and a soft
// inspection sweep passing across now and then. Runs only on screen;
// still with reduced motion.

const GRAINS = 46;

function setup(w, h) {
  const r0 = Math.min(w, h * 1.4) * 0.09;
  return {
    cx: w * (w > 900 ? 0.76 : 0.82),
    cy: h * (w > 900 ? 0.52 : 0.78),
    rings: Array.from({ length: 22 }, (_, i) => ({
      r: r0 + i * Math.max(9, Math.min(w, h) * 0.022),
      speed: (0.02 + (i % 5) * 0.012) * (i % 2 ? 1 : -1),
      dash: 18 + (i % 4) * 14,
      gap: 6 + (i % 3) * 5,
    })),
    grains: Array.from({ length: GRAINS }, (_, i) => ({
      x: ((i * 0.618) % 1) * w,
      y0: ((i * 0.377) % 1) * h,
      v: 8 + (i % 7) * 3,
      r: 0.8 + (i % 3) * 0.5,
      sway: 6 + (i % 5) * 3,
    })),
  };
}

function draw(ctx, w, h, time, s) {
  // the coil: rings of wraps, fading outward
  s.rings.forEach((ring, i) => {
    const fade = 1 - i / s.rings.length;
    ctx.strokeStyle = `rgba(33,96,217,${0.05 + fade * 0.22})`;
    ctx.lineWidth = i % 4 === 0 ? 2 : 1;
    ctx.setLineDash([ring.dash, ring.gap]);
    ctx.lineDashOffset = -time * ring.speed * ring.r;
    ctx.beginPath(); ctx.arc(s.cx, s.cy, ring.r, 0, Math.PI * 2); ctx.stroke();
  });
  ctx.setLineDash([]);

  // fine grains rising
  s.grains.forEach((g) => {
    const y = (((g.y0 - time * g.v) % h) + h) % h;
    const x = g.x + Math.sin(time * 0.6 + g.y0) * g.sway;
    const a = Math.min(1, y / (h * 0.3)) * 0.45;
    ctx.fillStyle = `rgba(33,96,217,${a})`;
    ctx.beginPath(); ctx.arc(x, y, g.r, 0, Math.PI * 2); ctx.fill();
  });

  // the inspection sweep, every 11 seconds
  const t = (time % 11) / 4;
  if (t < 1) {
    const x = -200 + t * (w + 400);
    const grad = ctx.createLinearGradient(x - 140, 0, x + 140, 0);
    grad.addColorStop(0, 'rgba(110,160,255,0)');
    grad.addColorStop(0.5, 'rgba(110,160,255,0.16)');
    grad.addColorStop(1, 'rgba(110,160,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - 140, 0, 280, h);
  }
}

export default function MtrHeroBg() {
  const ref = useRef(null);
  useCanvasLoop(ref, setup, draw);
  return (
    <div className="mx-hero-bg" aria-hidden="true">
      <i className="mx-aura a1" /><i className="mx-aura a2" />
      <canvas ref={ref} />
    </div>
  );
}
