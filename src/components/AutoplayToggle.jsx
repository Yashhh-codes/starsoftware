import React from 'react';

// The pause / play button of a section that plays its steps by itself
// (useAutoSteps), so anyone can stop the motion (WCAG 2.2.2), plus the
// polite live note that reads out the step a visitor picked. Styled by the
// page through `className`.
export default function AutoplayToggle({ stopped, onToggle, className = '' }) {
  return (
    <button type="button" className={className} onClick={onToggle} data-autoplay-toggle>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        {stopped
          ? <path d="M5 3.2v9.6L12.6 8z" fill="currentColor" />
          : <path d="M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z" fill="currentColor" />}
      </svg>
      <span>{stopped ? 'Play steps' : 'Pause steps'}</span>
    </button>
  );
}

const HIDDEN = { position: 'absolute', width: 1, height: 1, margin: -1, padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 };

export function LiveNote({ text }) {
  return <p aria-live="polite" style={HIDDEN}>{text}</p>;
}
