import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';

const NS = 'http://www.w3.org/2000/svg';
const LOGO_DIR = '/home/img/systems/';
const STAGE_W = 1136;
const STAGE_H = 460;

const DOCS = ['MTR', 'COA', 'Invoice', 'Insurance form', 'Transcript'];
const GROUPS = [
  { t: 'ERP', s: 'Purchasing, inventory, finance', n: ['SAP', 'Oracle', 'NetSuite', 'Dynamics 365', 'Infor', 'INVEX'] },
  { t: 'CRM', s: 'Customers and accounts', n: ['Salesforce', 'HubSpot', 'Zoho'] },
  { t: 'Workflow', s: 'Route, notify, automate', n: ['Workato', 'MuleSoft', 'Power Automate', 'Zapier'] },
  { t: 'Quality and data', s: 'Compliance and analytics', n: ['LIMS', 'QMS', 'MES', 'MasterControl', 'Snowflake'] },
];
// Full-colour brand logos: [file, aspect ratio, display height px, optional label].
const LOGO = {
  SAP: ['sap.svg', 2.016, 21], Oracle: ['oracle.svg', 7.642, 12], NetSuite: ['netsuite.png', 2.737, 19],
  'Dynamics 365': ['dynamics365.svg', 2.865, 24], Infor: ['infor.png', 2.55, 18], INVEX: ['invex.png', 6.138, 10, 'INVEX'],
  Salesforce: ['salesforce.svg', 1.422, 24], HubSpot: ['hubspot.svg', 3.436, 18], Zoho: ['zoho.svg', 2.327, 21],
  Workato: ['workato.png', 6.225, 14], MuleSoft: ['mulesoft.svg', 3.306, 19], 'Power Automate': ['powerautomate.svg', 1, 19, 'Power Automate'],
  Zapier: ['zapier.svg', 3.683, 16], Snowflake: ['snowflake.svg', 4.414, 17], MasterControl: ['mastercontrol.svg', 8.423, 14],
};
const STROKE = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"';
const CATEGORY_ICON = {
  LIMS: `<path d="M9 3h6M10 3v6l-5 9a2 2 0 001.8 3h10.4a2 2 0 001.8-3l-5-9V3" ${STROKE}/>`,
  QMS: `<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M8.5 12l2.5 2.5 4.5-5" ${STROKE}/>`,
  MES: `<path d="M3 21V10l5 3V10l5 3V6h3l1 15z M3 21h18" ${STROKE}/>`,
};
// Document types: [colour, subtitle].
const DOC_ICON = {
  MTR: ['#493ee5', 'Mill test report'],
  COA: ['#00647a', 'Certificate of analysis'],
  Invoice: ['#DD7A0E', 'AP and AR documents'],
  'Insurance form': ['#5b4fe0', 'ACORD and claims'],
  Transcript: ['#2160D9', 'Academic records'],
};
// Each document as a miniature of its own paper, on a light tile; its colour
// picks out what Star reads from it. (Design from the Star team, Nov 2026.)
const DOC_PAPER = {
  MTR: '<svg viewBox="0 0 30 38" aria-hidden="true"><path d="M3.5 1.5h17l6 6v29h-23z" fill="#fff" stroke="#bcc4d1" stroke-linejoin="round"/><path d="M4.0 2.0h16.3v5.5h-16.3z" fill="currentColor"/><rect x="6.5" y="10" width="9" height="1.6" rx="0.8" fill="#8a94a6"/><rect x="6.5" y="13.0" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="6.5" y="16.3" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="10.7" y="13.0" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="10.7" y="16.3" width="4.2" height="3.3" fill="currentColor" fill-opacity="0.25" stroke="#cfd5df" stroke-width=".7"/><rect x="14.9" y="13.0" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="14.9" y="16.3" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="19.1" y="13.0" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="19.1" y="16.3" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="6.5" y="22" width="9" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="6.5" y="25" width="6" height="1.6" rx="0.8" fill="#cfd5df"/><path d="M18.6 31.5l-1.4 5 2.8-1.4 2.8 1.4-1.4-5" fill="currentColor"/><circle cx="20" cy="28.5" r="4.6" fill="currentColor"/><circle cx="20" cy="28.5" r="3.1" fill="none" stroke="#fff" stroke-width=".8" stroke-dasharray="1 .8"/></svg>',
  COA: '<svg viewBox="0 0 30 38" aria-hidden="true"><path d="M3.5 1.5h17l6 6v29h-23z" fill="#fff" stroke="#bcc4d1" stroke-linejoin="round"/><path d="M4.0 2.0h16.3v5.5h-16.3z" fill="currentColor"/><rect x="6.5" y="10" width="10" height="1.6" rx="0.8" fill="#8a94a6"/><rect x="6.5" y="13.5" width="8" height="1.6" rx="0.8" fill="#cfd5df"/><circle cx="19" cy="14.3" r="1.1" fill="currentColor"/><rect x="6.5" y="16.9" width="8" height="1.6" rx="0.8" fill="#cfd5df"/><circle cx="19" cy="17.7" r="1.1" fill="currentColor"/><rect x="6.5" y="20.3" width="8" height="1.6" rx="0.8" fill="#cfd5df"/><circle cx="19" cy="21.1" r="1.1" fill="currentColor"/><rect x="6.5" y="23.7" width="8" height="1.6" rx="0.8" fill="#cfd5df"/><circle cx="19" cy="24.5" r="1.1" fill="currentColor"/><circle cx="21.5" cy="30" r="5.2" fill="currentColor"/><path d="M20.4 26.9h2.2M20.9 26.9v2l-1.9 3.3a.7.7 0 0 0 .6 1h3.8a.7.7 0 0 0 .6-1l-1.9-3.3v-2" fill="none" stroke="#fff" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  Invoice: '<svg viewBox="0 0 30 38" aria-hidden="true"><path d="M7 1.5h16v31l-2 1.6-2-1.6-2 1.6-2-1.6-2 1.6-2-1.6-2 1.6-2-1.6z" fill="#fff" stroke="#bcc4d1" stroke-linejoin="round"/><path d="M7.5 2h15v5.5h-15z" fill="currentColor"/><rect x="10" y="11.0" width="6" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18" y="11.0" width="3" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="10" y="14.2" width="6" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18" y="14.2" width="3" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="10" y="17.4" width="6" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18" y="17.4" width="3" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="10" y="20.6" width="6" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18" y="20.6" width="3" height="1.6" rx="0.8" fill="#cfd5df"/><path d="M10 24.5h11" stroke="#cfd5df" stroke-width=".8" stroke-dasharray="1.2 1"/><rect x="10" y="26.5" width="11" height="4" rx="1" fill="currentColor"/><rect x="11.5" y="27.7" width="5" height="1.6" rx="0.8" fill="#fff"/></svg>',
  'Insurance form': '<svg viewBox="0 0 30 38" aria-hidden="true"><rect x="4" y="3.5" width="21" height="33" rx="2.5" fill="currentColor" fill-opacity=".85"/><rect x="6.5" y="6" width="16" height="28" rx="1" fill="#fff"/><rect x="10.5" y="1.5" width="8" height="4" rx="1.2" fill="#5b6475"/><rect x="8.5" y="9.5" width="5.5" height="3.2" rx=".4" fill="none" stroke="#cfd5df" stroke-width=".7"/><rect x="15" y="9.5" width="5.5" height="3.2" rx=".4" fill="none" stroke="#cfd5df" stroke-width=".7"/><rect x="8.5" y="14" width="12" height="3.2" rx=".4" fill="none" stroke="#cfd5df" stroke-width=".7"/><rect x="8.5" y="20" width="7" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="8.5" y="23" width="5" height="1.6" rx="0.8" fill="#cfd5df"/><path d="M21 23.5l5 2v3.6c0 3.2-2.1 5.6-5 7-2.9-1.4-5-3.8-5-7v-3.6z" fill="currentColor" stroke="#fff" stroke-width=".9" stroke-linejoin="round"/><path d="M19 29.6l1.4 1.4 2.8-3" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  Transcript: '<svg viewBox="0 0 30 38" aria-hidden="true"><path d="M3.5 6h17l6 6v24.5h-23z" fill="#fff" stroke="#bcc4d1" stroke-linejoin="round"/><rect x="6.5" y="13.5" width="10" height="1.6" rx="0.8" fill="#8a94a6"/><rect x="6.5" y="17.5" width="9" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18.5" y="16.9" width="4.5" height="2.8" rx="1.2" fill="currentColor" fill-opacity="0.9"/><rect x="6.5" y="21.1" width="7" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18.5" y="20.5" width="4.5" height="2.8" rx="1.2" fill="currentColor" fill-opacity="0.75"/><rect x="6.5" y="24.7" width="9" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18.5" y="24.099999999999998" width="4.5" height="2.8" rx="1.2" fill="currentColor" fill-opacity="0.6000000000000001"/><rect x="6.5" y="28.3" width="7" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18.5" y="27.7" width="4.5" height="2.8" rx="1.2" fill="currentColor" fill-opacity="0.45000000000000007"/><path d="M15 1.2l9.5 4.3-9.5 4.3-9.5-4.3z" fill="currentColor"/><path d="M9.2 7.2v3c0 1.1 2.6 2.1 5.8 2.1s5.8-1 5.8-2.1v-3" fill="currentColor" fill-opacity=".85"/><path d="M24.5 5.5v4.6" stroke="currentColor" stroke-width=".9" stroke-linecap="round"/><circle cx="24.5" cy="10.6" r=".9" fill="currentColor"/></svg>'
};

