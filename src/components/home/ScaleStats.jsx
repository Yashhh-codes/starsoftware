import React, { useEffect, useRef, useState } from 'react';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

const STATS = [
  { value: '10M+', label: 'documents processed for customers' },
  { value: '80%+', label: 'of documents handled with minimal manual work' },
  { value: '98%', label: 'target field-extraction accuracy' },
  { value: '~90%', label: 'of receivables work automated' },
];

// Ray colours: the primary purple, its lighter hover tint and the bright teal
// end of the brand ribbon.
const RAY_COLOURS = ['73,62,229', '99,91,255', '60,215,255'];

// Fibres fanning up from one point: many documents going into one engine.
function Burst() {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0 });
  const stateRef = useRef({ rays: [], width: 0, height: 0, dpr: 1 });

  const draw = (t) => {
    const canvas = ref.current;
    const { rays, width: W, height: H, dpr } = stateRef.current;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2;
    const cy = H + 6;
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W * 0.55, H * 1.7));
    glow.addColorStop(0, 'rgba(99,91,255,.34)');
    glow.addColorStop(0.55, 'rgba(60,215,255,.08)');
    glow.addColorStop(1, 'rgba(248,249,255,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
    rays.forEach((r) => {
      const length = r.len * (0.92 + 0.08 * Math.sin(t * r.sp + r.ph));
      const x = cx - Math.cos(r.a) * length;
      const y = cy - Math.sin(r.a) * length;
      const line = ctx.createLinearGradient(cx, cy, x, y);
      line.addColorStop(0, `rgba(${r.colour},.9)`);
      line.addColorStop(1, `rgba(${r.colour},.15)`);
      ctx.strokeStyle = line;
      ctx.lineWidth = r.w;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x, y);
      ctx.stroke();
      if (r.dot) {
        ctx.fillStyle = `rgba(${r.colour},.85)`;
        ctx.beginPath();
        ctx.arc(x, y, r.w > 1 ? 2.6 : 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  };

  useEffect(() => {
    const canvas = ref.current;
    const build = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      const count = W < 600 ? 120 : 230;
      const reach = Math.min(W * 0.48, H * 0.97);
      const rays = Array.from({ length: count }, () => {
        const hue = Math.random();
        return {
          a: Math.PI * (0.03 + 0.94 * Math.random()),
          len: reach * (0.35 + 0.65 * Math.pow(Math.random(), 0.6)),
          w: Math.random() < 0.15 ? 1.4 : 0.7,
          dot: Math.random() < 0.55,
          ph: Math.random() * 6.28,
          sp: 0.4 + Math.random() * 0.8,
          colour: RAY_COLOURS[hue < 0.6 ? 0 : hue < 0.85 ? 1 : 2],
        };
      });
      stateRef.current = { rays, width: W, height: H, dpr };
      draw(0);
    };
    build();
    window.addEventListener('resize', build);
    return () => window.removeEventListener('resize', build);
  }, []);

  useEffect(() => {
    if (reduce || !onScreen) return undefined;
    let frame = 0;
    let start = null;
    const loop = (now) => {
      if (start === null) start = now;
      draw((now - start) / 1000);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [reduce, onScreen]);

  return <canvas className="burst" ref={ref} aria-hidden="true" />;
}

export default function ScaleStats() {
  const boxRef = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(boxRef, { threshold: 0.5 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // The highlight walks across the four numbers while they're on screen;
  // hovering one holds it there.
  useEffect(() => {
    if (reduce || paused || !onScreen) return undefined;
    const timer = setInterval(() => setActive((k) => (k + 1) % STATS.length), 2600);
    return () => clearInterval(timer);
  }, [reduce, paused, onScreen]);

  return (
    <section className="sec sec-soft stats-sec" id="scale">
      <div className="wrap">
        <h2 className="stats-h">The engine behind<br /> document-heavy operations</h2>
      </div>
      <div className="stats-band">
        <div className="wrap">
          <dl className="stats" ref={boxRef}>
            {STATS.map((s, i) => (
              <div
                key={s.value}
                className={i === active ? 'is-on' : undefined}
                onMouseEnter={() => {
                  setPaused(true);
                  setActive(i);
                }}
              >
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
          <span className="stats-line" aria-hidden="true" style={{ '--k': active }}><i /></span>
        </div>
      </div>
      <Burst />
    </section>
  );
}
