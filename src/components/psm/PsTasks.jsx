import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Chip, Head, Ico, Label } from './parts';
import keepInPlace from '../../utils/keepInPlace';

// "Star AI Bots for supply chain": the Star team's six procurement tasks as
// a picker. The list stays short (tag and name); the chosen task opens on
// the right with its own small animation of the check it does (their
// mini demos, redrawn) and its description.

function Pop({ pop }) {
  return <Chip tone={pop[0]} className="ps-pop">{pop[1]}</Chip>;
}

function Visual({ t }) {
  switch (t.id) {
    case 'onboard':
      return (
        <ul className="ps-v-checks">
          {t.checks.map(([name, tone, chip], i) => (
            <li key={name} style={{ '--d': `${i * 0.5}s` }}><i aria-hidden="true" />{name}{chip && <Chip tone={tone}>{chip}</Chip>}</li>
          ))}
        </ul>
      );
    case 'ack':
    case 'coa':
      return (
        <div className="ps-v-minis">
          {t.minis.map(([k, v, fl]) => <p key={k} className={fl ? 'is-flash' : undefined}><span>{k}</span><b>{v}</b></p>)}
          <Pop pop={t.pop} />
        </div>
      );
    case 'receive':
      return (
        <div className="ps-v-pl">
          <p className="ps-v-pl-h"><span>{t.head[0]}</span><span>{t.head[1]}</span></p>
          {t.rows.map(([ic, name, q, st, cls]) => (
            <p key={name} className={cls ? 'is-short' : undefined}><Ico name={ic} /><span>{name}</span><b>{q}</b><em>{st}</em></p>
          ))}
          <p className="ps-v-pl-f">{t.foot}</p>
        </div>
      );
    case 'mtr':
      return (
        <div className="ps-v-spec">
          <div className="ps-v-bars">
            <span className="ps-v-line"><em>{t.line}</em></span>
            {t.heats.map((h, i) => <i key={h} className={i === 1 ? 'is-low' : undefined} />)}
          </div>
          <p className="ps-v-heats">{t.heats.map((h) => <span key={h}>{h}</span>)}</p>
          <Pop pop={t.pop} />
        </div>
      );
    case 'match':
      return (
        <div className="ps-v-three">
          <p>{t.three.map((x, i) => <React.Fragment key={x}>{i > 0 && <span aria-hidden="true" />}<b>{x}</b></React.Fragment>)}</p>
          <Pop pop={t.pop} />
        </div>
      );
    default:
      return null;
  }
}

export default function PsTasks({ tasks }) {
  const [at, setAt] = useState(0);
  const t = tasks.items[at];
  const onKey = (e) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const i = (at + d + tasks.items.length) % tasks.items.length;
    setAt(i);
    e.currentTarget.querySelectorAll('[role="tab"]')[i]?.focus();
  };
  return (
    <section className="sec ps-tasks" id="agents">
      <div className="wrap">
        <Head kicker={tasks.kicker} heading={tasks.heading} lede={tasks.lede} />
        <div className="ps-tasks-grid">
          <div className="ps-task-list" role="tablist" aria-orientation="vertical" aria-label={tasks.kicker} onKeyDown={onKey}>
            {tasks.items.map((x, i) => (
              <button key={x.id} type="button" role="tab" id={`ps-task-${x.id}`} aria-controls="ps-task-panel" aria-selected={i === at} tabIndex={i === at ? 0 : -1} style={{ '--i': i }} onClick={(e) => { keepInPlace(e.currentTarget); setAt(i); }}>
                <small>{x.tag}</small>
                <b>{x.title}</b>
                <Icon name="arr" />
              </button>
            ))}
          </div>
          <article className="ps-task" id="ps-task-panel" role="tabpanel" aria-labelledby={`ps-task-${t.id}`} key={t.id} style={{ '--at': at }}>
            <div className={`ps-task-vis is-${t.id}`} aria-hidden="true"><Visual t={t} /></div>
            <div className="ps-task-txt">
              <span className="ps-task-tag">{t.tag}</span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
              <a className="link" href="#demo"><Label text={tasks.more} /></a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