function docIcon(name) {
  return `<span class="di di-paper" style="color:${DOC_ICON[name][0]}">${DOC_PAPER[name]}</span>`;
}

function chip(name) {
  const logo = LOGO[name];
  if (logo) {
    const h = logo[2];
    const w = Math.round(h * logo[1]);
    return `<li class="lg"><img src="${LOGO_DIR}${logo[0]}" alt="${name}" width="${w}" height="${h}" loading="lazy" decoding="async">${logo[3] ? `<span>${logo[3]}</span>` : ''}</li>`;
  }
  return `<li class="cat"><svg class="bl bc" viewBox="0 0 24 24" aria-hidden="true">${CATEGORY_ICON[name] || ''}</svg><span>${name}</span></li>`;
}

// Phones: wide logos and labelled ones take a full row of a card's 2-column tile grid.
const isFull = (name) => (LOGO[name] && (LOGO[name][3] || LOGO[name][1] >= 3.8) ? 1 : 0);
function chipMobile(name) {
  const logo = LOGO[name];
  if (!logo) return chip(name);
  const h = 16;
  const w = Math.round(h * logo[1]);
  return `<li class="lg${isFull(name) ? ' full' : ''}${logo[3] ? ' lbl' : ''}"><img src="${LOGO_DIR}${logo[0]}" alt="${name}" width="${w}" height="${h}" decoding="async">${logo[3] ? `<span>${logo[3]}</span>` : ''}</li>`;
}

