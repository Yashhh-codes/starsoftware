import React, { useRef } from 'react';
import useCanvasLoop from '../../hooks/useCanvasLoop';

// The procurement hero's moving background, in violet: a supplier network.
// Supplier nodes sit in a loose ring around one hub near the photo; thin
// links join them, and small documents (quotes, certificates, invoices)
// travel along the links into the hub, which pulses as each one lands.
// Runs only on screen; still with reduced motion.

const SUPPLIERS = 14;

function setup(w, h) {
  const wide = w > 900;
  const hub = wide ? [w * 0.7, h * 0.52] : [w * 0.5, h * 0.9];
  const rx = wide ? w * 0.36 : w * 0.62;
  const ry = wide ? h * 0.46 : h * 0.34;
  const nodes = Array.from({ length: SUPPLIERS }, (_, i) => {
    const a = (i / SUPPLIERS) * Math.PI * 2 + 0.3;
    const jitter = 0.78 + ((i * 37) % 10) / 40;
    return {
      x: hub[0] + Math.cos(a) * rx * jitter,
      y: hub[1] + Math.sin(a) * ry * jitter,
      r: 3 + (i % 3),
      speed: 0.07 + ((i * 13) % 7) / 100,
      offset: ((i * 29) % 100) / 100,
    };
  });
  return { hub, nodes };
}

function draw(ctx, w, h, time, { hub, nodes }) {
  let landed = 0;
  nodes.forEach((n) => {
    // the link, curving gently into the hub
    const mx = (n.x + hub[0]) / 2 + (n.y - hub[1]) * 0.12;
    const my = (n.y + hub[1]) / 2 - (n.x - hub[0]) * 0.12;
    ctx.strokeStyle = 'rgba(124,58,237,0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.quadraticCurveTo(mx, my, hub[0], hub[1]); ctx.stroke();

    // the supplier node
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.strokeStyle = 'rgba(124,58,237,0.45)';
    ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(124,58,237,0.55)';
    ctx.beginPath(); ctx.arc(n.x, n.y, n.r - 1, 0, Math.PI * 2); ctx.fill();

    // a document travelling to the hub
    const t = (time * n.speed + n.offset) % 1;
    if (t > 0.93) landed += 1;
    const u = 1 - t;
    const x = u * u * n.x + 2 * u * t * mx + t * t * hub[0];
    const y = u * u * n.y + 2 * u * t * my + t * t * hub[1];
    const fade = Math.min(1, t / 0.1, (1 - t) / 0.08);
    ctx.save();
    ctx.globalAlpha = 0.9 * fade;
    ctx.translate(x, y);
    ctx.shadowColor = 'rgba(124,58,237,0.6)'; ctx.shadowBlur = 8;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = 'rgba(91,33,182,0.6)';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(-4.5, -6, 9, 12, 2); else ctx.rect(-4.5, -6, 9, 12);
    ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
    ctx.fillStyle = 'rgba(91,33,182,0.55)';
    ctx.fillRect(-2.5, -3, 5, 1); ctx.fillRect(-2.5, -0.6, 3.6, 1); ctx.fillRect(-2.5, 1.8, 4.4, 1);
    ctx.restore();
  });

  // the hub, pulsing a little as documents land
  const pulse = 1 + 0.25 * Math.sin(time * 2.2) + landed * 0.12;
  const g = ctx.createRadialGradient(hub[0], hub[1], 0, hub[0], hub[1], 46 * pulse);
  g.addColorStop(0, 'rgba(167,139,250,0.45)');
  g.addColorStop(1, 'rgba(167,139,250,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(hub[0], hub[1], 46 * pulse, 0, Math.PI * 2); ctx.fill();
}

export default function PrHeroBg() {
  const ref = useRef(null);
  useCanvasLoop(ref, setup, draw);
  return (
    <div className="pr-hero-bg" aria-hidden="true">
      <i className="pr-aura a1" /><i className="pr-aura a2" />
      <canvas ref={ref} />
    </div>
  );
}
