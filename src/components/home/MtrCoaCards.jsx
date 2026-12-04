import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// Content for both cards comes from the client's "Verify every MTR and COA"
// card (docs/mtr-coa-card.html). The MTR flow is their own animation, served
// as /home/mtr-flow.html and scaled into the card; the COA check is rebuilt
// here in the site's styles.

const FLOW_W = 1040;
const FLOW_H = 700;

export function MtrFlow() {
  const boxRef = useRef(null);
  const frameRef = useRef(null);
  const onScreen = useInView(boxRef, { threshold: 0 });

  useLayoutEffect(() => {
    const box = boxRef.current;
    const fit = () => { frameRef.current.style.transform = `scale(${box.clientWidth / FLOW_W})`; };
    fit();
    const observer = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
    observer?.observe(box);
    return () => observer?.disconnect();
  }, []);

  // The animation runs inside the frame; pause it while it's off screen.
  useEffect(() => {
    frameRef.current?.contentWindow?.postMessage(onScreen ? 'play' : 'pause', '*');
  }, [onScreen]);

  return (
    <div className="mc-panel mc-flow">
      <div className="mc-flowhead">
        <span className="mc-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="M9 14l2 2 4-4" /></svg>
        </span>
        <div>
          <div className="mc-name">Mill test report</div>
          <div className="mc-meta">Checked against ASTM / ASME, customer asked for anything missing</div>
        </div>
        <span className="mc-botchip"><i />STAR AI BOT</span>
      </div>
      <div className="mc-flowbox" ref={boxRef}>
        <iframe
          ref={frameRef}
          src="/home/mtr-flow.html"
          title="STAR AI BOT checks an MTR against ASTM and ASME and emails the customer about a missing Charpy result"
          tabIndex={-1}
          loading="lazy"
          onLoad={() => frameRef.current?.contentWindow?.postMessage(onScreen ? 'play' : 'pause', '*')}
        />
      </div>
    </div>
  );
}

const OK = '<svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M2.5 6.5l2.3 2.3L9.5 3.8"/></svg>';
const BANG = '<svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2.5v4.5M6 9.2v.3"/></svg>';
const ICON_SEARCH = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>';
const ICON_COA = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/></svg>';
const METER_ICON = '<svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 13a6 6 0 1 1 12 0"/><path d="M9 13l3-4"/></svg>';
const SEARCH_GLYPH = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg>';

// Demo data from the client's card. Rows: [label, value, 1 pass / 0 fail / 2 info].
const COA = {
  title: 'Certificate of analysis',
  label: 'COA check',
  items: [
    { chip: 'Portal', from: 'Halden Pharma Ingredients', item: 'Paracetamol USP', id: 'Lot PC-24-0917',
      rows: [['Assay', '99.8%, 98.0 to 101.0%', 1], ['Water (KF)', '0.2%, max 0.5%', 1], ['4-Aminophenol', '0.002%, max 0.005%', 1], ['Microbial count (TAMC)', '<10 cfu/g, max 1000', 1], ['Retest date', '12 Sep 2028', 1]],
      done: ['Released', 'ok'] },
    { search: 'LT-2408-117', title: 'Cert lookup', label: 'Lookup', word: 'found', chip: 'Search', from: 'Every cert, PO and order',
      rows: [['Certificate of analysis', 'Arden Chemical, 2 pages', 2], ['PO-10510', 'Ordered 26 Aug, 800 L', 2], ['Receipt IR-7812', 'Received 03 Sep, 4 drums', 2], ['SO-22871', 'Shipped to Keystone Fab.', 2]],
      done: ['4 records found', 'ok'] },
    { chip: 'PDF', from: 'Arden Chemical', item: 'Rust preventive oil', id: 'Lot LT-2408-121',
      rows: [['Viscosity', '31 cSt, 28 to 36', 1], ['Flash point', '176 °C, min 150', 1], ['Expiry date', 'Missing', 0], ['QC signature', 'Present', 1]],
      done: ['Blocked, supplier asked', 'hold'] },
  ],
};

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Escaped, with IDs such as IR-7812 or PC-24-0917 held together so a narrow
// card never breaks them at a hyphen.
const txt = (t) => esc(t).replace(/[A-Z]{1,4}-\d[\dA-Z-]*/g, (id) => '<span class="mc-nw">' + id + '</span>');

