import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import AutoplayToggle, { LiveNote } from '../AutoplayToggle';
import { useAutoSteps } from '../../hooks/useAutoSteps';
import { Head } from './parts';

// How AI order entry works: the Star team's five steps as a pipeline, told
// as one example PO's trip from the inbox to the ERP, with the time each
// step starts. Pick a step and the panel below shows that one step, drawn,
// with what happens, what the bot does and where a person comes in, and a
// link down to the section that covers it in depth. It plays
// through the steps by itself and starts again after the last (see
// useAutoSteps); a line fills from the current step to the next.

const STEP_MS = 6500;

// Each step's picture: a small window of what the bot is doing at that step.
const row = (k) => ({ style: { '--k': k } });

function Scene({ i }) {
  if (i === 0) {
    const mails = [['PDF', 'PO_4500-1187.pdf', 'Ridgeway Pumps'], ['XLSX', 'Order_Nov.xlsx', 'Kestrel HVAC'], ['SCAN', 'scan_0193.pdf', 'Northfield Fab'], ['EMAIL', 'Typed in the email body', 'Ashford Controls']];
    return (
      <div className="so-sc">
        <p className="so-sc-bar"><span><Icon name="mail" />orders@ inbox</span><em>4 new</em></p>
        <ul className="so-sc-rows">
          {mails.map(([t, f, who], k) => (
            <li key={f} {...row(k)}><i className="so-sc-tag">{t}</i><span><b>{f}</b><small>{who}</small></span><Icon name="check" /></li>
          ))}
        </ul>
        <p className="so-sc-foot">Picked up the moment each one lands</p>
      </div>
    );
  }
  if (i === 1) {
    const lines = [['BRKT-7741 REV D', '7741-B · Rev D', '97%'], ['HEX BOLT 1/2-13 X 2 ZP', 'HB-1213-200-Z', '99%'], ['GASKET 4IN 150# SPW', 'GK-04-150-SW', '94%']];
    return (
      <div className="so-sc">
        <p className="so-sc-bar"><span><Icon name="doc" />PO 4500-1187 · read</span><em>14 lines</em></p>
        <dl className="so-sc-kv">
          <div><dt>PO number</dt><dd>4500-1187</dd></div>
          <div><dt>Ship-to</dt><dd>Plant 2</dd></div>
          <div><dt>Requested</dt><dd>Nov 18</dd></div>
        </dl>
        <ul className="so-sc-rows is-map">
          {lines.map(([from, to, c], k) => (
            <li key={from} {...row(k)}><code>{from}</code><Icon name="right" /><span><b>{to}</b><small>{c} match</small></span></li>
          ))}
        </ul>
      </div>
    );
  }
  if (i === 2) {
    const checks = [['Price vs contract', 0], ['Customer · ship-to', 1], ['Qty · UOM', 1], ['Stock · lead time', 1], ['Duplicate PO', 1], ['Credit', 1]];
    return (
      <div className="so-sc">
        <p className="so-sc-bar"><span><Icon name="shield" />Checks · PO-88231</span><em>38 lines</em></p>
        <ul className="so-sc-checks">
          {checks.map(([l, ok], k) => (
            <li key={l} className={ok ? undefined : 'is-held'} {...row(k)}><Icon name={ok ? 'check' : 'alert'} />{l}{!ok && <em>Held for a rep</em>}</li>
          ))}
        </ul>
        <p className="so-sc-foot">37 lines pass · 1 held with the reason</p>
      </div>
    );
  }
  if (i === 3) {
    const lines = [['1', 'HB-1213-200-Z', '1,200 ea', 1], ['2', '7741-B', '500 ea', 1], ['3', 'GK-04-150-SW', '200 ea', 1], ['4', 'HB-1213-150-Z', '300 ea', 0]];
    return (
      <div className="so-sc">
        <p className="so-sc-bar"><span><Icon name="layers" />SO-55902 · in the ERP</span><em className="is-ok">Created</em></p>
        <ul className="so-sc-rows is-so">
          {lines.map(([n, item, q, ok], k) => (
            <li key={n} className={ok ? undefined : 'is-held'} {...row(k)}><i>{n}</i><span><b>{item}</b><small>{q}</small></span><em>{ok ? 'Booked' : 'Held · price'}</em></li>
          ))}
        </ul>
        <p className="so-sc-foot">Customer PO 4500-1187 attached to the order</p>
      </div>
    );
  }
  return (
    <div className="so-sc-pair">
      <div className="so-sc" {...row(0)}>
        <p className="so-sc-bar"><span><Icon name="mail" />Acknowledgement</span><em className="is-ok">Sent</em></p>
        <div className="so-sc-body">
          <p><small>To</small>Purchasing, Ridgeway Pumps</p>
          <p><small>Subject</small>Order confirmation: PO 4500-1187</p>
          <p className="so-sc-note">3 lines ship Nov 18 · 1 line ships Dec 2</p>
        </div>
      </div>
      <div className="so-sc" {...row(1)}>
        <p className="so-sc-bar"><span><Icon name="pulse" />CRM deal · Ridgeway Pumps</span><em className="is-ok">Updated</em></p>
        <div className="so-sc-body is-row">
          <p><small>Stage</small>Order received</p>
          <p><small>Order</small>SO-55902</p>
        </div>
      </div>
    </div>
  );
}

