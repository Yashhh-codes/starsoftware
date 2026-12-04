import React from 'react';

// A drawn copy of the document a bot reads: the Star team's fields on a
// sheet that looks like the paperwork it stands for. A fabricator's RFQ
// package is a blueprint, a mill cert carries the mill's seal, a COA its
// lab mark, a scrap invoice is a weigh ticket, a pay application the
// G702 grid, a PO its barcode, a remittance a cheque's MICR line. The
// kind comes from the document's own title.

export function docKind(title) {
  const t = title.toLowerCase();
  if (/rfq package|drawing set/.test(t)) return 'drawing';
  if (/spec book/.test(t)) return 'spec';
  if (/scrap invoice/.test(t)) return 'scale';
  if (/coa\b/.test(t)) return 'coa';
  if (/cert|mill test report/.test(t)) return 'cert';
  if (/pay application/.test(t)) return 'payapp';
  if (/bid package|invitation to bid|subcontract/.test(t)) return 'bid';
  if (/remittance|chargeback/.test(t)) return 'remit';
  if (/invoices\b/.test(t)) return 'stack';
  if (/invoice/.test(t)) return 'invoice';
  if (/bom/.test(t)) return 'sheet';
  if (/\bpo\b|release/.test(t)) return 'po';
  return 'mail';
}

// The picture at the top of each kind of sheet. Pure decoration.
function Art({ kind }) {
  switch (kind) {
    case 'drawing':
      return (
        <svg className="ix-doc-art is-blue" viewBox="0 0 240 64" preserveAspectRatio="none" aria-hidden="true">
          <defs><pattern id="ix-bp" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth=".6" /></pattern></defs>
          <rect width="240" height="64" fill="url(#ix-bp)" />
          <path d="M28 18h120M28 46h120M34 18v28M142 18v28M28 18l6 0M70 18v28M106 18v28" stroke="rgba(255,255,255,.75)" strokeWidth="1.3" fill="none" />
          <path d="M28 54h120M28 51v6M148 51v6" stroke="rgba(255,255,255,.5)" strokeWidth=".8" fill="none" />
          <path d="M170 14h52v36h-52zM170 36h52M196 36v14" stroke="rgba(255,255,255,.55)" strokeWidth=".9" fill="none" />
          <circle cx="70" cy="32" r="3" fill="none" stroke="rgba(255,255,255,.6)" />
          <circle cx="106" cy="32" r="3" fill="none" stroke="rgba(255,255,255,.6)" />
        </svg>
      );
    case 'cert':
      return (
        <svg className="ix-doc-seal" viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2.2" />
          <circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M14 22.5h12M15.5 19l4.5-5 4.5 5M17 22.5v-3.5h6v3.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case 'coa':
      return (
        <svg className="ix-doc-seal" viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M17 11h6M18 11v7l-5 9a1 1 0 00.9 1.5h12.2a1 1 0 00.9-1.5l-5-9v-7M15 24h10" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case 'scale':
      return (
        <svg className="ix-doc-art" viewBox="0 0 240 46" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <path d="M20 38h200" stroke="currentColor" strokeWidth="2" />
          <path d="M60 38v-4h120v4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M72 30V12h58v18zM130 18h22l10 9v3h-32" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M80 12l6-6h12l6 6M104 12l5-5h12l5 5" fill="none" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="88" cy="32" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="146" cy="32" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'payapp':
      return (
        <svg className="ix-doc-art" viewBox="0 0 240 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M1 1h238v38H1zM1 14h238M1 27h238M60 1v38M120 1v38M180 1v38" fill="none" stroke="currentColor" strokeWidth=".9" />
          <path d="M8 8h40M68 8h30M128 8h36M188 8h28M8 21h24M68 21h44M128 21h20M188 21h40M8 33h36M68 33h22M128 33h40M188 33h18" stroke="currentColor" strokeWidth="2" opacity=".35" />
        </svg>
      );
    case 'po':
    case 'invoice':
      return (
        <svg className="ix-doc-bars" viewBox="0 0 60 22" aria-hidden="true">
          {[0, 3, 5, 9, 11, 12, 16, 19, 21, 24, 27, 28, 31, 35, 37, 40, 43, 44, 48, 51, 53, 56].map((x, i) => (
            <rect key={x} x={x} y="0" width={i % 3 === 0 ? 2 : 1} height="22" fill="currentColor" />
          ))}
        </svg>
      );
    default:
      return null;
  }
}

// What closes each kind of sheet. Pure decoration.
function Foot({ kind }) {
  switch (kind) {
    case 'cert':
    case 'coa':
      return (
        <div className="ix-doc-sign" aria-hidden="true">
          <svg viewBox="0 0 90 22"><path d="M3 15c6-9 9-11 11-6s-3 9 2 7 8-12 12-9-2 10 3 8 6-6 9-4 3 4 8 2 9-5 14-3 8 2 12 1" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
          <i />
        </div>
      );
    case 'remit':
      return (
        <svg className="ix-doc-micr" viewBox="0 0 200 12" aria-hidden="true">
          {Array.from({ length: 26 }, (_, i) => (
            <rect key={i} x={i * 7.6} y={i % 5 === 0 ? 1 : 3} width={i % 4 === 1 ? 4 : 2.5} height={i % 5 === 0 ? 10 : 7} fill="currentColor" />
          ))}
        </svg>
      );
    case 'scale':
      return <div className="ix-doc-tear" aria-hidden="true" />;
    case 'drawing':
      return (
        <div className="ix-doc-block" aria-hidden="true"><i /><i /><i /></div>
      );
    default:
      return null;
  }
}

// lines: the Star team's [label, value] pairs. `at` is the line being read.
export default function DocSheet({ doc, kind = docKind(doc.title), at = -1 }) {
  return (
    <div className={`ix-doc k-${kind}`}>
      {kind === 'bid' && <span className="ix-doc-tab" aria-hidden="true" />}
      {kind === 'stack' && <><span className="ix-doc-under u1" aria-hidden="true" /><span className="ix-doc-under u2" aria-hidden="true" /></>}
      <div className="ix-doc-top">
        {(kind === 'drawing' || kind === 'scale' || kind === 'payapp') && <Art kind={kind} />}
        <div className="ix-doc-title">
          {kind === 'mail' && <span className="ix-doc-env" aria-hidden="true"><i /><i /><i /></span>}
          <b>{doc.title}</b>
          <span className="ix-doc-tag">{doc.tag}</span>
          {(kind === 'cert' || kind === 'coa' || kind === 'po' || kind === 'invoice') && <Art kind={kind} />}
        </div>
      </div>
      {kind === 'sheet' && <div className="ix-doc-cols" aria-hidden="true"><span>A</span><span>B</span></div>}
      <dl className="ix-doc-lines">
        {doc.lines.map(([k, v], i) => (
          <div key={k + i} className={i === at ? 'is-read' : i < at ? 'is-done' : undefined}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <Foot kind={kind} />
    </div>
  );
}
