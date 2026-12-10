import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { Head, Html } from '../industry/parts';
import { SERVER } from '../salesorder/ssr';

// "Paperwork is now part of the product." The three facts in one unequal
// layout, each drawn from its own words:
// - Oct 2026 (the large dark tile): two mill certificates at the EU border.
//   One shows the melt-and-pour country and the heat number and goes
//   through; the other has no melt-and-pour country and is rejected.
// - 1 cert: the certification chain from melt to coating with one link
//   missing, and the domestic claim it voids.
// - 45%: how one maker's orders arrive (email 45%, fax 17%, the rest
//   unmarked) and its processing time cut by 38%, both on true scales.
// The [1] [3] [4] source markers are left out of the figures' lines (the
// sources list stays at the foot of the page).

const NOTE = /<sup>.*?<\/sup>/g;

function Cert({ ok }) {
  return (
    <div className={`sx-ce${ok ? ' is-ok' : ' is-no'}`}>
      <div className="sx-ce-head"><Icon name="doc" /><span>Mill certificate</span></div>
      <div className={`sx-ce-row${ok ? '' : ' is-bad'}`}>
        <span>Melt &amp; pour country</span>
        <i className={`sx-ce-v${ok ? '' : ' is-empty'}`} />
        <b className="sx-ce-m"><Icon name={ok ? 'check' : 'x'} /></b>
      </div>
      <div className="sx-ce-row">
        <span>Heat number</span>
        <i className="sx-ce-v" />
        <b className="sx-ce-m"><Icon name="check" /></b>
      </div>
      <p className="sx-ce-st">{ok ? 'Accepted' : 'Rejected'}</p>
    </div>
  );
}

export default function SxProof({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.25, once: true });
  const on = SERVER || reduce || seen;
  const [eu, chain, mix] = s.items;
  const text = (x) => x.text.replace(NOTE, '');
  // the channel mix and the time cut, read from the figure and its line
  const email = parseInt(mix.n, 10);
  const fax = Number((mix.text.match(/plus (\d+)%/) || [])[1] || 0);
  const cut = Number((mix.text.match(/by (\d+)%/) || [])[1] || 0);

  return (
    <section className={`sec sx-proof-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`sx-proof${on ? ' is-on' : ''}`} ref={ref}>
          {/* Oct 2026: the EU border */}
          <article className="sx-pt sx-pt-eu">
            <p className="sx-pt-fig">{eu.n}</p>
            <Html className="sx-pt-txt" html={text(eu)} />
            <div className="sx-eu" aria-hidden="true">
              <Cert ok />
              <Cert ok={false} />
            </div>
          </article>

          {/* 1 cert: the chain from melt to coating */}
          <article className="sx-pt sx-pt-chain">
            <div className="sx-pt-top">
              <p className="sx-pt-fig">{chain.n}</p>
              <div className="sx-chain" aria-hidden="true">
                <div className="sx-chain-row">
                  <span className="sx-chain-end">Melt</span>
                  <span className="sx-chain-links">
                    {[0, 1, 2, 3, 4].map((i) => <i key={i} className={i === 2 ? 'is-gap' : undefined} style={{ '--i': i }} />)}
                  </span>
                  <span className="sx-chain-end">Coating</span>
                </div>
                <p className="sx-chain-claim"><Icon name="x" /><s>Domestic claim</s></p>
              </div>
            </div>
            <Html className="sx-pt-txt" html={text(chain)} />
          </article>

          {/* 45%: how orders arrive, and the time cut */}
          <article className="sx-pt sx-pt-mix">
            <div className="sx-pt-top">
              <p className="sx-pt-fig">{mix.n}</p>
              <div className="sx-mix" aria-hidden="true">
                <div className="sx-mix-bar">
                  <i className="m-email" style={{ width: `${email}%` }} />
                  <i className="m-fax" style={{ width: `${fax}%` }} />
                </div>
                <p className="sx-mix-key"><span className="m-email">Email {email}%</span><span className="m-fax">Fax {fax}%</span></p>
                <div className="sx-mix-time">
                  <span>Processing time</span>
                  <span className="sx-mix-track"><i style={{ width: `${100 - cut}%` }} /></span>
                  <b>−{cut}%</b>
                </div>
              </div>
            </div>
            <Html className="sx-pt-txt" html={text(mix)} />
          </article>
        </div>
      </div>
    </section>
  );
}
