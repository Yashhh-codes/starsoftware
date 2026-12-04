import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from '../../hooks/useHomeMotion';
import { Statement } from './CertSections';
import { useIdleFade } from '../../utils/idleFade';

/* ---------- chapter bar ---------- */
// A sticky bar of the page's sections that marks the one being read.
// chapters: [[sectionId, label], ...]
// On phones the list scrolls sideways: the current chapter is kept centred
// and the edges fade where more chapters are hidden.
export function ChapterNav({ chapters }) {
  const [current, setCurrent] = useState(null);
  const [shown, setShown] = useState(false);
  const [edges, setEdges] = useState('');
  const listRef = useRef(null);
  const navRef = useRef(null);
  useIdleFade(navRef);

  useEffect(() => {
    const onScroll = () => {
      const first = document.getElementById(chapters[0][0]);
      setShown(!!first && first.getBoundingClientRect().top < window.innerHeight * 0.6);
      let at = null;
      chapters.forEach(([id]) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) at = id;
      });
      setCurrent(at);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [chapters]);

  // Which ends of the list have chapters scrolled out of view.
  const measureEdges = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const max = list.scrollWidth - list.clientWidth;
    setEdges(`${list.scrollLeft > 1 ? ' is-fade-l' : ''}${list.scrollLeft < max - 1 ? ' is-fade-r' : ''}`);
  }, []);

  useEffect(() => {
    measureEdges();
    window.addEventListener('resize', measureEdges);
    return () => window.removeEventListener('resize', measureEdges);
  }, [measureEdges]);

  // Keep the current chapter in view when the bar scrolls sideways (phones).
  useEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector('.is-on');
    if (el && list.scrollWidth > list.clientWidth) {
      const left = el.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft;
      list.scrollTo({ left: left - (list.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
    }
  }, [current]);

  return (
    <nav ref={navRef} className={`cn${shown ? ' is-shown' : ''}`} aria-label="On this page">
      <div className="cn-bar">
        <ol ref={listRef} className={edges.trim() || undefined} onScroll={measureEdges}>
          {chapters.map(([id, label], i) => (
            <li key={id}>
              <a href={`#${id}`} className={current === id ? 'is-on' : undefined} aria-current={current === id ? 'location' : undefined}>
                <span>{i + 1}</span>{label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

/* ---------- agents as an assembly line ---------- */
// Cards sit alternately above and below a track; a packet runs along it and
// each agent lights up as the work reaches it.
export function AgentLine({ agents }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.3 });
  const n = agents.items.length;
  return (
    <section className="sec al-sec" id="agents">
      <div className="wrap">
        <Statement text={agents.heading} />
        <div
          className={`al${onScreen ? ' is-on' : ''}`}
          ref={ref}
          style={{ '--n': n, '--cols': n + 1, '--dur': `${n * 1.4}s` }}
        >
          <div className="al-track" aria-hidden="true"><i /></div>
          {agents.items.map((a, i) => (
            <article
              className={`al-card${i % 2 ? ' is-low' : ''}`}
              key={a.title}
              style={{ '--c': a.c, '--i': i, gridColumn: `${i + 1} / span 2` }}
            >
              <span className="al-node" aria-hidden="true">{i + 1}</span>
              <div className="al-top">
                <span className="ma-ic"><svg viewBox="0 0 24 24" aria-hidden="true">{a.icon}</svg></span>
                {a.tag && <span className="ma-tag">{a.tag}</span>}
              </div>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- proof strip ---------- */
export function ProofStrip({ children }) {
  return <div className="ps">{children}</div>;
}
