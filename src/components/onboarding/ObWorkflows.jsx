import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { Head } from './parts';

// The six onboarding workflows. Each tab opens the supplier it is about
// (a photo of them at work, the trigger and the people involved) beside
// the workflow running: its steps light up in order, a decision point
// shows its Yes and No branches, and the last step is the outcome. Below,
// the six further workflows teams build on the same agent, folded behind
// their heading so the section opens on one workflow at a time.

const PHOTOS = {
  domestic: ['ob-wf-domestic', 'A mill representative in a hi-vis vest with a tablet among steel coils in the shipping bay'],
  international: ['ob-wf-international', 'A technician at a European component factory packing machined parts into an export crate'],
  bankchange: ['ob-wf-bank', 'A finance controller calling a supplier back while checking a bank letter'],
  expiry: ['ob-wf-expiry', 'A quality coordinator in a hard hat comparing a certificate with the calendar'],
  critical: ['ob-wf-critical', 'A quality engineer measuring a machined aerospace part on a measuring machine'],
  duplicate: ['ob-wf-duplicate', 'An analyst comparing two near-identical supplier records on two screens'],
};
const MORE_ICONS = ['user', 'layers', 'shield', 'check', 'doc', 'close'];

function Flow({ panel }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, panel.steps.length, { gap: 1300, hold: 4200 });
  return (
    <figure className="ob-flow" ref={ref} aria-label={panel.label}>
      <p className="ob-flow-bar"><span className="ob-dots"><i /><i /><i /></span>{panel.card}</p>
      <ol>
        {panel.steps.map((s, i) => (
          <li key={s.title} className={`k-${s.kind}${i < n ? ' is-on' : ''}${i === n - 1 ? ' is-now' : ''}`}>
            <span className="ob-mk" aria-hidden="true">{s.kind === 'wo' ? <Icon name="check" /> : s.kind === 'wd' ? '?' : i + 1}</span>
            <div>
              <strong>{s.title}</strong>
              <p>{s.detail}</p>
              {s.branch && (
                <div className="ob-branch">
                  {s.branch.map(([k, v], j) => (
                    <span key={k} className={j === 0 ? 'is-yes' : 'is-no'}><b>{k}</b>{v}</span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export default function ObWorkflows({ workflows }) {
  const { panels } = workflows;
  const { hash } = useLocation();
  const [tab, setTab] = useState(0);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const i = panels.findIndex((p) => `#${p.id}` === hash);
    if (i >= 0) {
      setTab(i);
      document.getElementById('workflows')?.scrollIntoView();
    }
  }, [hash, panels]);
  const p = panels[tab];
  const [photo, alt] = PHOTOS[p.id] || [];

  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (tab + step + panels.length) % panels.length;
    setTab(next);
    document.getElementById(`ob-tab-${panels[next].id}`)?.focus();
  };

  return (
    <section className="sec ob-flows" id="workflows">
      <div className="wrap">
        <Head kicker={workflows.kicker} heading={workflows.heading} lede={workflows.lede} />
        <div className="ob-tabs" role="tablist" aria-label="Supplier onboarding workflows" onKeyDown={onKey}>
          {panels.map((x, i) => (
            <button key={x.id} id={`ob-tab-${x.id}`} type="button" role="tab" aria-selected={i === tab} aria-controls={`ob-panel-${x.id}`} tabIndex={i === tab ? 0 : -1} onClick={() => setTab(i)}>
              {workflows.tabs[i]}
            </button>
          ))}
        </div>

        <article className="ob-panel" id={`ob-panel-${p.id}`} role="tabpanel" aria-labelledby={`ob-tab-${p.id}`} key={p.id}>
          <div className="ob-panel-side">
            {photo && <img src={`/onboarding/img/${photo}.webp`} alt={alt} width="1088" height="608" loading="lazy" />}
            <h3>{p.title}</h3>
            <p className="ob-answer">{p.answer}</p>
            <dl className="ob-meta">
              {p.meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
          <Flow panel={p} />
        </article>

        <h3 className="ob-more-h">
          <button type="button" aria-expanded={more} aria-controls="ob-more" onClick={() => setMore((v) => !v)}>
            {workflows.moreHeading}<span aria-hidden="true">{workflows.more.length}</span><Icon name="plus" />
          </button>
        </h3>
        <ul className="ob-more" id="ob-more" hidden={!more}>
          {workflows.more.map(([title, text], i) => (
            <li key={title}>
              <span><Icon name={MORE_ICONS[i] || 'route'} /></span>
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
