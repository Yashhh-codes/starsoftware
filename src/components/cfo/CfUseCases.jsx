import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Head, Html, Tabs } from './parts';
import { keepIdsHtml } from '../../utils/keepIds';

// The 21 use cases, behind the Star team's five areas. Inside an area the
// cases are a short list (each marked Simple or Complex); the chosen one
// opens beside it: the problem, what Star does, the agent's own log line
// drawn as a dark ticket, and the result to measure. The hero's links
// (#uc-ap, #uc-ar ...) open the matching area. In one column each case opens
// right under its line in the list (CSS order, from --i).

function Area({ area, labels, active }) {
  const [at, setAt] = useState(0);
  const pid = (i) => ({ tab: `${area.id}-c${i}`, panel: `${area.id}-d${i}` });
  return (
    <div className="cf-uc-area" role="tabpanel" id={area.id} aria-labelledby={`${area.id}-tab`} hidden={!active}>
      <Html className="cf-uc-intro" html={area.intro} />
      <div className="cf-uc-grid">
        <Tabs
          className="cf-uc-list"
          label={area.tab}
          items={area.cases}
          value={at}
          onChange={setAt}
          ids={pid}
          orientation="vertical"
          render={(x) => <><span className={`cf-lvl is-${x.lvl.toLowerCase()}`}>{x.lvl}</span><b>{x.title}</b><Icon name="arr" /></>}
        />
        {area.cases.map((x, i) => (
          <article key={x.title} className="cf-uc" role="tabpanel" id={pid(i).panel} aria-labelledby={pid(i).tab} hidden={i !== at} style={{ '--i': i }}>
            <span className={`cf-lvl is-${x.lvl.toLowerCase()}`}>{x.lvl}</span>
            <h3>{x.title}</h3>
            <dl>
              <div><dt>{labels.problem}</dt><dd>{x.problem}</dd></div>
              <div><dt>{labels.does}</dt><dd>{x.does}</dd></div>
            </dl>
            {x.mini && (
              <div className="cf-ticket">
                <span className="cf-ticket-dot" aria-hidden="true" />
                <Html html={keepIdsHtml(x.mini)} />
              </div>
            )}
            <p className="cf-uc-num"><Icon name="pulse" />{x.num}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function CfUseCases({ useCases }) {
  const { areas } = useCases;
  const [at, setAt] = useState(0);
  const ref = useRef(null);

  // Open the area a #uc-… link points at (from the hero, or on arrival).
  useEffect(() => {
    const open = () => {
      const i = areas.findIndex((a) => `#${a.id}` === window.location.hash);
      if (i < 0) return;
      setAt(i);
      requestAnimationFrame(() => ref.current?.scrollIntoView({ block: 'start' }));
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, [areas]);

  return (
    <section className="sec cf-ucs" id="use-cases" ref={ref}>
      <div className="wrap">
        <Head kicker={useCases.kicker} heading={useCases.heading} lede={useCases.lede} />
        <Tabs
          className="cf-uc-tabs"
          label={useCases.tabsLabel}
          items={areas}
          value={at}
          onChange={setAt}
          ids={(i) => ({ tab: `${areas[i].id}-tab`, panel: areas[i].id })}
          render={(a) => <>{a.tab}<em>{a.cases.length}</em></>}
        />
        {areas.map((a, i) => <Area key={a.id} area={a} labels={useCases.labels} active={i === at} />)}
      </div>
    </section>
  );
}
