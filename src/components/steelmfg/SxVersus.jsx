import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "A digital PDF isn't a digital process." The comparison as a real table,
// ruled like a mill test report: heavy rules top and bottom, hairlines
// between rows. Manual entry in grey with a clock, template OCR in red with a
// cross, and STAR AI BOTS on a green band with a pass tick on every row (the
// ticks land row by row as the table comes into view). On phones each row
// becomes a block: the criterion, STAR's answer, then the two old ways side
// by side, each labelled.

export default function SxVersus({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.2, once: true });
  const on = SERVER || reduce || seen;
  const [c0, c1, c2] = s.cols;

  return (
    <section className={`sec sx-vs-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`sx-vs${on ? ' is-on' : ''}`} ref={ref}>
          <table className="sx-vs-table">
            <colgroup><col className="c-k" /><col /><col /><col className="c-s" /></colgroup>
            <thead>
              <tr>
                <td className="sx-vs-corner" />
                <th scope="col" className="v-0"><span><Icon name="clock" />{c0}</span></th>
                <th scope="col" className="v-1"><span><Icon name="x" />{c1}</span></th>
                <th scope="col" className="v-2"><span><Icon name="check" />{c2}</span></th>
              </tr>
            </thead>
            <tbody>
              {s.rows.map(([crit, a, b, c], r) => (
                <tr key={crit} style={{ '--r': r }}>
                  <th scope="row">{crit}</th>
                  <td className="v-0" data-col={c0}>{a}</td>
                  <td className="v-1" data-col={c1}>{b}</td>
                  <td className="v-2" data-col={c2}><span className="sx-vs-pass"><i aria-hidden="true"><Icon name="check" /></i>{c}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
