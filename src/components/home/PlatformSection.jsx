import React from 'react';
import IntegrationHub from './IntegrationHub';

export default function PlatformSection() {
  return (
    <section className="sec sec-dark" id="products">
      <div className="wrap">
        <h2 className="statement">
          Your systems don't need another database.{' '}
          <span>
            They need better data. Star turns documents into structured, validated records and sends them where the
            work happens.
          </span>
        </h2>
        <IntegrationHub />
      </div>

    </section>
  );
}
