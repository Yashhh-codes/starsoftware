import React, { useEffect, useMemo, useState } from 'react';
import Icon from '../home/Icon';
import { Head, tabKeys, UC_EVENT } from './parts';
import keepInPlace from '../../utils/keepInPlace';
import { keepIds } from '../../utils/keepIds';

// The sixteen use cases, by area: the four areas are tabs; inside an area
// the four cases are listed on the left (simple first, then complex) and
// the chosen one opens on the right: the problem, what the bot does, the
// bot's own log of the job, and what changes. The hero's job links open an
// area here (see openUseCase in parts.jsx).

function Log({ lines }) {
  return (
    <div className="op-log" aria-label="Example run">
      <div className="op-log-bar" aria-hidden="true"><i /><i /><i /></div>
      <pre>
        {lines.map((parts, i) => (
          // eslint-disable-next-line react/no-array-index-key
          <span key={i} className="op-log-l" style={{ '--i': i }}>
            {parts.map(([tone, text], k) => (
              // eslint-disable-next-line react/no-array-index-key
              tone ? <span key={k} className={`lg-${tone}`}>{keepIds(text)}</span> : <React.Fragment key={k}>{keepIds(text)}</React.Fragment>
            ))}
            {'\n'}
          </span>
        ))}
      </pre>
    </div>
  );
}

function Area({ area, labels, hidden }) {
  const [at, setAt] = useState(0);
  const key = tabKeys(at, setAt, area.cases.length);
  return (
    <div className="op-uc-area" id={`uc-${area.id}`} role="tabpanel" aria-labelledby={`op-uc-t-${area.id}`} hidden={hidden}>
      <div className="op-uc-list" role="tablist" aria-label={area.name} aria-orientation="vertical">
        {area.cases.map((c, i) => (
          <button
            key={c.title}
            type="button"
            role="tab"
            id={`op-uc-${area.id}-t${i}`}
            aria-selected={i === at}
            aria-controls={`op-uc-${area.id}-p${i}`}
            tabIndex={i === at ? 0 : -1}
            style={{ '--i': i }}
            onClick={(e) => { keepInPlace(e.currentTarget); setAt(i); }}
            onKeyDown={key}
          >
            <span className={`op-lvl lv-${c.lvl.toLowerCase()}`}>{c.lvl}</span>
            <b>{c.title}</b>
            <Icon name="arr" />
          </button>
        ))}
      </div>
      {area.cases.map((c, i) => (
        <article key={c.title} className="op-uc-card" id={`op-uc-${area.id}-p${i}`} role="tabpanel" aria-labelledby={`op-uc-${area.id}-t${i}`} hidden={i !== at} style={{ '--i': i }}>
          <h3>{c.title}</h3>
          <dl>
            <div className="op-uc-prob"><dt>{labels.problem}</dt><dd>{c.problem}</dd></div>
            <div className="op-uc-does"><dt>{labels.does}</dt><dd>{c.does}</dd></div>
          </dl>
          <Log lines={c.mini} />
          <p className="op-uc-num"><Icon name="pulse" />{c.num}</p>
        </article>
      ))}
    </div>
  );
}

export default function OpUseCases({ data }) {
  const ids = useMemo(() => data.areas.map((a) => a.id), [data.areas]);
  const [at, setAt] = useState(() => {
    if (typeof window === 'undefined') return 0;
    const k = ids.indexOf(window.location.hash.replace('#uc-', ''));
    return k >= 0 ? k : 0;
  });
  const key = tabKeys(at, setAt, ids.length);

  // the hero's job links: open the area, then bring it into view
  useEffect(() => {
    const open = (e) => {
      const k = ids.indexOf(e.detail);
      if (k < 0) return;
      setAt(k);
      requestAnimationFrame(() => document.getElementById('use-cases')?.scrollIntoView({ behavior: 'smooth' }));
    };
    window.addEventListener(UC_EVENT, open);
    return () => window.removeEventListener(UC_EVENT, open);
  }, [ids]);

  return (
    <section className="sec op-uc" id="use-cases">
      <div className="wrap">
        <Head kicker={data.kicker} heading={data.heading} lede={data.lede} />
        <div className="op-uc-tabs" role="tablist" aria-label={data.tabsLabel}>
          {data.areas.map((a, i) => (
            <button
              key={a.id}
              type="button"
              role="tab"
              id={`op-uc-t-${a.id}`}
              aria-selected={i === at}
              aria-controls={`uc-${a.id}`}
              tabIndex={i === at ? 0 : -1}
              onClick={() => setAt(i)}
              onKeyDown={key}
            >
              {a.name}
            </button>
          ))}
        </div>
        {data.areas.map((a, i) => <Area key={a.id} area={a} labels={data.labels} hidden={i !== at} />)}
      </div>
    </section>
  );
}
