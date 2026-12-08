import React, { useRef } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Fix the cash side": the six financial leaks as a board of six tiles,
// each with a small drawing of that leak being closed (no figures:
// shapes only). The quote and the finished job with the loop back between
// them; a revision cloud on a drawing becoming a checked change order; a pay
// application with its fabricated, shipped and retainage parts; a PO, a
// receipt and an invoice matched; a steel price climbing past the quoted
// line; payments applied, one short-pay coded. The drawings play once when
// the board comes into view; the build writes them finished. All words are
// the Star team's, unchanged.

const Doc = ({ x, y, w = 62, h = 80, head = '#e7e4ff', lines = 4 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="7" fill="#fff" stroke="#dfe2ec" strokeWidth="1.5" />
    <rect x={x + 8} y={y + 9} width={w - 16} height="7" rx="3.5" fill={head} />
    {Array.from({ length: lines }, (_, k) => (
      <rect key={k} x={x + 8} y={y + 24 + k * 11} width={(w - 16) * (k % 2 ? 0.7 : 0.9)} height="4" rx="2" fill="#e8eaf2" />
    ))}
  </g>
);

const Tick = ({ cx, cy, r = 9, fill = '#0e7a55' }) => (
  <g className="lk-pop">
    <circle cx={cx} cy={cy} r={r} fill={fill} />
    <path d={`M${cx - r * 0.42} ${cy + 0.2}l${r * 0.3} ${r * 0.3} ${r * 0.55}-${r * 0.62}`} fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

function Learn() {
  return (
    <svg viewBox="0 0 260 128" aria-hidden="true">
      <Doc x={22} y={18} head="#e7e4ff" />
      <Doc x={176} y={18} head="#dff3ea" />
      <path className="lk-draw" d="M92 46H166" stroke="#b3adff" strokeWidth="2" fill="none" strokeDasharray="4 4" />
      <path d="M160 41l7 5-7 5" stroke="#b3adff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path className="lk-draw" d="M207 104c0 14-24 18-74 18s-80-4-80-18" stroke="#493ee5" strokeWidth="2.2" fill="none" />
      <path className="lk-pop" d="M48 98l5 7 6-6" stroke="#493ee5" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Tick cx={232} cy={22} />
    </svg>
  );
}

function Change() {
  return (
    <svg viewBox="0 0 240 128" aria-hidden="true">
      <rect x="14" y="14" width="118" height="100" rx="8" fill="#f2f7ff" stroke="#cfdcf5" strokeWidth="1.5" />
      <path d="M14 47h118M14 80h118M53 14v100M92 14v100" stroke="#dce7fa" strokeWidth="1" />
      <path d="M30 64h86M30 64v-16M116 64v-16" stroke="#2f5fd8" strokeWidth="2" fill="none" />
      <path className="lk-draw" d="M72 40c4-8 14-8 17-1 7-4 15 2 12 9 7 3 6 13-1 15 2 8-7 13-13 8-5 6-15 4-16-3-8 1-12-8-7-13-5-6 1-14 8-15z" stroke="#d97706" strokeWidth="2" fill="rgba(217,119,6,.06)" />
      <path className="lk-draw" d="M140 64h26" stroke="#493ee5" strokeWidth="2" fill="none" />
      <path d="M160 59l7 5-7 5" stroke="#493ee5" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Doc x={172} y={26} w={56} h={76} head="#e7e4ff" lines={3} />
      <Tick cx={222} cy={30} />
    </svg>
  );
}

function Billing() {
  return (
    <svg viewBox="0 0 240 128" aria-hidden="true">
      <defs>
        <pattern id="lk-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="#fff4e0" />
          <path d="M0 0v6" stroke="#e8a85c" strokeWidth="2" />
        </pattern>
      </defs>
      <rect x="20" y="12" width="200" height="72" rx="8" fill="#fff" stroke="#dfe2ec" strokeWidth="1.5" />
      <rect x="30" y="22" width="60" height="7" rx="3.5" fill="#e7e4ff" />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x="30" y={40 + k * 13} width="110" height="4" rx="2" fill="#e8eaf2" />
          <rect x="170" y={40 + k * 13} width="40" height="4" rx="2" fill="#e8eaf2" />
        </g>
      ))}
      <rect x="20" y="96" width="200" height="16" rx="8" fill="#eef0f6" />
      <rect className="lk-grow" x="20" y="96" width="112" height="16" rx="8" fill="#493ee5" />
      <rect className="lk-grow g2" x="126" y="96" width="62" height="16" fill="#0092b8" />
      <rect className="lk-grow g3" x="188" y="96" width="32" height="16" rx="0" fill="url(#lk-hatch)" />
      <rect x="20" y="96" width="200" height="16" rx="8" fill="none" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

function Match() {
  return (
    <svg viewBox="0 0 240 128" aria-hidden="true">
      <Doc x={14} y={22} w={54} h={72} head="#e7e4ff" lines={3} />
      <Doc x={93} y={22} w={54} h={72} head="#e0f2f7" lines={3} />
      <Doc x={172} y={22} w={54} h={72} head="#fff1e0" lines={3} />
      <path className="lk-draw" d="M68 58h25M147 58h25" stroke="#0e7a55" strokeWidth="2" fill="none" />
      <Tick cx={80} cy={58} r={8} />
      <Tick cx={159} cy={58} r={8} />
      <path className="lk-draw" d="M41 104h158" stroke="#c7ccdb" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
      <circle cx="41" cy="104" r="3" fill="#c7ccdb" />
      <circle cx="120" cy="104" r="3" fill="#c7ccdb" />
      <circle cx="199" cy="104" r="3" fill="#c7ccdb" />
    </svg>
  );
}

function Price() {
  return (
    <svg viewBox="0 0 240 128" aria-hidden="true">
      <defs>
        <linearGradient id="lk-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#635bff" stopOpacity=".22" />
          <stop offset="1" stopColor="#635bff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M16 112H224" stroke="#e3e6ef" strokeWidth="1.5" />
      <path d="M16 74H224" stroke="#9aa3b8" strokeWidth="1.5" strokeDasharray="5 5" />
      <path className="lk-fade" d="M16 86L48 82L80 88L112 72L144 66L176 44L208 30V112H16z" fill="url(#lk-area)" />
      <path className="lk-draw" d="M16 86L48 82L80 88L112 72L144 66L176 44L208 30" stroke="#493ee5" strokeWidth="2.4" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <g className="lk-pop">
        <circle cx="208" cy="30" r="12" fill="#b45309" />
        <path d="M208 24v7M208 35v.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <path d="M208 44v66" stroke="#b45309" strokeWidth="1.5" strokeDasharray="3 3" />
    </svg>
  );
}

function Cash() {
  const rows = ['ok', 'ok', 'warn', 'ok'];
  return (
    <svg viewBox="0 0 260 128" aria-hidden="true">
      {rows.map((r, k) => (
        <g key={k} className="lk-row" style={{ '--k': k }}>
          <rect x="14" y={10 + k * 28} width="232" height="22" rx="11" fill="#fff" stroke="#e3e6ef" strokeWidth="1.2" />
          <circle cx="27" cy={21 + k * 28} r="7" fill="#e7e4ff" />
          <path d={`M27 ${16.5 + k * 28}v9M24.6 ${19 + k * 28}c0-1.4 1-2 2.4-2s2.4.6 2.4 1.6-1 1.3-2.4 1.6-2.4.7-2.4 1.8 1 1.8 2.4 1.8 2.4-.6 2.4-2`} stroke="#493ee5" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <rect x="42" y={18 + k * 28} width={k % 2 ? 96 : 120} height="6" rx="3" fill="#e8eaf2" />
          <rect x="168" y={18 + k * 28} width="40" height="6" rx="3" fill="#e8eaf2" />
          {r === 'ok' ? <Tick cx={230} cy={21 + k * 28} r={7.5} /> : (
            <g className="lk-pop">
              <circle cx="230" cy={21 + k * 28} r="7.5" fill="#b45309" />
              <path d={`M230 ${17 + k * 28}v5M230 ${24.6 + k * 28}v.4`} stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

const DRAW = [Learn, Change, Billing, Match, Price, Cash];

export default function MfLeaks({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.2, once: true });
  const on = SERVER || reduce || seen;

  return (
    <section className={`sec mf-leaks${band ? ' is-band' : ''}`} id={s.id || undefined}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <ul className={`mf-bento${on ? ' is-on' : ''}`} ref={ref}>
          {s.items.map((x, i) => {
            const Draw = DRAW[i];
            return (
              <li key={x.title} className="mf-tile" style={{ '--i': i }}>
                <div className="mf-tile-vis">{Draw && <Draw />}</div>
                <div className="mf-tile-txt">
                  <div className="mf-tile-h">
                    <span className="mf-tile-ic" aria-hidden="true"><Glyph emoji={x.icon} /></span>
                    <h3>{x.title}</h3>
                  </div>
                  <p>{x.text}</p>
                  <ul className="mf-tile-tags">
                    {x.tags.map((t) => <li key={t}><Icon name="check" />{t}</li>)}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
