// The RFQ data (data/rfqPage, shared with the old page at /old/rfq-to-quote)
// gives each file and agent its own colour. On this page they take the
// site's one palette instead: purple and teal, nothing else.
const TONES = {
  '#493ee5': '#493ee5',
  '#635bff': '#635bff',
  '#0e7a55': '#00647a',
  '#c0264a': '#635bff',
  '#2160d9': '#0092b8',
  '#d97706': '#493ee5',
};

export default function tone(c) {
  return TONES[String(c).toLowerCase()] || '#493ee5';
}
