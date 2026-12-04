// On a phone, the tab lists on the rebuilt pages open each item's details
// right under the tapped item (the panel is moved there with CSS order).
// Opening one item closes the one above it, which would pull the tapped item
// up the screen; this keeps it where the finger was.
//
// Call it from the item's click handler, before the state change:
//   onClick={(e) => { keepInPlace(e.currentTarget); pick(i); }}
// React commits a click's update before the next frame, so by then the panel
// has moved and the item's drift can be measured and scrolled back.
export default function keepInPlace(el) {
  if (!el || typeof window === 'undefined') return;
  const top = el.getBoundingClientRect().top;
  requestAnimationFrame(() => {
    if (!el.isConnected) return;
    const drift = el.getBoundingClientRect().top - top;
    if (Math.abs(drift) > 1) window.scrollBy({ top: drift, left: 0, behavior: 'instant' });
  });
}
