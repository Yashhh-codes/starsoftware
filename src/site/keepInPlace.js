// Ported from the live site (starsoftware.co), chunk keepInPlace--zpG8Fng.js.
function keepInPlace(t) {
  if (!t || typeof window > "u") return;
  const e = t.getBoundingClientRect().top;
  requestAnimationFrame(() => {
    if (!t.isConnected) return;
    const n = t.getBoundingClientRect().top - e;
    Math.abs(n) > 1 && window.scrollBy({
      top: n,
      left: 0,
      behavior: "instant"
    });
  });
}
export { keepInPlace };
