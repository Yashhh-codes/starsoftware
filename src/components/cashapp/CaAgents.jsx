import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { Link } from 'react-router-dom';
import { Html } from './parts';
import { useFinalLoop, SERVER } from '../salesorder/ssr';

// What Star's agents do, in two blocks under the heading and the Star
// team's answer.
// 1. The agent's worksheet: the Star team's example payment (bot-levels)
//    taken up the four levels, one band each. On the left, the level's
//    words and its AR example; on the right, what the agent did at that
//    level: the fields read, the checks against the ERP and bank file, the
//    customer's history (23 of 24 payments netted freight, drawn as 24
//    squares) and the decision with the action taken. The bands light up
//    in turn.
// 2. One workspace: every agent as a photo tile in one bento, this page's
//    agent the large tile, all standing on the shared base the sublede
//    names (users, integrations, rules, audit trail). The tiles rise in
//    one after another as the block comes on screen, their photos settling
//    from a slight zoom; a light runs along the base.
const go = ([label, href], cls) => (href.startsWith('/') && !href.includes('#')
  ? <Link className={cls} to={href}>{label}</Link>
  : <a className={cls} href={href}>{label}</a>);

function Evidence({ i, steps }) {
  const [read, verify, analyse, decide, act] = steps;
  if (i === 0) {
    const [payer, method, amount] = read[2].split(' · ');
    return (
      <div className="ca-ws-ev">
        <p className="ca-ws-ev-t">{read[1]}</p>
        <div className="ca-ws-fields">
          <span><small>Payer</small>{payer}</span>
          <span><small>Method</small>{method}</span>
          <span><small>Amount</small>{amount}</span>
        </div>
      </div>
    );
  }
  if (i === 1) {
    return (
      <div className="ca-ws-ev">
        <ul className="ca-ws-checks">
          {verify[1].split(' · ').map((c) => <li key={c}><i aria-hidden="true">✓</i>{c}</li>)}
        </ul>
        <p className="ca-ws-ev-sub">{verify[2]}</p>
      </div>
    );
  }
  if (i === 2) {
    const m = analyse[1].match(/(\d+) of (\d+)/);
    const hit = m ? Number(m[1]) : 0;
    const all = m ? Number(m[2]) : 0;
    return (
      <div className="ca-ws-ev">
        <p className="ca-ws-ev-t">{analyse[1]}</p>
        <span className="ca-ws-hist" aria-hidden="true">
          {Array.from({ length: all }, (_, k) => <i key={k} className={k < all - hit && k === Math.floor(all * 0.7) ? 'is-miss' : k === Math.floor(all * 0.7) && hit < all ? 'is-miss' : 'is-hit'} />)}
        </span>
        <p className="ca-ws-ev-sub">{analyse[2]}</p>
      </div>
    );
  }
  return (
    <div className="ca-ws-ev">
      <div className="ca-ws-decision">
        <b>{decide[1]}</b>
        <span>{decide[2]}</span>
      </div>
      <p className="ca-ws-act"><i aria-hidden="true">→</i>{act[1]}</p>
    </div>
  );
}

export default function CaAgents({ agents, anim }) {
  const ref = useRef(null);
  const [n] = useFinalLoop(ref, agents.levels.length, { gap: 1400, hold: 5200 });

  return (
    <section className="sec ca-agents" id="ai-agents">
      <div className="wrap">
        <div className="ca-ag-head">
          <div>
            <p className="ca-kicker">{agents.kicker}</p>
            <h2>{agents.heading}</h2>
          </div>
          <Html className="ca-ag-answer" html={agents.answer} />
        </div>

        <figure className="ca-ws" ref={ref} aria-label={anim.alt}>
          <div className="ca-ws-head" aria-hidden="true">
            <b>{anim.title}</b>
            <span>{anim.steps[0][2]}</span>
          </div>
          <ol className="ca-ws-bands">
            {agents.levels.map(([no, title, desc, ex], i) => (
              <li key={title} className={`ca-ws-band${n > i ? ' is-on' : ''}`}>
                <div className="ca-ws-level">
                  <span className="ca-ws-no" aria-hidden="true">{no}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                    <p className="ca-ws-ex">{ex}</p>
                  </div>
                </div>
                <div aria-hidden="true"><Evidence i={i} steps={anim.steps} /></div>
              </li>
            ))}
          </ol>
          <div className="ca-ws-foot" aria-hidden="true"><span>{anim.foot[0]}</span><span>{anim.foot[1]}</span></div>
        </figure>

        <Workspace agents={agents} />
      </div>
    </section>
  );
}

// Each agent's photo, from the site's own image library: documents, desks,
// metal and samples, with no faces.
const PHOTOS = {
  '/cash-application/': ['/cashapp/img/ca-star.webp', 'A dashboard of applied payments on a monitor in a quiet office'],
  '/ar-automation/#payment-request': ['/cashapp/img/ca-extract.webp', 'A remittance slip with a handwritten note lying on a scanner'],
  '/ar-automation/#collections': ['/cashapp/img/ca-manual.webp', 'Stacks of statements and remittances beside a calculator on a desk'],
  '/ap-automation/': ['/ar/img/ar-agents.webp', 'An invoice feeding through a scanner beside a laptop showing its fields'],
  '/mtr-automation-material-test-certificate-automation/': ['/mtr/img/mtr-try.webp', 'A gloved hand checking a mill test report beside a steel sample'],
  '/coa-automation/': ['/home/img/cert/coa-vials.webp', 'Sample vials in a laboratory tray'],
  '/': ['/home/img/photos/steel-tubes.webp', 'A bundle of steel tubes ready to ship'],
  '/rfq-to-quote/': ['/home/img/photos/rfq-parts-drawing.webp', 'Machined parts resting on their engineering drawings'],
  '/supplier-onboarding-automation/': ['/onboarding/img/ob-pack.webp', 'Supplier documents and a certificate laid out in a folder with a pen'],
};

const BASE_ICONS = ['user', 'layers', 'list', 'trace'];

function Workspace({ agents }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.15, once: true });
  const on = SERVER || reduce || seen;
  // "...with shared users, integrations, rules and audit trail." -> the base
  const base = ['Shared users', 'Integrations', 'Rules', 'Audit trail'];
  return (
    <div className={`ca-wsp${on ? ' is-on' : ''}`} ref={ref}>
      <div className="ca-wsp-head">
        <h3>{agents.subheading}</h3>
        <p>{agents.sublede}</p>
      </div>
      <ul className="ca-bento">
        {agents.cards.map((c, i) => {
          const here = c.link[1] === '/cash-application/';
          const [src, alt] = PHOTOS[c.link[1]] || [];
          return (
            <li key={c.title} className={`ca-bt${here ? ' is-here' : ''}`} style={{ '--i': i }}>
              {src && <img src={src} alt={alt} width="1088" height="608" loading="lazy" decoding="async" />}
              <div className="ca-bt-body">
                <p className="ca-bt-k">{c.kicker}</p>
                <h4>{c.title}</h4>
                <p className="ca-bt-text">{c.text}</p>
                {here
                  ? <span className="ca-bt-link" aria-current="page"><i aria-hidden="true" />{c.link[0].replace(/\s*→$/, '')}</span>
                  : go([<>{c.link[0].replace(/\s*→$/, '')}<Icon name="arr" /></>, c.link[1]], 'ca-bt-link')}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="ca-wsp-base" aria-hidden="true">
        {base.map((b, i) => <span key={b} style={{ '--i': i }}><Icon name={BASE_ICONS[i]} />{b}</span>)}
      </div>
    </div>
  );
}
