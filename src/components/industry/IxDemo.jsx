import React from 'react';
import Icon from '../home/Icon';
import { DEMO_PATH } from '../../data/demo';
import { Html } from './parts';

// The demo, on the light band: the Star team's invitation, their 30-minute agenda
// drawn as one bar split by the minutes, their offer and pricing line,
// and a card that books the demo (the site's demo form; the source page's
// own form fields are replaced by it).
export default function IxDemo({ s }) {
  const mins = s.agenda.map(([t]) => parseInt(t, 10) || 1);
  const sum = mins.reduce((a, b) => a + b, 0);

  return (
    <section className="sec ix-demo" id="demo">
      <div className="wrap ix-demo-grid">
        <div className="ix-demo-copy">
          <p className="ix-kicker">{s.eyebrow}</p>
          <h2>{s.heading}</h2>
          <p className="ix-demo-p">{s.text}</p>
          <div className="ix-agenda">
            <div className="ix-agenda-bar" aria-hidden="true">
              {mins.map((m, i) => <i key={s.agenda[i][1]} style={{ flexGrow: m / sum }} />)}
            </div>
            <ol>
              {s.agenda.map(([t, h, p]) => (
                <li key={h}><b>{t}</b><span><strong>{h}</strong>{p}</span></li>
              ))}
            </ol>
          </div>
        </div>
        <div className="ix-demo-side">
          <div className="ix-demo-card">
            <h3>{s.form.title}</h3>
            <p className="ix-demo-sub">{s.form.sub}</p>
            <a className="btn btn-primary btn-lg" href={DEMO_PATH}>{s.form.button}<Icon name="arr" /></a>
            <p className="ix-demo-micro">{s.form.micro}</p>
          </div>
          <Html className="ix-demo-offer" html={s.offer} />
          <p className="ix-demo-price">{s.micro}</p>
        </div>
      </div>
    </section>
  );
}
