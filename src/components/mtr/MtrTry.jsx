import React from 'react';
import CertDemo from '../certs/CertDemo';

// The MTR page's try-it: the heading written over a photo of a mill
// certificate and a cut plate sample, with the live demo rising out of
// the photo. The demo itself is the shared one (CertDemo).
export default function MtrTry({ heading, demo }) {
  return (
    <section className="sec mx-try" id="try">
      <div className="wrap">
        <div className="mx-try-photo">
          <img src="/mtr/img/mtr-try.webp" alt="A mill test certificate beside a cut steel plate sample stamped with its heat number" loading="lazy" width="1088" height="608" />
          <h2 className="statement">{heading[0]} <span>{heading[1]}</span></h2>
        </div>
        <div className="mx-try-demo">
          <CertDemo demo={demo} />
        </div>
      </div>
    </section>
  );
}
