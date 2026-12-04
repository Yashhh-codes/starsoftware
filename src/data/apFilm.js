// The AP agent walkthrough at the top of /ap-automation/redesign, rebuilt as
// HTML from the Star team's video (public/ap/ap-agent.gif, also used on
// their own /ap-automation page). Every word here is read off that video;
// nothing is added. ApFilm.jsx draws the nine documents; this file holds
// the step bar, the status line, the context graph and its captions.

export const film = {
  graphTitle: 'Context graph · INV-48213',
  touches: '0 touches',

  // [tab name, window title, status while working, status when done,
  //  seconds elapsed, caption title, caption text]
  steps: [
    ['Intake', 'Inbox · ar@northlinesteel.com', 'Watching ap@apexmetal.com', 'New email · classifying 3 attachments', '0.5', 'Capture from the inbox', 'Supplier email triaged; 3 attachments classified — invoice, mill cert, bill of lading.'],
    ['Extract', 'INV-48213.pdf', 'Reading INV-48213.pdf', '16 fields captured · 99.2% confidence', '1.8', 'Read the invoice', 'Every field lifted from the supplier PDF — vendor, lines, terms, remit-to.'],
    ['Vendor', 'vendor-onboarding_VND-0192.pdf', 'Checking vendor master · VND-0192', null, '2.4', 'Verify the vendor', 'Onboarding form checked: W-9, bank account, insurance, sanctions, tax cert, duplicates.'],
    ['Match', 'PO-7731 + GRN-2290.pdf', 'Matching PO-7731 ↔ GRN-2290 ↔ invoice', null, '3.3', 'Match PO & receipt', 'Tied to PO-7731 and GRN-2290. Quantities agree — a $500 price gap is isolated.'],
    ['Quality', 'MTR_77214.pdf', 'Validating MTR · heat 77214', null, '4.1', 'Check the certificate (COA / MTR)', 'Heat 77214 traced from invoice to receipt; chemistry and mechanicals checked against spec.'],
    ['Contract', 'MSA-NSS-26.pdf + BOL-55102.jpg', 'Searching supply agreement for price terms', 'Variance explained · CRU index, Oct', '5.1', 'Explain the variance', 'The $500 is the CRU index clause in the supply agreement. Freight checked against the lane rate.'],
    ['Policy', 'ap-policy.pdf', 'Applying AP policy · revision 14', 'All 7 rules satisfied', '6.0', 'Apply your AP policy', 'Approval limits, tolerances, contractual adjustments and terms — read from the manual.'],
    ['Decide', 'decision-record_INV-48213', 'Writing decision record', null, '6.6', 'Decide — with receipts', 'Approved, scheduled and posted. Every reason traced to its source.'],
    ['Score', 'supplier-scorecard_northline', 'Updating supplier scorecard', 'Scorecard updated · Northline 93.5 (A-)', '7.9', 'Rate the supplier', "This invoice updates Northline's scorecard: price, delivery, quality, paperwork, compliance."],
  ],

  // Graph nodes, drawn in a 400 x 350 box (`m`: where they sit in the
  // two-column 270 x 294 box used on phones, all 128 wide). `on`: the step (0-8) it appears
  // in; `hot`: the steps it is being worked on; `sub`: [from step, line,
  // mark] where mark is 'ok' (checked) or 'warn' (needs a look).
  nodes: {
    email: { x: 26, y: 6, w: 104, m: [4, 6], icon: '@', tone: 'g', title: 'Supplier email', on: 0, hot: [0], sub: [[0, '3 attachments']] },
    inv: { x: 150, y: 73, w: 120, m: [138, 48], icon: 'IN', tone: 'n', title: 'Invoice', on: 0, hot: [0, 1], sub: [[0, 'INV-48213 · queued'], [1, 'INV-48213 · $45,750', 'ok']] },
    mtr: { x: 10, y: 212, w: 126, m: [4, 132], icon: 'MT', tone: 'r', title: 'Test certificate', on: 1, hot: [1, 4], sub: [[1, 'COA · MTR · queued'], [4, 'COA · MTR · in spec', 'ok']] },
    bol: { x: 26, y: 278, w: 114, m: [4, 174], icon: 'BL', tone: 'b', title: 'Bill of lading', on: 1, hot: [1, 5], sub: [[1, 'BOL-55102 · queued'], [5, '1 load · signed', 'ok']] },
    vnd: { x: 8, y: 73, w: 130, m: [4, 48], icon: 'V', tone: 't', title: 'Vendor file', on: 2, hot: [2], sub: [[2, 'VND-0192 · 6/6 checks', 'ok']] },
    po: { x: 14, y: 143, w: 122, m: [4, 90], icon: 'PO', tone: 't', title: 'Purchase order', on: 3, hot: [3, 5], sub: [[3, 'PO-7731 · $45,250'], [4, 'Δ +$500 on HR coil', 'warn'], [5, 'Δ $500 = CRU index', 'ok']] },
    grn: { x: 148, y: 178, w: 124, m: [138, 132], icon: 'R', tone: 't', title: 'Goods receipt', on: 3, hot: [3, 8], sub: [[3, 'GRN-2290 · 40 t', 'ok'], [8, 'Oct 20 · 2 days late', 'warn']] },
    msa: { x: 274, y: 6, w: 122, m: [138, 6], icon: '§', tone: 'o', title: 'Supply agreement', on: 5, hot: [5], sub: [[5, '§3.2 +$12.50/t', 'ok']] },
    p44: { x: 282, y: 73, w: 114, m: [138, 90], icon: '§', tone: 'i', title: '§4.4 Index adj.', on: 6, hot: [6], sub: [[6, 'treated as matched']] },
    p21: { x: 284, y: 134, w: 112, m: [138, 174], icon: '§', tone: 'i', title: '§2.1 Approval', on: 6, hot: [6], sub: [[6, '< $50k auto-post']] },
    p43: { x: 288, y: 196, w: 108, m: [138, 216], icon: '§', tone: 'i', title: '§4.3 Early pay', on: 6, hot: [6], sub: [[6, '2/10 window']] },
    dec: { x: 148, y: 278, w: 124, m: [4, 216], icon: '✓', tone: 'o', title: 'Decision', on: 7, hot: [7], sub: [[7, 'Approve · pay Oct 30']], ring: true },
    hist: { x: 268, y: 256, w: 128, m: [4, 258], icon: 'H', tone: 'g', title: 'Supplier history', on: 8, hot: [8], sub: [[8, '13 receipts · 90 days']] },
    score: { x: 276, y: 314, w: 120, m: [138, 258], icon: '★', tone: 'w', title: 'Supplier score', on: 8, hot: [8], sub: [[8, '93.5 · A- preferred']], ring: true },
  },

  // [from, to, step it appears in, look, path override (wide layout only)]
  edges: [
    ['email', 'inv', 0, 'g'],
    ['email', 'mtr', 1, 'g', 'M28 21 C6 30 2 214 12 227'],
    ['email', 'bol', 1, 'g', 'M28 21 C2 34 2 280 28 293'],
    ['vnd', 'inv', 2, 't'],
    ['inv', 'po', 3, 't'],
    ['po', 'grn', 3, 'd'],
    ['inv', 'grn', 3, 't'],
    ['po', 'mtr', 4, 't'],
    ['grn', 'mtr', 4, 't'],
    ['msa', 'inv', 5, 't'],
    ['bol', 'grn', 5, 't'],
    ['p44', 'inv', 6, 't'],
    ['inv', 'dec', 7, 't'],
    ['p21', 'dec', 7, 't'],
    ['p43', 'dec', 7, 't'],
    ['grn', 'score', 8, 'w'],
    ['dec', 'score', 8, 'w'],
    ['hist', 'score', 8, 'w'],
  ],
};
