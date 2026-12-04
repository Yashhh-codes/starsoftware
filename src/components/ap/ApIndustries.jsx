import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../home/Icon';
import { Head } from './parts';

// By industry: the three industries are photo tabs; the chosen one opens
// below with its text, what it covers and its page. A link to an
// industry's #id opens that industry.
export default function ApIndustries({ industries }) {
  const { hash } = useLocation();
  const [pick, setPick] = useState(0);
  useEffect(() => {
    const at = industries.items.findIndex((x) => `#${x.id}` === hash);
    if (at >= 0) setPick(at);
  }, [hash, industries.items]);
  const ind = industries.items[pick];
  const [label, href] = ind.link;

  return (
    <section className="sec ax-ind" id="ap-automation-by-industry">
      <div className="wrap">
        <Head kicker={industries.kicker} heading={industries.heading} lede={industries.lede} />
        <div className="ax-ind-tabs" role="tablist" aria-label="Industries">
          {industries.items.map((x, i) => (
            <button key={x.id} id={x.id} type="button" role="tab" aria-selected={i === pick} aria-controls="ax-ind-panel" onClick={() => setPick(i)}>
              <img src={x.photo} alt="" loading="lazy" width="1088" height="608" />
              <span>{x.name}</span>
            </button>
          ))}
        </div>
        <div className="ax-ind-panel" id="ax-ind-panel" role="tabpanel" key={pick}>
          <div>
            <h3>{ind.title}</h3>
            <p>{ind.text}</p>
          </div>
          <div>
            <ul>{ind.points.map((p) => <li key={p}><Icon name="check" />{p}</li>)}</ul>
            {href.startsWith('/')
              ? <Link className="ax-link" to={href}>{label}<Icon name="arr" /></Link>
              : <a className="ax-link" href={href}>{label}<Icon name="arr" /></a>}
          </div>
        </div>
      </div>
    </section>
  );
}
