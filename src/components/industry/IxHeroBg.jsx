import React, { useMemo, useRef } from 'react';
import useCanvasLoop from '../../hooks/useCanvasLoop';
import { CANVAS } from './themes';

// The industry hero's moving background, one motif per industry, drawn in
// the site's purple (c) with teal (c2) for secondary marks, softly on the
// light hero:
//   weld     fabrication: a blueprint grid, members drawn in with
//            dimension lines, sparks where they are welded
//   coil     service centers: coils turning, strips running off them
//   melt     steel makers: a melt-shop glow with embers rising
//   lattice  pharma: a molecular lattice, atoms lighting in turn
//   frame    construction: a steel frame going up, bay by bay
//   network  distribution: branches linked, orders moving between them
// Runs only on screen; one still frame with reduced motion.

const rnd = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); };

const MOTIFS = {
  weld: {
    setup(w, h) {
      const members = [];
      for (let i = 0; i < 9; i += 1) {
        const horiz = i % 3 !== 0;
        const x = w * (0.38 + rnd(i) * 0.56); const y = h * (0.1 + rnd(i + 9) * 0.8);
        const len = 120 + rnd(i + 3) * 220;
        members.push({ x, y, horiz, len, phase: rnd(i + 21) });
      }
      return { members, sparks: [] };
    },
    draw(ctx, w, h, t, s, c, c2) {
      ctx.strokeStyle = `rgba(${c},0.07)`; ctx.lineWidth = 1;
      for (let x = (t * 4) % 40; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      s.members.forEach((m, i) => {
        const p = ((t / 7 + m.phase) % 1);
        const grow = Math.min(1, p / 0.45);
        const fade = p > 0.85 ? (1 - p) / 0.15 : 1;
        const L = m.len * grow;
        const [x2, y2] = m.horiz ? [m.x + L, m.y] : [m.x, m.y + L];
        ctx.strokeStyle = `rgba(${c},${0.55 * fade})`; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(x2, y2); ctx.stroke();
        // dimension line alongside
        ctx.strokeStyle = `rgba(${c2},${0.3 * fade})`; ctx.lineWidth = 0.8; ctx.setLineDash([4, 4]);
        const o = 12;
        ctx.beginPath();
        if (m.horiz) { ctx.moveTo(m.x, m.y - o); ctx.lineTo(x2, m.y - o); } else { ctx.moveTo(m.x - o, m.y); ctx.lineTo(m.x - o, y2); }
        ctx.stroke(); ctx.setLineDash([]);
        // the weld at the end, once drawn
        if (p > 0.45 && p < 0.6) {
          const k = (p - 0.45) / 0.15;
          for (let j = 0; j < 14; j += 1) {
            const a = rnd(i * 31 + j) * Math.PI * 2; const v = 10 + rnd(j + i) * 26;
            const sx = x2 + Math.cos(a) * v * k; const sy = y2 + Math.sin(a) * v * k + 18 * k * k;
            ctx.fillStyle = `rgba(${j % 2 ? c : c2},${(1 - k) * 0.9})`;
            ctx.fillRect(sx, sy, 1.8, 1.8);
          }
          const g = ctx.createRadialGradient(x2, y2, 0, x2, y2, 26);
          g.addColorStop(0, `rgba(${c2},${0.45 * (1 - k)})`); g.addColorStop(1, `rgba(${c2},0)`);
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x2, y2, 26, 0, Math.PI * 2); ctx.fill();
        }
        if (p >= 0.45) { ctx.fillStyle = `rgba(${c},${0.8 * fade})`; ctx.beginPath(); ctx.arc(x2, y2, 2.4, 0, Math.PI * 2); ctx.fill(); }
      });
    },
  },

  coil: {
    setup(w, h) {
      const big = w > 900;
      const coils = [
        { x: w * (big ? 0.8 : 0.78), y: h * 0.28, r: big ? 96 : 62 },
        { x: w * (big ? 0.62 : 0.3), y: h * 0.72, r: big ? 70 : 48 },
        { x: w * (big ? 0.93 : 0.92), y: h * 0.8, r: big ? 58 : 40 },
      ];
      return { coils };
    },
    draw(ctx, w, h, t, s, c, c2) {
      s.coils.forEach((k, i) => {
        // strips running off to the left
        for (let j = 0; j < 4; j += 1) {
          const y = k.y - k.r * 0.6 + j * k.r * 0.4;
          ctx.strokeStyle = `rgba(${c},0.12)`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(k.x, y); ctx.stroke();
          ctx.strokeStyle = `rgba(${c2},0.6)`; ctx.setLineDash([26, 120]); ctx.lineDashOffset = t * (40 + j * 9) + i * 50;
          ctx.beginPath(); ctx.moveTo(k.x, y); ctx.lineTo(0, y); ctx.stroke(); ctx.setLineDash([]);
        }
        // the coil: wraps, turning
        const g = ctx.createRadialGradient(k.x, k.y, k.r * 0.3, k.x, k.y, k.r);
        g.addColorStop(0, `rgba(${c},0.04)`); g.addColorStop(1, `rgba(${c},0.14)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(k.x, k.y, k.r, 0, Math.PI * 2); ctx.fill();
        for (let r = k.r * 0.36; r <= k.r; r += 6) {
          const rot = t * (0.3 + i * 0.08) + r * 0.05;
          ctx.strokeStyle = `rgba(${c},${0.12 + 0.3 * (r / k.r)})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(k.x, k.y, r, rot, rot + Math.PI * 1.7); ctx.stroke();
        }
        ctx.strokeStyle = `rgba(${c},0.7)`; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(k.x, k.y, k.r * 0.32, 0, Math.PI * 2); ctx.stroke();
      });
    },
  },

  melt: {
    setup(w, h) {
      const embers = Array.from({ length: Math.round(w / 9) }, (_, i) => ({ x: rnd(i) * w, sp: 14 + rnd(i + 7) * 40, ph: rnd(i + 3), s: 0.8 + rnd(i + 5) * 2, sw: rnd(i + 11) * 6 }));
      return { embers };
    },
    draw(ctx, w, h, t, s, c, c2) {
      const pulse = 0.85 + 0.15 * Math.sin(t * 1.3);
      const g = ctx.createRadialGradient(w * 0.7, h * 1.08, 10, w * 0.7, h * 1.08, h * 0.95 * pulse);
      g.addColorStop(0, `rgba(${c2},0.3)`); g.addColorStop(0.35, `rgba(${c},0.14)`); g.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      // heat shimmer
      ctx.strokeStyle = `rgba(${c},0.1)`; ctx.lineWidth = 1;
      for (let j = 0; j < 6; j += 1) {
        const y = h * (0.55 + j * 0.08);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 24) { const yy = y + Math.sin(x * 0.012 + t * (1 + j * 0.2)) * 5; if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); }
        ctx.stroke();
      }
      s.embers.forEach((e) => {
        const life = ((t * e.sp) / h + e.ph) % 1;
        const y = h - life * h * 1.05;
        const x = e.x + Math.sin(t * 1.4 + e.ph * 9) * e.sw;
        const a = Math.sin(life * Math.PI) * (0.5 + 0.5 * Math.sin(t * 8 + e.ph * 20));
        ctx.fillStyle = `rgba(${e.ph > 0.5 ? c : c2},${0.75 * a})`;
        ctx.beginPath(); ctx.arc(x, y, e.s, 0, Math.PI * 2); ctx.fill();
      });
    },
  },

  lattice: {
    setup(w, h) {
      const R = 26; const dx = R * Math.sqrt(3); const nodes = []; const bonds = [];
      const key = new Map();
      for (let row = -1; row < h / (R * 1.5) + 1; row += 1) {
        for (let col = -1; col < w / dx + 1; col += 1) {
          const cx = col * dx + (row % 2 ? dx / 2 : 0); const cy = row * R * 1.5;
          if (rnd(row * 97 + col) < 0.42) continue;
          for (let k = 0; k < 6; k += 1) {
            const a = Math.PI / 6 + (k * Math.PI) / 3;
            const x = Math.round(cx + R * Math.cos(a)); const y = Math.round(cy + R * Math.sin(a));
            const id = `${x},${y}`;
            if (!key.has(id)) { key.set(id, nodes.length); nodes.push({ x, y, ph: rnd(x * 3 + y) }); }
          }
          for (let k = 0; k < 6; k += 1) {
            const a1 = Math.PI / 6 + (k * Math.PI) / 3; const a2 = Math.PI / 6 + ((k + 1) * Math.PI) / 3;
            bonds.push([key.get(`${Math.round(cx + R * Math.cos(a1))},${Math.round(cy + R * Math.sin(a1))}`), key.get(`${Math.round(cx + R * Math.cos(a2))},${Math.round(cy + R * Math.sin(a2))}`)]);
          }
        }
      }
      return { nodes, bonds };
    },
    draw(ctx, w, h, t, s, c, c2) {
      const oy = (t * 5) % (26 * 3);
      ctx.save(); ctx.translate(0, -oy);
      ctx.strokeStyle = `rgba(${c},0.16)`; ctx.lineWidth = 1;
      ctx.beginPath();
      s.bonds.forEach(([a, b]) => { const A = s.nodes[a]; const B = s.nodes[b]; ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); });
      ctx.stroke();
      s.nodes.forEach((n) => {
        const p = (t / 6 + n.ph) % 1;
        const lit = p < 0.12 ? Math.sin((p / 0.12) * Math.PI) : 0;
        ctx.fillStyle = `rgba(${c},${0.28 + 0.7 * lit})`;
        ctx.beginPath(); ctx.arc(n.x, n.y, 1.8 + 2.4 * lit, 0, Math.PI * 2); ctx.fill();
        if (lit > 0.2) {
          const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 18);
          g.addColorStop(0, `rgba(${c2},${0.3 * lit})`); g.addColorStop(1, `rgba(${c2},0)`);
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(n.x, n.y, 18, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.restore();
    },
  },

  frame: {
    setup(w, h) {
      const big = w > 900;
      const bay = big ? 64 : 44; const storey = big ? 54 : 40;
      const x0 = big ? w * 0.5 : w * 0.08; const cols = Math.ceil((w - x0) / bay) + 1;
      const floors = Math.ceil(h / storey);
      return { bay, storey, x0, cols, floors };
    },
    draw(ctx, w, h, t, s, c, c2) {
      const { bay, storey, x0, cols, floors } = s;
      const cycle = 14; const p = (t % cycle) / cycle; const built = p * (floors + 2);
      // ground grid
      ctx.strokeStyle = `rgba(${c},0.06)`; ctx.lineWidth = 1;
      for (let i = 0; i <= cols; i += 1) { const x = x0 + i * bay; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let f = 0; f <= floors; f += 1) {
        const y = h - f * storey;
        const k = Math.max(0, Math.min(1, built - f));
        if (k <= 0) continue;
        const fade = p > 0.9 ? (1 - p) / 0.1 : 1;
        // columns up to this floor
        for (let i = 0; i <= cols; i += 1) {
          const x = x0 + i * bay;
          ctx.strokeStyle = `rgba(${c},${0.42 * fade})`; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - storey * k); ctx.stroke();
        }
        // beam across, then a brace in one bay
        if (k >= 1) {
          ctx.strokeStyle = `rgba(${c},${0.5 * fade})`; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(x0, y - storey); ctx.lineTo(x0 + cols * bay, y - storey); ctx.stroke();
          const b = Math.floor(rnd(f) * cols);
          ctx.strokeStyle = `rgba(${c2},${0.3 * fade})`;
          ctx.beginPath(); ctx.moveTo(x0 + b * bay, y); ctx.lineTo(x0 + (b + 1) * bay, y - storey); ctx.moveTo(x0 + (b + 1) * bay, y); ctx.lineTo(x0 + b * bay, y - storey); ctx.stroke();
        } else {
          // the beam being placed
          const bx = x0 + (cols * bay) * k;
          ctx.fillStyle = `rgba(${c},0.85)`; ctx.fillRect(bx - 18, y - storey - 2, 36, 3);
          ctx.strokeStyle = `rgba(${c},0.35)`; ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(bx, y - storey - 2); ctx.lineTo(bx, 0); ctx.stroke();
        }
      }
    },
  },

  network: {
    setup(w, h) {
      const n = Math.max(14, Math.round((w * h) / 26000));
      const nodes = Array.from({ length: n }, (_, i) => ({ x: (0.3 + rnd(i) * 0.7) * w, y: rnd(i + 50) * h, hub: rnd(i + 90) < 0.2 }));
      const edges = [];
      nodes.forEach((a, i) => {
        const near = nodes.map((b, j) => [j, (a.x - b.x) ** 2 + (a.y - b.y) ** 2]).filter(([j]) => j !== i).sort((p, q) => p[1] - q[1]).slice(0, 2);
        near.forEach(([j]) => { if (!edges.some(([p, q]) => (p === j && q === i))) edges.push([i, j, rnd(i * 7 + j)]); });
      });
      return { nodes, edges };
    },
    draw(ctx, w, h, t, s, c, c2) {
      ctx.lineWidth = 1;
      s.edges.forEach(([i, j, ph]) => {
        const A = s.nodes[i]; const B = s.nodes[j];
        ctx.strokeStyle = `rgba(${c},0.16)`;
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
        const p = (t / 4 + ph) % 1;
        const x = A.x + (B.x - A.x) * p; const y = A.y + (B.y - A.y) * p;
        ctx.fillStyle = `rgba(${c2},0.85)`;
        rr(ctx, x - 3, y - 2, 6, 4, 1); ctx.fill();
      });
      s.nodes.forEach((n, i) => {
        const pulse = 0.5 + 0.5 * Math.sin(t * 1.5 + i);
        if (n.hub) {
          ctx.strokeStyle = `rgba(${c},${0.3 + 0.3 * pulse})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(n.x, n.y, 9 + 3 * pulse, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = `rgba(${c},0.8)`; rr(ctx, n.x - 5, n.y - 5, 10, 10, 2); ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${c},0.55)`; ctx.beginPath(); ctx.arc(n.x, n.y, 2.6, 0, Math.PI * 2); ctx.fill();
        }
      });
    },
  },
};

export default function IxHeroBg({ theme }) {
  const ref = useRef(null);
  const m = MOTIFS[theme.motif];
  const setup = useMemo(() => (w, h) => m.setup(w, h), [m]);
  const draw = useMemo(() => (ctx, w, h, t, s) => m.draw(ctx, w, h, t, s, CANVAS.c, CANVAS.t), [m]);
  useCanvasLoop(ref, setup, draw, { still: 6.3 });
  return (
    <div className="ix-hero-bg" aria-hidden="true">
      <i className="ix-aura a1" /><i className="ix-aura a2" />
      <canvas ref={ref} />
    </div>
  );
}
