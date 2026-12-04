import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { Head } from './parts';

// The onboarding pack: a photo of a supplier's documents on the desk,
// beside the five kinds of document as folder tabs. The chosen folder's
// documents are read one after another, each ticked as it is checked.
// The folders move on by themselves until someone picks one.
export default function ObDocuments({ documents }) {
  const { groups } = documents;
  const ref = useRef(null);
  const [picked, setPicked] = useState(null);
  const [auto] = useLoop(ref, groups.length * 2, { gap: 2600, hold: 2600 });
  const at = picked ?? Math.floor((Math.max(auto, 1) - 1) / 2) % groups.length;
  const g = groups[at];

  return (
    <section className="sec ob-docs" id="documents">
      <div className="wrap">
        <Head kicker={documents.kicker} heading={documents.heading} lede={documents.lede} />
        <div className="ob-docs-grid" ref={ref}>
          <div className="ob-docs-photo">
            <img src="/onboarding/img/ob-pack.webp" alt="A new supplier's onboarding folder open on a desk: tax form, bank letter, insurance and quality certificates" width="1088" height="608" loading="lazy" />
            <p key={at} aria-hidden="true"><b>{g.docs.length}</b>{g.title}</p>
          </div>
          <div className="ob-folders">
            <div className="ob-folder-tabs" role="tablist" aria-label="Onboarding documents">
              {groups.map((x, i) => (
                <button key={x.title} type="button" role="tab" aria-selected={i === at} onClick={() => setPicked(i)}>
                  {x.title}<span>{x.docs.length}</span>
                </button>
              ))}
            </div>
            <div className="ob-folder" role="tabpanel" key={at}>
              <p className="ob-folder-q">{g.text}</p>
              <ul>
                {g.docs.map((d, i) => (
                  <li key={d} style={{ '--i': i }}>
                    <Icon name="doc" /><span>{d}</span><i aria-hidden="true"><Icon name="check" /></i>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
