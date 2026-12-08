import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head, useCycle } from '../industry/parts';
import { useInView } from '../../hooks/useHomeMotion';

// "Live in weeks. Your ERP stays exactly where it is.": the three steps as
// a player. The steps are a list on the left (the one playing marked, its
// bar filling); beside them a stage window plays that moment: the RFQ
// email's attachments going to Star, the pages read and checked against
// each other, the estimator approving and the quote landing in the ERP.
// The ERP sits at the stage's side the whole time and never moves. The
// steps advance by themselves until one is picked. The stage's labels are
// the steps' own words; the stage is decoration, the list carries the text.

const FILES = ['Drawings', 'Spec books', 'BOMs', 'Addenda'];
const CHECKS = ['Drawings', 'BOM', 'Spec book'];
const DRAFT = ['Draft quote', 'Requirement list', 'Drafted RFIs'];

function Scene({ i, on }) {
  const cls = `mf-scene s-${i + 1}${on ? ' is-on' : ''}`;
  if (i === 0) {
    return (
      <div className={cls}>
        <div className="mf-mail">
          <p className="mf-mail-h"><span className="mf-mail-ic"><Icon name="mail" /></span><i /><b><Icon name="arr" /></b></p>
          <i className="mf-mail-line" /><i className="mf-mail-line short" />
          <ul>{FILES.map((f, k) => <li key={f} style={{ '--k': k }}><Icon name="doc" />{f}</li>)}</ul>
        </div>
        <span className="mf-scene-arrow"><Icon name="arr" /></span>
        <div className="mf-tray"><svg className="mf-tray-star" viewBox="0 0 20 20"><path d="M10 2.2l2.3 4.9 5.3.7-3.9 3.7 1 5.3L10 14.2l-4.7 2.6 1-5.3-3.9-3.7 5.3-.7z" fill="currentColor" /></svg><b>Star</b><span className="mf-tray-n">{FILES.map((f, k) => <i key={f} style={{ '--k': k }} />)}</span></div>
      </div>
    );
  }
  if (i === 1) {
    return (
      <div className={cls}>
        <div className="mf-pages">
          {CHECKS.map((c, k) => (
            <div key={c} className="mf-pg" style={{ '--k': k }}>
              <b>{c}</b><i /><i /><i className="short" />
              <span className="mf-pg-ok"><Icon name="check" /></span>
            </div>
          ))}
          <span className="mf-pages-scan" />
        </div>
        <p className="mf-compare"><span style={{ '--k': 0 }}><Icon name="clock" />Past work</span><span style={{ '--k': 1 }}><Icon name="check" />Rates</span></p>
      </div>
    );
  }
  return (
    <div className={cls}>
      <div className="mf-approve">
        <p className="mf-approve-h"><span className="mf-approve-av"><Icon name="user" /></span><i /></p>
        <ul>{DRAFT.map((d, k) => <li key={d} style={{ '--k': k }}><span>{d}</span><Icon name="check" /></li>)}</ul>
        <p className="mf-approve-go"><i /><b><Icon name="check" /></b></p>
      </div>
    </div>
  );
}

export default function MfSteps({ s, band = false }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.3 });
  const [at, pick] = useCycle(s.steps.length, 5200, onScreen);

  return (
    <section className={`sec mf-steps${band ? ' is-band' : ''}`} ref={ref}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="mf-player">
          <ol className="mf-step-list">
            {s.steps.map((x, i) => (
              <li key={x.title} className={i === at ? 'is-on' : i < at ? 'is-past' : undefined}>
                <span className="mf-step-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="mf-step-c">
                  {/* the button covers the whole item (see the CSS) */}
                  <h3><button type="button" aria-pressed={i === at} onClick={() => pick(i)}>{x.title}</button></h3>
                  <p>{x.text}</p>
                </div>
                <span className="mf-step-bar" aria-hidden="true"><i /></span>
              </li>
            ))}
          </ol>
          <div className="mf-stage" aria-hidden="true">
            <div className="mf-stage-bar"><span className="mf-dots"><i /><i /><i /></span></div>
            <div className="mf-stage-body">
              <div className="mf-scenes">
                {s.steps.map((x, i) => <Scene key={x.title} i={i} on={i === at} />)}
              </div>
              <div className={`mf-erp${at === s.steps.length - 1 ? ' is-in' : ''}`}>
                <p><Icon name="layers" /><b>Your ERP</b></p>
                <span className="mf-erp-new"><Icon name="check" />{DRAFT[0]}</span>
                {Array.from({ length: 8 }, (_, k) => <i key={k} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
