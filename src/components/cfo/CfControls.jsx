import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head, Tabs, useCycle } from './parts';

// "Controls, risk and audit": the six controls as a ring of checkpoints
// around one transaction (a rule written once runs on every one). The
// chosen control lights up and a ray reaches it from the document; its
// words open beside the ring. It steps round on its own until picked.
const ICONS = ['user', 'trace', 'shield', 'checkSquare', 'list', 'layers'];

export default function CfControls({ controls }) {
  const ref = useRef(null);
  const n = controls.items.length;
  const [at, pick] = useCycle(ref, n, 3800);
  const ids = (i) => ({ tab: `cf-ctl-t${i}`, panel: `cf-ctl-p${i}` });
  return (
    <section className="sec cf-ctl" id="controls">
      <div className="wrap">
        <Head kicker={controls.kicker} heading={controls.heading} lede={controls.lede} />
        <div className="cf-ctl-grid" ref={ref}>
          <div className="cf-ring" style={{ '--n': n, '--at': at }}>
            <svg className="cf-ring-svg" viewBox="0 0 400 400" aria-hidden="true">
              <circle cx="200" cy="200" r="150" />
              <line x1="200" y1="200" x2="200" y2="50" style={{ transform: `rotate(${(360 / n) * at}deg)` }} />
            </svg>
            <div className="cf-ring-doc" aria-hidden="true"><Icon name="doc" /></div>
            <Tabs
              className="cf-ring-nodes"
              label={controls.heading}
              items={controls.items}
              value={at}
              onChange={pick}
              ids={ids}
              render={([title], i) => <><span><Icon name={ICONS[i] || 'shield'} /></span><b>{title}</b></>}
            />
          </div>
          {controls.items.map(([title, text], i) => (
            <div key={title} className="cf-ctl-card" role="tabpanel" id={ids(i).panel} aria-labelledby={ids(i).tab} hidden={i !== at}>
              <span className="cf-ctl-ic"><Icon name={ICONS[i] || 'shield'} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="cf-ctl-dots" aria-hidden="true">
                {controls.items.map(([t], k) => <i key={t} className={k === i ? 'on' : ''} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
