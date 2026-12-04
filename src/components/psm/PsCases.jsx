import React from 'react';
import { Link } from 'react-router-dom';
import { Chip, Head, Ico, Label } from './parts';

// "Real-world problems, illustrated": the Star team's one customer-reported
// result and two illustrative workflows, as three case files. Each opens
// on a small drawing of its problem: a long manual check shrinking, a test
// value over its limit line, a confirmed date sliding past the one asked for.

function Art({ i }) {
  if (i === 0) {
    return (
      <svg viewBox="0 0 200 80" className="ps-art">
        <rect x="14" y="30" width="150" height="14" rx="7" className="a-track" />
        <rect x="14" y="30" width="150" height="14" rx="7" className="a-long" />
        <rect x="14" y="30" width="22" height="14" rx="7" className="a-short" />
        <circle cx="182" cy="37" r="11" className="a-ok" />
        <path d="M176.5 37.5l3.6 3.4 6.5-7" className="a-tick" />
      </svg>
    );
  }
  if (i === 1) {
    return (
      <svg viewBox="0 0 200 80" className="ps-art">
        <line x1="10" y1="26" x2="190" y2="26" className="a-limit" />
        {[0, 1, 2, 3, 4].map((k) => (
          <rect key={k} x={26 + k * 34} y={k === 3 ? 12 : 34 + (k % 2) * 8} width="18" height={k === 3 ? 58 : 36 - (k % 2) * 8} rx="3" className={k === 3 ? 'a-bad' : 'a-bar'} />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 80" className="ps-art">
      {Array.from({ length: 14 }).map((_, k) => (
        <rect key={k} x={10 + k * 13} y="30" width="9" height="20" rx="2" className={k === 0 ? 'a-ask' : k === 13 ? 'a-late' : 'a-day'} />
      ))}
      <path d="M16 22 C 70 4, 130 4, 186 22" className="a-arc" />
      <path d="M180 16l6 6-8 2" className="a-arc" />
    </svg>
  );
}

export default function PsCases({ cases }) {
  return (
    <section className="sec ps-cases" id="cases">
      <div className="wrap">
        <Head kicker={cases.kicker} heading={cases.heading} />
        <div className="ps-cases-grid">
          {cases.items.map((c, i) => (
            <article key={c.chip} className={`ps-case${i === 0 ? ' is-real' : ''}`}>
              <div className="ps-case-art" aria-hidden="true"><Art i={i} /></div>
              <Chip tone={i === 0 ? 'ok' : 'info'}>{i === 0 && <Ico name="cert" className="ps-chip-ic" />}{c.chip}</Chip>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {c.link[1].startsWith('/')
                ? <Link className="link" to={c.link[1]}><Label text={c.link[0]} /></Link>
                : <a className="link" href={c.link[1]}><Label text={c.link[0]} /></a>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
