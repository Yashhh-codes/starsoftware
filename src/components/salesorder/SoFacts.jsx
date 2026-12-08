import React from 'react';
import { Check, Database, X } from 'lucide-react';
import { Html } from './parts';

// Under the hero: the Star team's one-paragraph answer as an easy lead,
// then four facts, each with its own small picture (the PO formats, the
// ERPs, the setup steps Star skips, and how a PO's lines split between the
// bot and a rep).

function Tile({ t }) {
  return (
    <li className={`so-gl is-${t.kind}`}>
      <div className="so-gl-vis" aria-hidden="true">
        {t.kind === 'formats' && (
          <div className="so-gl-chips">{t.items.map((x) => <span key={x}>{x}</span>)}</div>
        )}
        {t.kind === 'erp' && (
          <ul className="so-gl-erp">{t.items.map((x) => <li key={x}><Database size={12} />{x}</li>)}</ul>
        )}
        {t.kind === 'setup' && (
          <div className="so-gl-setup">
            <ul>{t.skipped.map((x) => <li key={x}><X size={11} strokeWidth={3} />{x}</li>)}</ul>
            <p><span><Check size={17} strokeWidth={3} /></span>{t.ready}</p>
          </div>
        )}
        {t.kind === 'people' && (
          <ol className="so-gl-flow">
            {t.flow.map(([n, l], k) => (
              <li key={l} className={k === t.flow.length - 1 ? 'is-rep' : undefined}><b>{n}</b><small>{l}</small></li>
            ))}
          </ol>
        )}
      </div>
      <p className="so-gl-k">{t.k}</p>
      <h3>{t.title}</h3>
      <p>{t.text}</p>
    </li>
  );
}

export default function SoFacts({ stats }) {
  return (
    <section className="so-facts" aria-labelledby="so-facts-h">
      <div className="wrap">
        {/* Read by screen readers and search engines, so the four cards' headings sit under an h2. */}
        <h2 className="sr-only" id="so-facts-h">Sales order automation at a glance</h2>
        <Html className="so-facts-answer" html={stats.answer} />
        <ul className="so-gls">
          {stats.tiles.map((t) => <Tile key={t.kind} t={t} />)}
        </ul>
      </div>
    </section>
  );
}
