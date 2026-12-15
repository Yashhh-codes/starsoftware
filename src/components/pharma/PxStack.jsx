import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Answers for QA, IT and your auditor." The six answers drawn as how Star
// is set up, working: a boundary for where it runs (cloud or on-premise;
// the place cycles through the answer's own tags), and inside it the path a
// COA takes, four stages left to right, each lit as the document passes
// with a small drawing of its own: the value linked to its place on the
// page, the value checked against the limit by a fixed rule, a person
// approving, the record posted on to the ERP or QMS. Under them the audit
// trail logs the read, the check and the decision (the words of its own
// answer) as they happen. Every answer's words are on the page; the build
// writes every stage lit and every entry logged.

const FIND = {
  where: /cloud|premise/i,
  source: /source/i,
  rules: /deterministic|rule/i,
  person: /person|approv/i,
  post: /connect|systems/i,
  audit: /audit/i,
};

function Draw({ kind }) {
  if (kind === 'source') {
    return (
      <span className="px-st-draw d-source" aria-hidden="true">
        <span className="px-st-page"><i /><i className="is-hit" /><i /><i /></span>
        <span className="px-st-wire" />
        <span className="px-st-field"><Icon name="check" /><i /></span>
      </span>
    );
  }
  if (kind === 'rules') {
    return (
      <span className="px-st-draw d-rules" aria-hidden="true">
        <span className="px-st-scale"><i className="px-st-limit" /><i className="px-st-val" /></span>
        <span className="px-st-same"><b><Icon name="check" /></b><b><Icon name="check" /></b></span>
      </span>
    );
  }
  if (kind === 'person') {
    return (
      <span className="px-st-draw d-person" aria-hidden="true">
        <span className="px-st-who"><Icon name="user" /></span>
        <span className="px-st-ok"><Icon name="check" /></span>
      </span>
    );
  }
  return (
    <span className="px-st-draw d-post" aria-hidden="true">
      <span className="px-st-sys"><i /><i /></span>
      <span className="px-st-sys"><i /><i /></span>
    </span>
  );
}

function Stage({ x, kind, i, n }) {
  return (
    <li className={`px-st-stage${n > i ? ' is-on' : ''}${n === i + 1 ? ' is-now' : ''}`}>
      <Draw kind={kind} />
      <h3><span className="px-st-ic" aria-hidden="true"><Glyph emoji={x.icon} /></span>{x.title}</h3>
      <p>{x.text}</p>
      <ul className="px-st-tags">{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
    </li>
  );
}

export default function PxStack({ s, band = false }) {
  const ref = useRef(null);
  const pick = (re) => s.items.find((x) => re.test(x.title)) || null;
  const where = pick(FIND.where);
  const audit = pick(FIND.audit);
  const path = [['source', pick(FIND.source)], ['rules', pick(FIND.rules)], ['person', pick(FIND.person)], ['post', pick(FIND.post)]].filter(([, x]) => x);
  // anything the patterns miss still goes on the page, after the path
  const placed = new Set([where, audit, ...path.map(([, x]) => x)]);
  const rest = s.items.filter((x) => !placed.has(x));

  // 0 nothing yet, 1..4 the stage the document has reached
  const [n] = useFinalLoop(ref, path.length, { gap: 1500, hold: 3200, threshold: 0.3 });
  // the place it runs moves on each time round
  const [place, setPlace] = useState(0);
  const last = useRef(n);
  useEffect(() => {
    if (n === 0 && last.current > 0 && where) setPlace((p) => (p + 1) % where.tags.length);
    last.current = n;
  }, [n, where]);

  // "Every read, check, decision and override is logged ..." -> the log's words
  const logged = ((/Every (.+?) (?:is|are) logged/i.exec(audit?.text || '') || [])[1] || '')
    .split(/,\s*|\s+and\s+/).map((w) => w.trim()).filter(Boolean).slice(0, 3);

  return (
    <section className={`sec px-st${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="px-st-frame" ref={ref} style={{ '--j': n ? (n - 1) / Math.max(1, path.length - 1) : 0 }}>
          {where && (
            <div className="px-st-where">
              <h3><span className="px-st-ic" aria-hidden="true"><Glyph emoji={where.icon} /></span>{where.title}</h3>
              <ul className="px-st-places">
                {where.tags.map((t, i) => <li key={t} className={i === place ? 'is-here' : undefined}>{t}</li>)}
              </ul>
              <p>{where.text}</p>
            </div>
          )}

          <div className="px-st-path">
            <span className="px-st-line" aria-hidden="true">
              <i className="px-st-fill" />
              <span className={`px-st-token${n ? ' is-on' : ''}`}><b><Icon name="doc" /></b></span>
            </span>
            <ol className="px-st-stages">
              {path.map(([kind, x], i) => <Stage key={x.title} x={x} kind={kind} i={i} n={n} />)}
            </ol>
          </div>

          {audit && (
            <div className="px-st-audit">
              <div className="px-st-audit-txt">
                <h3><span className="px-st-ic" aria-hidden="true"><Glyph emoji={audit.icon} /></span>{audit.title}</h3>
                <p>{audit.text}</p>
                <ul className="px-st-tags">{audit.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <div className="px-st-console" aria-hidden="true">
                <span className="px-st-chrome"><i /><i /><i /></span>
                <ol className="px-st-log">
                  {logged.map((w, i) => (
                    <li key={w} className={`a-${i + 1}${n > i ? ' is-in' : ''}${n === i + 1 ? ' is-new' : ''}`}>
                      <span className="px-st-dot" />
                      <b>{w}</b>
                      <span className="px-st-who"><Icon name="user" /></span>
                      <span className="px-st-when"><Icon name="clock" /><i /></span>
                      <span className="px-st-why"><i /><i /></span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {rest.length > 0 && (
            <ul className="px-st-rest">
              {rest.map((x) => <li key={x.title}><h3>{x.title}</h3><p>{x.text}</p></li>)}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
