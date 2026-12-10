import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head, onTabKeys, useCycle } from '../industry/parts';
import { useInView } from '../../hooks/useHomeMotion';
import keepInPlace from '../../utils/keepInPlace';

// "Your quality, CSR and finance teams spend the day checking what a bot
// could check." The six problems as a drawer of file folders: their titles
// on the folder tabs along the top, and the front folder open below it, the
// problem and what it costs on the left, "With Star" (the fix and its tags)
// on the right. The folders come to the front by themselves on wider
// screens until someone picks one. Every folder's contents are rendered,
// stacked in one place (the hidden ones invisible), so all the words are in
// the HTML and the height never changes. On a phone the tabs run down the
// page and the folder opens right under the tapped one (CSS order, --at).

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

export default function SxFolders({ s, band = false }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.3 });
  const wide = useWide('(min-width: 901px)');
  const [at, pick, held] = useCycle(s.items.length, 7000, onScreen && wide);
  const auto = onScreen && wide && !held;

  return (
    <section className={`sec sx-fold-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`sx-fold${auto ? ' is-auto' : ''}`} ref={ref} style={{ '--at': at }}>
          <div className="sx-fold-tabs" role="tablist" aria-label={s.eyebrow}>
            {s.items.map((x, i) => (
              <button
                key={x.title}
                type="button"
                role="tab"
                id={`sx-fold-t${i}`}
                aria-controls={`sx-fold-p${i}`}
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                className={`sx-fold-tab${i === at ? ' is-on' : ''}`}
                style={{ '--i': i }}
                onClick={(e) => { keepInPlace(e.currentTarget); pick(i); }}
                onKeyDown={(e) => onTabKeys(e, s.items.length, at, pick)}
              >
                <span className="sx-fold-tab-top" aria-hidden="true">
                  <span className="sx-fold-tab-no">{no(i)}</span>
                  <span className="sx-fold-tab-ic"><Glyph emoji={x.icon} /></span>
                </span>
                <span className="sx-fold-tab-t">{x.title}</span>
                {i === at && <span className="sx-fold-tab-bar" aria-hidden="true" key={at} />}
              </button>
            ))}
          </div>

          <div className="sx-fold-body">
            {s.items.map((x, i) => (
              <div
                key={x.title}
                role="tabpanel"
                id={`sx-fold-p${i}`}
                aria-labelledby={`sx-fold-t${i}`}
                aria-hidden={i === at ? undefined : 'true'}
                className={`sx-fold-panel${i === at ? ' is-on' : ''}`}
              >
                <div className="sx-fold-now">
                  <h3>{x.title}</h3>
                  <p className="sx-fold-text">{x.text}</p>
                  <p className="sx-fold-cost"><Icon name="alert" />{x.cost}</p>
                </div>
                <div className="sx-fold-star">
                  <p className="sx-fold-lab"><span aria-hidden="true"><Icon name="check" /></span>{x.fixLabel}</p>
                  <p className="sx-fold-fix">{x.fix}</p>
                  {x.tags.length > 0 && (
                    <ul className="sx-fold-tags">{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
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
