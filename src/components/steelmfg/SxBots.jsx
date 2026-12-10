import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Head, onTabKeys, useCycle } from '../industry/parts';
import { useInView } from '../../hooks/useHomeMotion';
import keepInPlace from '../../utils/keepInPlace';

// "Reads, checks, remembers, decides. From melt shop to cash." The five bots
// on a rail down the left (each bot's name and what it handles). Beside the
// rail, the chosen bot: its title, words, four points and two results; and
// its worked example (the page's own), run top to bottom: the document that
// came in, a scanner band where the bot passes over it, and the record the
// bot writes, line by line, ok or flagged, with its last two notes. The bots
// take turns by themselves on wide screens until someone picks one. Every
// bot's panel is rendered, stacked in one place (the hidden ones invisible),
// so all the words are in the HTML and the height never changes.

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

function Run({ flow }) {
  const { doc, out } = flow;
  const warned = out.rows.some((r) => r.mark === 'warn');
  return (
    <div className={`sx-run${warned ? ' is-warn' : ''}`} aria-hidden="true">
      <div className="sx-run-doc">
        <div className="sx-run-head"><Icon name="doc" /><b>{doc.title}</b><span>{doc.tag}</span></div>
        <dl>
          {doc.lines.map(([k, v], i) => (
            <div key={k} style={{ '--i': i }}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
      <div className="sx-run-scan">
        <i className="sx-run-beam" />
        <span className="sx-run-bot"><Icon name="pulse" />{flow.bot}</span>
      </div>
      <div className="sx-run-out">
        <div className="sx-run-head"><b>{out.title}</b><span className={warned ? 'is-warn' : undefined}>{out.tag}</span></div>
        <ul>
          {out.rows.map((r, i) => (
            <li key={r.k} className={`m-${r.mark}`} style={{ '--i': i }}>
              <span>{r.k}</span><b>{r.v}</b><i><Icon name={r.mark === 'warn' ? 'alert' : 'check'} /></i>
            </li>
          ))}
        </ul>
        <p className="sx-run-foot">{out.foot.map((f) => <span key={f}>{f}</span>)}</p>
      </div>
    </div>
  );
}

export default function SxBots({ s, band = false }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.3 });
  const wide = useWide('(min-width: 1025px)');
  const [at, pick, held] = useCycle(s.tabs.length, 9000, onScreen && wide);
  const auto = onScreen && wide && !held;

  return (
    <section className={`sec sx-bots-sec${band ? ' is-band' : ''}`} id={s.id || 'bots'}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`sx-bots${auto ? ' is-auto' : ''}`} ref={ref}>
          <div className="sx-bots-rail" role="tablist" aria-label={s.eyebrow} aria-orientation="vertical">
            {s.tabs.map((t, i) => (
              <button
                key={t.label}
                type="button"
                role="tab"
                id={`sx-bot-t${i}`}
                aria-controls={`sx-bot-p${i}`}
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                className={`sx-bots-tab${i === at ? ' is-on' : ''}`}
                onClick={(e) => { keepInPlace(e.currentTarget); pick(i); }}
                onKeyDown={(e) => onTabKeys(e, s.tabs.length, at, pick)}
              >
                <span className="sx-bots-tab-k">{t.kicker}</span>
                <span className="sx-bots-tab-l">{t.label}</span>
                {i === at && <span className="sx-bots-tab-bar" aria-hidden="true" key={at} />}
              </button>
            ))}
          </div>

          <div className="sx-bots-panels">
            {s.tabs.map((t, i) => (
              <div
                key={t.label}
                role="tabpanel"
                id={`sx-bot-p${i}`}
                aria-labelledby={`sx-bot-t${i}`}
                aria-hidden={i === at ? undefined : 'true'}
                className={`sx-bots-panel${i === at ? ' is-on' : ''}`}
              >
                <div className="sx-bots-copy">
                  <p className="sx-bots-kicker">{t.kicker}</p>
                  <h3>{t.title}</h3>
                  <p className="sx-bots-text">{t.text}</p>
                  <ul className="sx-bots-points">
                    {t.bullets.map((b) => <li key={b}><Icon name="check" />{b}</li>)}
                  </ul>
                  <div className="sx-bots-res">
                    {t.results.map(([big, small]) => <p key={big}><b>{big}</b><span>{small}</span></p>)}
                  </div>
                </div>
                <Run flow={t.flow} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
