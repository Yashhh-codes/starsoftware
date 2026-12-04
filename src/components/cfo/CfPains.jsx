import React from 'react';
import Icon from '../home/Icon';
import { Head, Tabs } from './parts';

// "Sound familiar?": the eight things finance leaders say, one at a time.
// Down the left, who said it; on the right, their words as a speech bubble,
// then what it costs today and the fix, drawn as a before and after.
export default function CfPains({ problems }) {
  const [at, setAt] = React.useState(0);
  const n = problems.items.length;
  const ids = (i) => ({ tab: `cf-pain-t${i}`, panel: `cf-pain-p${i}` });
  return (
    <section className="sec cf-pains" id="problems">
      <div className="wrap">
        <Head kicker={problems.kicker} heading={problems.heading} lede={problems.lede} />
        <div className="cf-pain-grid">
          <Tabs
            className="cf-pain-who"
            label={problems.heading}
            items={problems.items}
            value={at}
            onChange={setAt}
            ids={ids}
            orientation="vertical"
            render={(p, i) => <><em>{String(i + 1).padStart(2, '0')}</em><b>{p.who}</b></>}
          />
          {problems.items.map((p, i) => (
            <div key={p.quote} className="cf-pain" role="tabpanel" id={ids(i).panel} aria-labelledby={ids(i).tab} hidden={i !== at}>
              <figure className="cf-bubble">
                <blockquote>{p.quote}</blockquote>
                <figcaption><Icon name="user" />{p.who}</figcaption>
              </figure>
              <div className="cf-pain-ba">
                <div className="cf-pain-cost">
                  <span className="cf-mark is-bad"><Icon name="x" /></span>
                  <p>{p.cost}</p>
                </div>
                <span className="cf-pain-arrow" aria-hidden="true"><Icon name="right" /></span>
                <div className="cf-pain-fix">
                  <span className="cf-mark is-good"><Icon name="check" /></span>
                  <p><b>{problems.fixLabel}</b> {p.fix}</p>
                </div>
              </div>
              <div className="cf-pager">
                <button type="button" onClick={() => setAt((i - 1 + n) % n)} aria-label="Previous"><Icon name="left" /></button>
                <span>{i + 1} / {n}</span>
                <button type="button" onClick={() => setAt((i + 1) % n)} aria-label="Next"><Icon name="right" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