function renderItem(it) {
  const head = `<div class="mc-head"><span class="mc-icon" aria-hidden="true">${it.search ? ICON_SEARCH : ICON_COA}</span>
      <div class="mc-who"><div class="mc-name">${it.title || COA.title}</div>
        <div class="mc-meta"><span class="mc-chip">${it.chip}</span><span class="mc-from">${esc(it.from)}</span></div></div>
      <span class="mc-status"><span class="mc-dots">Reading</span></span></div>`;
  const lead = it.search
    ? `<div class="mc-search">${SEARCH_GLYPH}<span class="mc-q"></span><span class="mc-caret"></span></div>`
    : `<div class="mc-item">${esc(it.item)}<span class="mc-mono">${txt(it.id)}</span></div>`;
  const rows = it.rows
    .map((r) => `<div class="mc-row ${r[2] === 2 ? 'info' : r[2] ? 'ok' : 'fail'}"><span>${txt(r[0])}</span><span class="v">${txt(r[1])}</span><span class="mc-mark" aria-hidden="true">${r[2] ? OK : BANG}</span></div>`)
    .join('');
  return `<div class="mc-body out">${head}${lead}<div class="mc-rows">${rows}</div>
    <div class="mc-meter-row"><span class="mc-meter-label">${METER_ICON}${it.label || COA.label}</span>
      <span class="mc-count"><span class="n">0</span> of ${it.rows.length} ${it.word || 'passed'}</span></div>
    <div class="mc-meter"><div class="mc-fill"></div></div></div>`;
}

// Cycles through a normal COA check, a cert lookup and a blocked COA.
export function CoaCheck() {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.2 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let k = 0;
    let timers = [];
    const later = (f, ms) => timers.push(setTimeout(f, ms));
    const finish = (it) => {
      const s = el.querySelector('.mc-status');
      s.className = `mc-status ${it.done[1]}`;
      s.textContent = it.done[0];
    };
    const cycle = () => {
      const it = COA.items[k];
      el.innerHTML = renderItem(it);
      const body = el.querySelector('.mc-body');
      const rows = [...body.querySelectorAll('.mc-row')];
      const fill = body.querySelector('.mc-fill');
      const n = body.querySelector('.n');
      const q = body.querySelector('.mc-q');
      if (reduce) {
        if (q) q.textContent = it.search;
        body.classList.remove('out');
        rows.forEach((r) => r.classList.add('in', 'done'));
        const passed = it.rows.filter((r) => r[2]).length;
        n.textContent = passed;
        fill.style.width = `${(passed / it.rows.length) * 100}%`;
        finish(it);
        return;
      }
      let passed = 0;
      const lead = it.search ? it.search.length * 90 + 500 : 0;
      if (q) [...it.search].forEach((c, j) => later(() => { q.textContent += c; }, 450 + j * 90));
      later(() => body.classList.remove('out'), 50);
      const step = it.search ? 380 : 600;
      rows.forEach((r, i) => {
        const t = 700 + lead + i * step;
        later(() => r.classList.add('in'), t);
        later(() => {
          r.classList.add('done');
          if (it.rows[i][2]) { passed += 1; n.textContent = passed; }
          fill.style.width = `${((i + 1) / rows.length) * 100}%`;
        }, t + 380);
      });
      const end = 700 + lead + rows.length * step + 200;
      later(() => finish(it), end);
      later(() => body.classList.add('out'), end + 2300);
      later(() => { k = (k + 1) % COA.items.length; cycle(); }, end + 2700);
    };
    if (reduce || onScreen) cycle();
    else el.innerHTML = renderItem(COA.items[0]).replace('mc-body out', 'mc-body');
    return () => timers.forEach(clearTimeout);
  }, [reduce, onScreen]);

  // The three examples differ in length. Phones give every one the height of
  // the longest (--mc-h, read by Home.css), so the page under the card
  // doesn't jump as they cycle. Re-measured when the card's width changes.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !('ResizeObserver' in window)) return undefined;
    let width = 0;
    const measure = () => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      const probe = document.createElement('div');
      probe.className = 'mc-probe';
      probe.setAttribute('aria-hidden', 'true');
      probe.innerHTML = COA.items.map(renderItem).join('');
      el.appendChild(probe);
      const tallest = Math.max(...[...probe.children].map((b) => b.offsetHeight));
      probe.remove();
      el.style.setProperty('--mc-h', `${Math.ceil(tallest)}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div className="mc-panel mc-coa" ref={ref} aria-label="Certificate of analysis check, animated example" role="img" />;
}
