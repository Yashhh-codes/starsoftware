import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { Head } from './parts';

// The six procurement workflows: tabs, then the chosen workflow's answer
// and steps beside its working example; its benefits wait behind "Read
// more" so one idea shows at a time. The example is the Star team's (their
// documents, values, flags and ERP result), replayed in five stages:
// documents arrive, fields are read, the data is checked, the exception
// is called out, and the result is written to the ERP.

const isLink = (href) => href.startsWith('/') && !href.startsWith('//');

function Scene({ scene }) {
  const ref = useRef(null);
  const [s] = useLoop(ref, 5, { gaps: [2200, 2200, 2400, 2400], hold: 4200 });
  const stage = Math.min(Math.max(s, 1), 5) - 1;
  const tone = (cls) => (cls.includes('flag') ? 'is-flag' : cls.includes('best') ? 'is-best' : '');

  return (
    <figure className="pr-scene" ref={ref} aria-label={scene.label}>
      <div className="pr-scene-bar">
        <span className="pr-dots" aria-hidden="true"><i /><i /><i /></span>
        <b>{scene.bar}</b>
        <em className={stage === 3 ? 'is-warn' : stage === 4 ? 'is-ok' : undefined}>{scene.labels[stage]}</em>
      </div>
      <ol className="pr-scene-stages">
        {scene.stages.map((x, i) => <li key={x} className={i < stage ? 'is-done' : i === stage ? 'is-now' : undefined}>{x}</li>)}
      </ol>
      <div className="pr-scene-body">
        <ul className="pr-docs">
          {scene.docs.map(([name, src, kind]) => (
            <li key={name}><span className={`pr-doc-ic is-${kind || 'pdf'}`}><Icon name={kind === 'mail' ? 'mail' : kind === 'erp' ? 'layers' : 'doc'} /></span><b>{name}</b><small>{src}</small></li>
          ))}
        </ul>
        {stage < 2 && <p className="pr-note" key={stage}>{scene.notes[stage]}</p>}
        <div className={`pr-chips${stage >= 1 ? ' is-in' : ''}`}>
          {scene.chips.map(([k, v], i) => <span key={k + v} style={{ '--i': i }}>{k} <b>{v}</b></span>)}
        </div>
        <div className={`pr-data${stage >= 2 ? ' is-in' : ''}`}>
          {scene.table ? (
            <div className="pr-tbl">
              <table>
                <thead><tr>{scene.table.head.map(([h, num]) => <th key={h} className={num ? 'num' : undefined}>{h}</th>)}</tr></thead>
                <tbody>
                  {scene.table.rows.map((row, r) => (
                    <tr key={row[0][0] + r} style={{ '--i': r }}>
                      {row.map(([v, cls], c) => <td key={c} className={`${cls.includes('num') ? 'num ' : ''}${tone(cls)}`}>{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <ul className="pr-list">
              {scene.list.map(([k, v, pill, kind], i) => (
                <li key={k + v} style={{ '--i': i }}><b>{k}</b><span>{v}</span><em className={`is-${kind}`}>{pill}</em></li>
              ))}
            </ul>
          )}
        </div>
        <p className={`pr-callout${stage >= 3 ? ' is-in' : ''}`}><Icon name="alert" />{scene.callout}</p>
        <p className={`pr-erp${stage >= 4 ? ' is-in' : ''}`}><Icon name="check" /><span>{scene.erp[0]}</span><em>{scene.erp[1]}</em></p>
      </div>
    </figure>
  );
}

export default function PrWorkflows({ workflows }) {
  const [pick, setPick] = useState(0);
  const [more, setMore] = useState(false);
  const listRef = useRef(null);
  const panel = workflows.panels[pick];
  useEffect(() => { setMore(false); }, [pick]);

  // A link to a workflow's #id (e.g. #supplier-onboarding) opens its tab.
  useEffect(() => {
    const open = () => {
      const at = workflows.panels.findIndex((p) => `#${p.id}` === window.location.hash);
      if (at >= 0) {
        setPick(at);
        document.getElementById('workflows')?.scrollIntoView();
      }
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, [workflows.panels]);

  const onKeyDown = (event, i) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const to = (i + step + workflows.tabs.length) % workflows.tabs.length;
    setPick(to);
    listRef.current.children[to].focus();
  };

  return (
    <section className="sec pr-flows" id="workflows">
      <div className="wrap">
        <Head kicker={workflows.kicker} heading={workflows.heading} lede={workflows.lede} />
        <div className="pr-tabs" role="tablist" aria-label="Procurement workflows" ref={listRef}>
          {workflows.tabs.map((t, i) => (
            <button key={t} type="button" role="tab" id={`pr-tab-${workflows.panels[i].id}`} aria-controls={workflows.panels[i].id} aria-selected={i === pick} tabIndex={i === pick ? 0 : -1} onClick={() => setPick(i)} onKeyDown={(e) => onKeyDown(e, i)}>
              {t}
            </button>
          ))}
        </div>

        <article className="pr-panel" id={panel.id} role="tabpanel" aria-labelledby={`pr-tab-${panel.id}`} key={panel.id}>
          <div className="pr-panel-copy">
            <h3>{panel.title}</h3>
            <p className="pr-answer">{panel.answer}</p>
            <ol className="pr-flow" aria-label="Workflow">{panel.flow.map((x) => <li key={x}>{x}</li>)}</ol>
            <button type="button" className="pr-more" aria-expanded={more} aria-controls={`${panel.id}-benefits`} onClick={() => setMore((v) => !v)}>
              {more ? 'Show less' : 'Read more'}<Icon name={more ? 'x' : 'plus'} />
            </button>
            <ul className="pr-benefits" id={`${panel.id}-benefits`} hidden={!more}>{panel.benefits.map((b) => <li key={b}><Icon name="check" />{b}</li>)}</ul>
            <p className="pr-links">
              {panel.links.map(([label, href]) => (isLink(href)
                ? <a key={href} href={href}>{label.replace(/\s*→$/, '')}<Icon name="arr" /></a>
                : <a key={href} href={href} target="_blank" rel="noopener noreferrer">{label.replace(/\s*→$/, '')}<Icon name="arr" /></a>))}
            </p>
          </div>
          <Scene scene={panel.scene} />
        </article>
      </div>
    </section>
  );
}