function svgEl(tag, attrs) {
  const node = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

// A glowing dot that travels along a connector path.
function addPacket(svg, path, duration, begin, className, reduce) {
  if (reduce) return;
  const dot = svgEl('circle', { r: 3.5, visibility: 'hidden' });
  if (className) dot.setAttribute('class', className);
  dot.appendChild(svgEl('animateMotion', { dur: `${duration}s`, repeatCount: 'indefinite', begin: `${begin}s`, path }));
  dot.appendChild(svgEl('set', { attributeName: 'visibility', to: 'visible', begin: `${begin}s` }));
  svg.appendChild(dot);
}

function pauseWhenHidden(el, svg) {
  if (!('IntersectionObserver' in window)) return null;
  const observer = new IntersectionObserver(([entry]) => {
    if (!svg.pauseAnimations) return;
    if (entry.isIntersecting) svg.unpauseAnimations();
    else svg.pauseAnimations();
  });
  observer.observe(el);
  return observer;
}

// Documents flow into the Star AI orb, which sends validated data out to the
// ERP, CRM, workflow and quality systems. Desktop draws it as a fixed-size
// stage scaled to fit; phones get a vertical flow into a 2x2 grid of cards.
// `docs`: the document types drawn on the left (keys of DOC_ICON).
export default function IntegrationHub({ docs = DOCS }) {
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const mobileRef = useRef(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const svg = stage.querySelector('.hub-lines');
    const docsBox = stage.querySelector('.hub-docs');
    const groupsBox = stage.querySelector('.hub-groups');
    const core = stage.querySelector('.hub-core');
    svg.innerHTML = '';
    docsBox.innerHTML = '';
    groupsBox.innerHTML = '';

    let stageH = STAGE_H;
    const fit = () => {
      const available = wrap.clientWidth;
      if (!available) return;
      const scale = Math.min(1, available / STAGE_W);
      wrap.style.height = `${stageH * scale}px`;
      stage.style.transform = `scale(${scale})`;
    };

    // Build the right-hand groups first so the diagram can grow to fit them.
    const boxes = GROUPS.map((g) => {
      const box = document.createElement('div');
      box.className = 'hub-group';
      box.innerHTML = `<h4>${g.t} <small>${g.s}</small></h4><ul>${g.n.map(chip).join('')}</ul>`;
      groupsBox.appendChild(box);
      return box;
    });
    const GAP = 10;
    const total = boxes.reduce((sum, b) => sum + b.offsetHeight, 0) + GAP * (boxes.length - 1);
    stageH = Math.max(STAGE_H, Math.ceil(total) + 8);
    const offset = (stageH - STAGE_H) / 2;
    const CX = 548;
    const CY = 230 + offset;
    stage.style.height = `${stageH}px`;
    svg.style.height = `${stageH}px`;
    svg.setAttribute('viewBox', `0 0 ${STAGE_W} ${stageH}`);
    core.style.top = `${130 + offset}px`;

    // The document column spans exactly the same height as the groups.
    const y0 = Math.max(0, (stageH - total) / 2);
    const DG = 12;
    const DH = (total - DG * (docs.length - 1)) / docs.length;
    const DW = 290;
    docs.forEach((name, i) => {
      const top = y0 + i * (DH + DG);
      const cy = Math.round(top + DH / 2);
      const card = document.createElement('div');
      card.className = 'hub-doc';
      card.style.top = `${top}px`;
      card.style.height = `${DH}px`;
      card.innerHTML = `${docIcon(name)}<span class="dt"><b>${name}</b><small>${DOC_ICON[name][1]}</small></span>`;
      docsBox.appendChild(card);
      const path = `M${DW} ${cy} C 380 ${cy}, 390 ${CY}, ${CX - 78} ${CY}`;
      svg.appendChild(svgEl('path', { d: path }));
      addPacket(svg, path, 2.8, (i * 0.55).toFixed(2), null, reduce);
    });
    let y = y0;
    boxes.forEach((box, i) => {
      box.style.top = `${y}px`;
      const gy = Math.round(y + box.offsetHeight / 2);
      y += box.offsetHeight + GAP;
      const gx = box.offsetLeft;
      const path = `M${CX + 78} ${CY} C ${gx - 54} ${CY}, ${gx - 44} ${gy}, ${gx} ${gy}`;
      svg.appendChild(svgEl('path', { d: path }));
      addPacket(svg, path, 2.8, (1.4 + i * 0.55).toFixed(2), 'out', reduce);
    });
    fit();
    const resize = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
    resize?.observe(wrap);
    window.addEventListener('resize', fit);
    const pause = pauseWhenHidden(stage, svg);

    // Phones: the documents converge into the orb, then a spine runs down the
    // centre gap and branches left and right into each card.
    const mob = mobileRef.current;
    mob.innerHTML =
      '<svg class="hub-lines hm-lines" aria-hidden="true"></svg>' +
      `<div class="hm-docs">${docs.map((n) => `<div class="hm-doc">${docIcon(n)}<b>${n.split(' ')[0]}</b></div>`).join('')}</div>` +
      '<div class="hm-orb"><div class="core-rings"><i></i><i></i><i></i></div><div class="core-in"><img class="core-logo" src="/home/img/logo-star-white.png" alt="" width="132" height="100"><b class="core-name">Star AI</b><span class="core-steps">Extract, understand, validate</span></div></div>' +
      `<div class="hm-outs">${GROUPS.map((g) => `<div class="hm-group"><h4>${g.t} <small>${g.s}</small></h4><ul>${g.n.slice().sort((a, b) => isFull(a) - isFull(b)).map(chipMobile).join('')}</ul></div>`).join('')}</div>`;
    const msvg = mob.querySelector('.hm-lines');
    let lastW = 0;
    let lastH = 0;
    const drawMobile = () => {
      const r = mob.getBoundingClientRect();
      const mw = Math.round(r.width);
      const mh = Math.round(r.height);
      if (!mw || (mw === lastW && mh === lastH)) return;
      lastW = mw;
      lastH = mh;
      msvg.innerHTML = '';
      msvg.setAttribute('viewBox', `0 0 ${mw} ${mh}`);
      msvg.style.width = `${mw}px`;
      msvg.style.height = `${mh}px`;
      const rel = (el) => {
        const b = el.getBoundingClientRect();
        return { x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height };
      };
      const orb = rel(mob.querySelector('.hm-orb .core-in'));
      const ox = Math.round(orb.x + orb.w / 2);
      const top = Math.round(orb.y);
      const bottom = Math.round(orb.y + orb.h);
      mob.querySelectorAll('.hm-doc').forEach((doc, i) => {
        const b = rel(doc);
        const x = Math.round(b.x + b.w / 2);
        const dy = Math.round(b.y + b.h + 4);
        const mid = (top - dy) / 2;
        const path = `M${x} ${dy} C ${x} ${dy + mid}, ${ox} ${top - mid}, ${ox} ${top}`;
        msvg.appendChild(svgEl('path', { d: path }));
        addPacket(msvg, path, 2.2, (i * 0.45).toFixed(2), null, reduce);
      });
      let lastY = bottom;
      mob.querySelectorAll('.hm-group').forEach((card, i) => {
        const b = rel(card);
        const cy = Math.round(b.y + b.h / 2);
        const left = b.x + b.w / 2 < ox;
        const ex = Math.round(left ? b.x + b.w : b.x);
        lastY = Math.max(lastY, cy);
        msvg.appendChild(svgEl('path', { d: `M${ox} ${cy} L ${ex} ${cy}` }));
        if (left) msvg.appendChild(svgEl('circle', { cx: ox, cy, r: 3.5, class: 'node' }));
        addPacket(msvg, `M${ox} ${bottom} L ${ox} ${cy} L ${ex} ${cy}`, (2 + Math.floor(i / 2) * 0.6).toFixed(2), (1.2 + i * 0.5).toFixed(2), 'out', reduce);
      });
      msvg.insertBefore(svgEl('path', { d: `M${ox} ${bottom} L ${ox} ${lastY}` }), msvg.firstChild);
    };
    drawMobile();
    const mobResize = 'ResizeObserver' in window ? new ResizeObserver(drawMobile) : null;
    mobResize?.observe(mob);
    mob.querySelectorAll('img').forEach((img) => {
      if (!img.complete) img.addEventListener('load', drawMobile);
    });
    const mobPause = pauseWhenHidden(mob, msvg);

    return () => {
      resize?.disconnect();
      mobResize?.disconnect();
      pause?.disconnect();
      mobPause?.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [reduce, docs]);

  return (
    <div className="hub">
      <div className="scene-wrap hub-desktop" ref={wrapRef}>
        <div
          className="stage hub-stage"
          ref={stageRef}
          role="img"
          aria-label="Diagram: MTRs, COAs, invoices, insurance forms and transcripts flow into Star AI, which extracts, understands and validates them, then sends data to ERP, CRM, workflow and quality systems."
        >
          <svg className="hub-lines" viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} aria-hidden="true" />
          <div className="hub-docs" />
          <div className="hub-core">
            <div className="core-rings"><i /><i /><i /></div>
            <div className="core-in">
              <img className="core-logo" src="/home/img/logo-star-white.png" alt="" width="132" height="100" loading="lazy" />
              <b className="core-name">Star AI</b>
              <span className="core-steps">Extract, understand, validate</span>
            </div>
          </div>
          <div className="hub-groups" />
        </div>
      </div>
      <div className="hub-mobile" ref={mobileRef} />
    </div>
  );
}
