import React, { useRef } from 'react';
import { TRAILS } from '../Breadcrumb';
import ProductHero, { HeroWindow } from '../product-hero/ProductHero';
import Icon from '../home/Icon';
import { useFinalLoop } from './ssr';
import { DEMO_PATH } from '../../data/demo';

// The sales order page's opening, in the site's one product hero: the
// product name as the headline with the rest of the title as the tagline,
// the lead and three of the page's figures. On the right, one customer PO
// becoming one sales order, as two cards stacked level with the copy: the
// PO as the buyer sent it (a PDF), each line lit as it is read, and under
// it the ERP's "create sales order" window filling in the same lines in
// your item numbers and units. Then price, stock and credit pass, and the
// order is created with its acknowledgement drafted.

export const ctaHref = (k) => (k === 'demo' ? DEMO_PATH : '#sample');

const NAME = 'Sales order automation';
const ACCENT = 'Sales order';

// Steps: the four lines (1-4), the rest of the lines and the checks (5),
// the order created (6).
function PoToOrder({ v }) {
  const ref = useRef(null);
  const [n] = useFinalLoop(ref, 6, { gap: 950, hold: 4400, threshold: 0.2 });
  const { po, erp } = v;
  const done = n >= 6;
  const checked = n >= 5;

  return (
    <div className="so-hv" ref={ref} role="img" aria-label={v.label}>
      <div className="so-hv-po" aria-hidden="true">
        <div className="so-hv-po-top">
          <span className="so-hv-fmt">{po.fmt}</span>
          <b>{po.title}</b>
          <small>{po.no}</small>
        </div>
        <p className="so-hv-po-from"><b>{po.from}</b>{po.meta}</p>
        <ol className="so-hv-po-lines">
          {po.lines.map(([part, desc, qty], i) => {
            const read = n > i + 1 || checked;
            return (
              <li key={part} className={read ? 'is-read' : n === i + 1 ? 'is-now' : undefined}>
                <code>{part}</code>
                <span>{desc}</span>
                <em>{qty}</em>
                <i>{read && <Icon name="check" />}</i>
              </li>
            );
          })}
        </ol>
      </div>

      <HeroWindow className="so-hv-erp" title={erp.title} status={done ? erp.posted : erp.filling} done={done}>
        <dl className="so-hv-head" aria-hidden="true">
          {erp.head.map(([k, val]) => <div key={k} className={n > 0 ? 'is-in' : undefined}><dt>{k}</dt><dd>{val}</dd></div>)}
        </dl>
        <div className="so-hv-table" aria-hidden="true">
          <p className="so-hv-th">{erp.cols.map((c) => <span key={c}>{c}</span>)}<span /></p>
          <ol>
            {erp.lines.map(([item, sku, qty, price, note], i) => (
              <li key={item} className={n > i ? 'is-in' : undefined}>
                <span>{item}</span>
                <b>{sku}</b>
                <span>{qty}{note && <small>{note}</small>}</span>
                <span>{price}</span>
                <i><Icon name="check" /></i>
              </li>
            ))}
          </ol>
        </div>
        <ul className="so-hv-checks" aria-hidden="true">
          {erp.checks.map((c) => <li key={c} className={checked ? 'is-on' : undefined}><Icon name="check" />{c}</li>)}
        </ul>
        <p className={`so-hv-done${done ? ' is-in' : ''}`} aria-hidden="true">
          {done
            ? <><Icon name="check" /><b>{erp.done}</b><span>{erp.doneNote}</span></>
            : <><i className="so-hv-dot" /><b>{erp.pending}</b></>}
        </p>
      </HeroWindow>
    </div>
  );
}

export default function SoHero({ hero, figures }) {
  const rest = hero.title.startsWith(NAME) ? hero.title.slice(NAME.length).trim() : null;

  return (
    <ProductHero
      className="so-ph"
      trail={TRAILS.products('Sales Order Automation')}
      eyebrow={hero.eyebrow}
      title={rest !== null ? <><em>{ACCENT}</em>{NAME.slice(ACCENT.length)}</> : hero.title}
      tagline={rest}
      lead={hero.lead}
      ctas={hero.ctas.map(([label, k]) => [label.replace(/\s*→$/, ''), ctaHref(k)])}
      figures={figures}
      below={<p className="ph-note">{hero.visual.caption}</p>}
      visual={<PoToOrder v={hero.visual} />}
    />
  );
}
