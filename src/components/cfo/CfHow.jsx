import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head, Tabs, useCycle } from './parts';

// "How it works": the five steps as a pipeline from inbox to ERP. A pulse
// runs along the line to the current step; under it, that step's words
// beside a small drawing of the invoice at that stage. Steps advance on
// their own while on screen until the visitor picks one.

function Scene({ step }) {
  if (step === 0) {
    return (
      <div className="cf-scn cf-scn-inbox" aria-hidden="true">
        <span className="cf-scn-src"><Icon name="mail" /></span>
        <span className="cf-scn-src"><Icon name="upload" /></span>
        <span className="cf-scn-src"><Icon name="layers" /></span>
        <div className="cf-scn-stack"><i /><i /><i /></div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="cf-scn cf-scn-doc" aria-hidden="true">
        <div className="cf-paper">
          <i className="w60 hl" /><i className="w40" /><i className="w80 hl" /><i className="w70" /><i className="w50 hl" />
        </div>
        <ul className="cf-scn-conf"><li><b /><em style={{ width: '96%' }} /></li><li><b /><em style={{ width: '91%' }} /></li><li><b /><em style={{ width: '88%' }} /></li></ul>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="cf-scn cf-scn-match" aria-hidden="true">
        {['INV', 'PO', 'RC'].map((d) => <span key={d} className="cf-scn-chip">{d}<Icon name="check" /></span>)}
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="cf-scn cf-scn-post" aria-hidden="true">
        <div className="cf-paper"><i className="w60" /><i className="w80" /><i className="w40" /></div>
        <span className="cf-stamp">ERP</span>
      </div>
    );
  }
  return (
    <div className="cf-scn cf-scn-report" aria-hidden="true">
      {[40, 58, 50, 72, 66, 88].map((h, i) => <em key={h} style={{ height: `${h}%`, '--d': `${i * 80}ms` }} />)}
    </div>
  );
}

export default function CfHow({ how }) {
  const ref = useRef(null);
  const [at, pick] = useCycle(ref, how.steps.length, 4200);
  const ids = (i) => ({ tab: `cf-step-t${i}`, panel: `cf-step-p${i}` });
  return (
    <section className="sec cf-how" id="how">
      <div className="wrap" ref={ref}>
        <Head kicker={how.kicker} heading={how.heading} lede={how.lede} />
        <div className="cf-pipe" style={{ '--at': at, '--n': how.steps.length }}>
          <div className="cf-pipe-line" aria-hidden="true"><i /></div>
          <Tabs
            className="cf-pipe-steps"
            label={how.heading}
            items={how.steps}
            value={at}
            onChange={pick}
            ids={ids}
            render={([name], i) => <><span className={i < at ? 'is-done' : ''}>{i < at ? <Icon name="check" /> : i + 1}</span><b>{name}</b></>}
          />
        </div>
        {how.steps.map(([name, text], i) => (
          <div key={name} className="cf-step" role="tabpanel" id={ids(i).panel} aria-labelledby={ids(i).tab} hidden={i !== at}>
            <div>
              <p className="cf-step-no">{String(i + 1).padStart(2, '0')}</p>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
            <Scene step={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
