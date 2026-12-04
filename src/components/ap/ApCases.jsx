import React from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// Case studies as tall photo cards, the story written over each photo.
// The photos are generic scenes of each kind of business, not the customers.
export default function ApCases({ cases }) {
  return (
    <section className="sec ax-cases" id="customers">
      <div className="wrap">
        <Head kicker={cases.kicker} heading={cases.heading} />
        <ul className="ax-case-list">
          {cases.items.map(([kind, name, text, photo, story]) => (
            <li key={name}>
              <img src={photo} alt="" loading="lazy" width="1088" height="608" />
              <div>
                <span>{kind}</span>
                <h3>{name}</h3>
                <p>{text}</p>
                <a href={story}>{cases.link}<Icon name="arr" /></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
