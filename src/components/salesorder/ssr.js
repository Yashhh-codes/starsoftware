import useLoop from '../coa/useLoop';

// The build renders this page to HTML (scripts/prerender.mjs) so its file
// carries the full text for crawlers, AI tools and visitors without
// JavaScript. In that render every looping animation is written at its last
// step, its finished state, and step-through panels write every step (the
// ones not shown are hidden). In the browser the page renders fresh
// (src/main.jsx uses createRoot) and the animations play from the start.

export const SERVER = Boolean(import.meta.env.SSR);

// useLoop, but at the build its count is the last step.
export function useFinalLoop(ref, steps, opts) {
  const [n, setN] = useLoop(ref, steps, opts);
  return [SERVER ? steps : n, setN];
}
