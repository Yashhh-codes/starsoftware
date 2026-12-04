import { useEffect, useState } from 'react';
import { TEST_MODE_EVENT } from '../utils/leads';
import './TestModeNote.css';

// On the demo address and local builds, forms send nothing (src/utils/leads.js).
// This note says so for a few seconds after a form is "sent", so nobody
// testing the demo thinks a real lead went out.
const SHOW_MS = 7000;

export default function TestModeNote() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let timer;
    const show = () => {
      setShown(true);
      clearTimeout(timer);
      timer = setTimeout(() => setShown(false), SHOW_MS);
    };
    window.addEventListener(TEST_MODE_EVENT, show);
    return () => {
      window.removeEventListener(TEST_MODE_EVENT, show);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="test-mode-note" role="status" aria-live="polite">
      {shown && (
        <p>
          <b>Test mode:</b> this preview address doesn&rsquo;t send forms. Nothing was sent; on starsoftware.co this form
          reaches the Star team.
        </p>
      )}
    </div>
  );
}