export default function SoHow({ how }) {
  const ref = useRef(null);
  const [at, setAt] = useState(0);
  const refs = useRef([]);
  const play = useAutoSteps(ref, { count: how.steps.length, setAt });
  const pick = (i) => play.pick(i, `Step ${i + 1} of ${how.steps.length}: ${how.steps[i].title}. ${how.steps[i].text}`);
  const d = how.details[at];
  // One step's words: which step, what happens, who does what, and a link.
  const copy = (i) => {
    const st = how.steps[i];
    const di = how.details[i];
    return (
      <div className="so-pipe-copy" key={i}>
        <p className="so-pipe-step">Step {i + 1} of {how.steps.length} · {di.time}</p>
        <h3>{st.title}</h3>
        <p>{di.text}</p>
        <dl className="so-pipe-who">
          <div><dt><Icon name="pulse" />Star does</dt><dd>{di.bot}</dd></div>
          <div className="is-you"><dt><Icon name="user" />Your team</dt><dd>{di.you}</dd></div>
        </dl>
        {st.href !== '#how-it-works' && <a className="so-link" href={st.href}>See this step in detail<Icon name="arr" /></a>}
      </div>
    );
  };
  const [po, customer, lines] = how.po;
  const key = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (at + d + how.steps.length) % how.steps.length;
    pick(n);
    refs.current[n]?.focus();
  };

  return (
    <section className="sec so-how" id="how-it-works" ref={ref} data-auto={play.running ? 'run' : 'hold'} {...play.focusProps}>
      <div className="wrap">
        <Head kicker={how.eyebrow} heading={how.heading} lede={how.lede} />
        <div className="so-how-stage" {...play.hoverProps}>
          <div className="so-how-bar">
            <p><Icon name="doc" /><b>{po}</b><span>{customer} · {lines}</span></p>
            <p className="so-how-clock"><Icon name="clock" />Inbox to ERP <b>{d.time}</b></p>
          </div>
          <div className="so-pipe" role="tablist" aria-label="The five steps" onKeyDown={key}>
            {how.steps.map((st, i) => (
              <button
                key={st.title}
                ref={(el) => { refs.current[i] = el; }}
                type="button"
                role="tab"
                id={`so-how-t${i}`}
                aria-selected={i === at}
                aria-controls="so-how-p"
                tabIndex={i === at ? 0 : -1}
                className={i < at ? 'is-past' : undefined}
                onClick={() => pick(i)}
              >
                <span className="so-pipe-no">{i + 1}</span>
                <b>{st.title}</b>
                <small>{how.details[i].time}</small>
                {play.auto && i === at && (
                  <span className="so-prog" aria-hidden="true"><i style={{ '--dur': `${STEP_MS}ms` }} onAnimationEnd={play.onProgressEnd} /></span>
                )}
              </button>
            ))}
          </div>
          {/* Each half is one cell with every step stacked in it: the steps not
              shown are invisible and only hold the cell at the tallest step's
              height, so the section never changes height as the steps play.
              They also carry every step's words in the page's HTML file. */}
          <div className="so-pipe-panel" id="so-how-p" role="tabpanel" aria-labelledby={`so-how-t${at}`}>
            <div className="so-pipe-cell">
              {how.steps.map((st, i) => i !== at && <div key={st.title} className="so-pipe-sizer" aria-hidden="true">{copy(i)}</div>)}
              {copy(at)}
            </div>
            <div className="so-pipe-cell">
              {how.steps.map((st, i) => i !== at && <div key={st.title} className="so-pipe-scene so-pipe-sizer" aria-hidden="true"><Scene i={i} /></div>)}
              <div className="so-pipe-scene" key={`v${at}`} aria-hidden="true"><Scene i={at} /></div>
            </div>
          </div>
          <p className="so-how-foot">{how.timing}</p>
        </div>
        {play.auto && <AutoplayToggle className="so-auto" stopped={play.stopped} onToggle={play.toggle} />}
        <LiveNote text={play.said} />
        <ul className="so-how-notes">
          {how.notes.map(([t, x]) => <li key={t}><h3>{t}</h3><p>{x}</p></li>)}
        </ul>
      </div>
    </section>
  );
}
