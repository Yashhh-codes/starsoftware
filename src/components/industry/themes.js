// Each industry page's own character: the motif its hero canvas draws
// behind the copy. Every page uses the one site palette (client, Nov 20:
// light mode and one palette on every page), so the motif is drawn in the
// site's purple with teal for its secondary marks, softly, on the light hero.
// The documents drawn on the page follow each industry's own paperwork (see
// DocSheet.jsx).
export const THEMES = {
  'metal-fabrication': { motif: 'weld' },
  'metal-service-centers': { motif: 'coil' },
  'steel-metal-manufacturing': { motif: 'melt' },
  'pharmaceutical-manufacturing': { motif: 'lattice' },
  construction: { motif: 'frame' },
  'wholesale-distribution': { motif: 'network' },
};

// The site palette as "r,g,b" for the canvas: purple #493ee5, teal #0092b8.
export const CANVAS = { c: '73,62,229', t: '0,146,184' };
