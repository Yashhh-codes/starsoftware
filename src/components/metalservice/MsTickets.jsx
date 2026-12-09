import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head, onTabKeys, useCycle } from '../industry/parts';
import { useInView } from '../../hooks/useHomeMotion';
import keepInPlace from '../../utils/keepInPlace';

// "Your best people spend the day checking what a bot could check." The six
// problems as a stack of ticket stubs (number, icon, title); the chosen one
// opens beside them as the full job ticket: the problem, what it costs
// (stamped in red), a perforated tear line with notches, then the "With
// Star" stub with the fix and its tags. The stubs step through by themselves
// on wide screens until someone picks one. Every ticket is rendered, stacked
// in one place (the hidden ones invisible), so all the words are in the HTML
// and the height never changes. On a phone the ticket opens right under the
// tapped stub (CSS order, from --at).

function useWide(query) {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setWide(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return wide;
}

const no = (i) => String(i + 1).padStart(2, '0');

export default function MsTickets({ s, band = false }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.3 });
  const wide = useWide('(min-width: 901px)');
  const [at, pick, held] = useCycle(s.items.length, 6500, onScreen && wide);
  const auto = onScreen && wide && !held;

  return (
    <section className={`sec ms-tix-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} center />
        <div className={`ms-tix${auto ? ' is-auto' : ''}`} ref={ref} style={{ '--at': at }}>
          <div className="ms-tix-list" role="tablist" aria-label={s.eyebrow} aria-orientation="vertical">
            {s.items.map((x, i) => (
              <button
                key={x.title}
                type="button"
                role="tab"
                id={`ms-tix-t${i}`}
                aria-controls={`ms-tix-p${i}`}
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                className={`ms-tix-tab${i === at ? ' is-on' : ''}`}
                style={{ '--i': i }}
                onClick={(e) => { keepInPlace(e.currentTarget); pick(i); }}
                onKeyDown={(e) => onTabKeys(e, s.items.length, at, pick)}
              >
                <span className="ms-tix-tab-no" aria-hidden="true">{no(i)}</span>
                <span className="ms-tix-tab-ic" aria-hidden="true"><Glyph emoji={x.icon} /></span>
                <span className="ms-tix-tab-t">{x.title}</span>
                {i === at && <span className="ms-tix-tab-bar" aria-hidden="true" key={at} />}
              </button>
            ))}
          </div>

          <div className="ms-tix-panels">
            {s.items.map((x, i) => (
              <div
                key={x.title}
                role="tabpanel"
                id={`ms-tix-p${i}`}
                aria-labelledby={`ms-tix-t${i}`}
                aria-hidden={i === at ? undefined : 'true'}
                className={`ms-tix-card${i === at ? ' is-on' : ''}`}
              >
                <div className="ms-tix-main">
                  <div className="ms-tix-top">
                    <span className="ms-tix-ic" aria-hidden="true"><Glyph emoji={x.icon} /></span>
                    <h3>{x.title}</h3>
                    <span className="ms-tix-no" aria-hidden="true">{no(i)}</span>
                  </div>
                  <p className="ms-tix-text">{x.text}</p>
                  <p className="ms-tix-cost"><Icon name="alert" />{x.cost}</p>
                </div>
                <div className="ms-tix-stub">
                  <p className="ms-tix-lab"><span className="ms-tix-seal" aria-hidden="true"><Icon name="check" /></span>{x.fixLabel}</p>
                  <p className="ms-tix-fix">{x.fix}</p>
                  {x.tags.length > 0 && (
                    <ul className="ms-tix-tags">{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
