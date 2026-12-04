import React, { useCallback, useRef } from 'react';
import DemoIcon from './DemoIcon';
import { useDemoClock, useDemoStage } from '../../hooks/useDemoStage';
import './WorkflowDemo.css';

// Star's Workflow Studio, from the Star team's screen recording (previously a
// video): an MTR workflow is described in plain words, "Build it" is pressed
// and the studio lays out the steps on the canvas.

const PROMPT =
  'When a material test report is uploaded, classify the document, then extract heat number, mill name, chemical ' +
  'results and mechanical results. Check that chemical validation equals passed and mechanical validation equals ' +
  'passed. If it passes, send it to Ravikesh for approval. On approve, export to JSON and change document Status to ' +
  'Processed. If it does not pass, change document status to Hold. Then send an email to Ravikesh.';

// Timeline, in ms.
const TYPE_AT = 700;
const CHAR_MS = 24;
const TYPED = TYPE_AT + PROMPT.length * CHAR_MS;
const PRESS = TYPED + 700;
const CANVAS = PRESS + 1700;
const NODE_AT = CANVAS + 600;
const NODE_MS = 560;

// [id, kind, title, lines under the title]. Listed in the order they appear.
const NODES = [
  ['trigger', 'Step', 'MTR Upload Trigger', ['Upload document into the workflow.']],
  ['classify', 'Classifier', 'Classify Document', ['Classify incoming documents and route by result.']],
  ['extract', 'Extract', ['Heat Number', 'Mill Name', 'Chemical Results', 'Mechanical Results'], ['Pull fields by model or agent.']],
  ['both', 'Logic', 'Check Chemical and Mechanical Validation', ['Branch on a field or result.']],
  ['mech', 'Logic', 'Check Mechanical Validation', ['Branch on a field or result.']],
  ['hold', 'Action', 'Change Document Status to Hold', ['Set status → Hold', 'Change document status.']],
  ['approval', 'Approval', 'Approval', ['Ravikesh Indurkar', 'Route to a person.']],
  ['json', 'Action', 'Export to JSON', ['Post, retrieve, file or email.']],
  ['email', 'Action', 'Send Email to Ravikesh', ['Send email', 'Post, retrieve, file or email.']],
  ['processed', 'Action', 'Change document status to Processed', ['Set status → Processed', 'Change document status.']],
];
const ORDER = Object.fromEntries(NODES.map(([id], i) => [id, i]));
const SAVED = NODE_AT + NODES.length * NODE_MS + 700;
const TOTAL = SAVED + 4600;

// [from, to, label, tone]; an edge appears with its target node.
const EDGES = [
  ['trigger', 'classify'], ['classify', 'extract'], ['extract', 'both'],
  ['both', 'mech', 'Yes'], ['both', 'hold', 'No', 'no'], ['mech', 'hold', 'No', 'no'],
  ['mech', 'approval', 'Yes'], ['approval', 'json', 'On approve'], ['hold', 'email'], ['json', 'processed'],
];

// Node boxes per layout: [x, y, w]. The wide canvas pans to follow the build,
// then zooms out to fit, like the studio's own canvas.
const WIDE_NODES = {
  trigger: [40, 210, 150], classify: [250, 210, 150], extract: [460, 210, 150], both: [670, 210, 150],
  mech: [892, 210, 150], approval: [1114, 210, 150], json: [1360, 210, 150], processed: [1570, 210, 150],
  hold: [1114, 420, 150], email: [1360, 420, 150],
};
const NARROW_NODES = {
  trigger: [14, 110, 196], classify: [14, 182, 196], extract: [14, 254, 196], both: [14, 326, 196],
  mech: [14, 398, 196], approval: [14, 470, 196], json: [14, 542, 196], processed: [14, 614, 196],
  hold: [224, 450, 124], email: [224, 556, 124],
};
const CANVAS_W = 1760;
const VIEW = { w: 1228, h: 640, x: 52 };
const PORT_Y = 34; // where edges meet a node, from its top (wide layout)
const NARROW_H = 56; // node height in the phone layout

const WIDE = { w: 1280, h: 640, max: 1 };
const NARROW = { w: 360, h: 690, max: 1.5 };

const SIDEBAR = [
  ['home', 'Dashboard'], ['doc', 'File Type'], ['pulse', 'All Documents'],
  ['flow', 'Workflow Studio', 'open'], ['flow', 'Workflows', 'sub on'], ['bot', 'Agents', 'sub'], ['pulse', 'Monitor', 'sub'], ['users', 'Approvers', 'sub'],
  ['doc', 'View Documents'], ['search', 'Search Document'], ['copy', 'ASC Process'], ['cart', 'Procurement'], ['star', 'Payments'],
  ['card', 'Cash Management'], ['pulse', 'ERP'], ['doc', 'EDI'], ['grid', 'Template Builder'], ['chat', 'Chatbot'], ['bot', 'Reporting Agent'],
];
const WORKFLOWS = [
  ['Payments Reminder 1', 'Starts on a recurring schedule · Schedule · v1', '75% · 4 runs', true],
  ['Testing Oct 21 2026', 'Starts on a system or integration event · Vendor Account', 'no runs yet', true],
  ['Procurement Workflow', 'Starts on a system or integration event · Procurement · v1', 'no runs yet', true],
  ['Payments Reminder 3', 'Starts on a recurring schedule · Schedule · v1', 'no runs yet'],
  ['MTR Approvals', 'Starts when a document is uploaded to a matching document type', 'no runs yet'],
  ['Payments Reminder 2', 'Starts on a recurring schedule · Schedule · v1', 'no runs yet'],
  ['MTR', 'Starts when a document is uploaded to a matching document type', 'no runs yet'],
];

// What the scene shows at a given moment; the component re-renders only when
// this string changes.
const viewAt = (ms) => {
  if (ms < PRESS) return 'type';
  if (ms < CANVAS) return 'build';
  const count = Math.max(0, Math.min(NODES.length, Math.floor((ms - NODE_AT) / NODE_MS) + 1));
  return `canvas:${count}:${ms >= SAVED ? 1 : 0}:${ms >= SAVED && ms < TOTAL - 1200 ? 1 : 0}`;
};

function edgePath(a, b, narrow) {
  if (narrow) {
    if (a[0] === b[0]) return `M${a[0] + a[2] / 2} ${a[1] + NARROW_H} L${b[0] + b[2] / 2} ${b[1]}`;
    const x1 = a[0] + a[2];
    const y1 = a[1] + NARROW_H / 2;
    const x2 = b[0] + b[2] / 2;
    // A branch: out to the right, then down into the branch column.
    return b[0] > a[0] ? `M${x1} ${y1} H${x2 - 8} Q${x2} ${y1} ${x2} ${y1 + 8} V${b[1]}` : `M${a[0] + a[2] / 2} ${a[1] + NARROW_H} L${x2} ${b[1]}`;
  }
  const x1 = a[0] + a[2];
  const y1 = a[1] + PORT_Y;
  const x2 = b[0];
  const y2 = b[1] + PORT_Y;
  if (y1 === y2) return `M${x1} ${y1} L${x2} ${y2}`;
  return `M${x1} ${y1} C ${x1 + 70} ${y1}, ${x2 - 90} ${y2}, ${x2} ${y2}`;
}

function labelPos(a, b, narrow) {
  if (narrow) {
    if (b[0] > a[0]) return [(a[0] + a[2] + b[0] + b[2] / 2) / 2, a[1] + NARROW_H / 2];
    return [a[0] + a[2] / 2 + 30, a[1] + NARROW_H + 9];
  }
  if (a[1] === b[1]) return [(a[0] + a[2] + b[0]) / 2, a[1] + PORT_Y];
  return [a[0] + a[2] + (b[0] - a[0] - a[2]) * 0.45, (a[1] + b[1]) / 2 + PORT_Y + 6];
}

function Studio({ typedRef, restRef }) {
  return (
    <div className="wfd-studio">
      <aside className="wfd-side" aria-hidden="true">
        <b className="wfd-brand"><DemoIcon name="star" />Automation</b>
        <ul>
          {SIDEBAR.map(([icon, label, kind = '']) => (
            <li className={kind} key={label}><DemoIcon name={icon} />{label}</li>
          ))}
        </ul>
      </aside>
      <div className="wfd-main">
        <div className="wfd-topbar" aria-hidden="true"><span className="wfd-av">RI</span></div>
        <p className="wfd-title">Workflow Studio<span>Design, automate, and monitor document workflows</span></p>
        <div className="wfd-form">
          <small>Describe what you want to automate</small>
          <p className="wfd-q">What should this workflow do?</p>
          <div className="wfd-fields">
            <label><span>Name</span><i>e.g. Invoice approval</i></label>
            <label><span>Module</span><i className="sel">Accounts Payable</i></label>
          </div>
          <p className="wfd-prompt">
            <span ref={typedRef}>{PROMPT}</span><i className="wfd-caret" aria-hidden="true" /><span className="wfd-ghost" ref={restRef} aria-hidden="true" />
          </p>
          <span className="wfd-build"><span className="wfd-go">Build it</span><span className="wfd-busy"><i className="spin light" />Building…</span></span>
        </div>
        <div className="wfd-list" aria-hidden="true">
          <div className="wfd-tabs"><b>Your workflows</b><span>Create manually</span></div>
          <div className="wfd-search"><DemoIcon name="search" />Search workflows…<em>All status</em></div>
          <ul>
            {WORKFLOWS.map(([name, desc, runs, live]) => (
              <li key={name}><b className={live ? 'live' : ''}>{name}</b><span>{desc}</span><em>{runs}</em></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Canvas({ count, fit, toast, narrow }) {
  const boxes = narrow ? NARROW_NODES : WIDE_NODES;
  let camera = 'none';
  if (!narrow) {
    if (fit) {
      const s = VIEW.w / CANVAS_W;
      // Centre the graph (rows 210-520) in the area below the header.
      camera = `translate(0px, ${Math.round(345 - 365 * s)}px) scale(${s})`;
    } else {
      const newest = NODES[Math.max(0, count - 1)][0];
      const right = boxes[newest][0] + boxes[newest][2] + 120;
      camera = `translateX(${-Math.max(0, Math.min(CANVAS_W - VIEW.w, right - VIEW.w))}px)`;
    }
  }
  const shown = (id) => ORDER[id] < count;

  return (
    <div className="wfd-canvas">
      <aside className="wfd-rail" aria-hidden="true">
        {['star', 'home', 'doc', 'pulse', 'flow', 'search', 'copy', 'cart', 'star', 'card', 'grid', 'chat'].map((icon, i) => (
          <DemoIcon name={icon} className={i === 4 ? 'on' : ''} key={i} />
        ))}
      </aside>
      <div className="wfd-bar">
        <DemoIcon name="back" />
        <p><b>Material Test Report Processing</b><em>Mtr</em><span>Workflow Studio</span></p>
        <span className="wfd-find" aria-hidden="true"><DemoIcon name="search" />Search steps or actions<kbd>Ctrl K</kbd></span>
        <span className="wfd-save" aria-hidden="true"><DemoIcon name="save" />Save</span>
        <span className="wfd-pub" aria-hidden="true">Publish</span>
      </div>
      <span className="wfd-ready"><DemoIcon name="check" />Ready to publish</span>
      <div className="wfd-view">
        <div className="wfd-layer" style={{ transform: camera }}>
          <svg className="wfd-edges" style={{ width: narrow ? 360 : CANVAS_W, height: 640 }} aria-hidden="true">
            <defs>
              <marker id="wfd-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#3fbf7f" /></marker>
              <marker id="wfd-arrow-no" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#e0465c" /></marker>
            </defs>
            {EDGES.map(([from, to, , tone]) => (
              <path
                key={`${from}-${to}`}
                className={`${tone || ''}${shown(to) && shown(from) ? ' on' : ''}`}
                d={edgePath(boxes[from], boxes[to], narrow)}
                markerEnd={`url(#${tone ? 'wfd-arrow-no' : 'wfd-arrow'})`}
              />
            ))}
          </svg>
          {EDGES.filter((e) => e[2]).map(([from, to, label, tone]) => {
            const [x, y] = labelPos(boxes[from], boxes[to], narrow);
            return (
              <span
                className={`wfd-lbl ${tone || ''}${shown(to) && shown(from) ? ' on' : ''}`}
                style={{ left: x, top: y }}
                key={`${from}-${to}`}
              >
                {label}
              </span>
            );
          })}
          <ol className="wfd-nodes">
            {NODES.map(([id, kind, title, lines]) => {
              const [x, y, w] = boxes[id];
              return (
                <li className={`wfd-node k-${kind.toLowerCase()}${shown(id) ? ' on' : ''}`} style={{ left: x, top: y, width: w }} key={id}>
                  <em>{kind}</em>
                  <b>{Array.isArray(title) ? title.map((t) => <span key={t}>{t}</span>) : title}</b>
                  {lines.map((l) => <small key={l}>{l}</small>)}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <span className="wfd-edit" aria-hidden="true"><DemoIcon name="sparkle" />Edit a step… e.g. change approval to Ravikesh</span>
      <span className="wfd-zoom" aria-hidden="true"><i className="wfd-mini" />– {fit ? '70%' : '100%'} + <b>Fit</b></span>
      <span className={`wfd-toast${toast ? ' on' : ''}`} aria-hidden="true"><DemoIcon name="check" />Workflow saved.</span>
    </div>
  );
}

export default function WorkflowDemo() {
  const wrapRef = useRef(null);
  const typedRef = useRef(null);
  const restRef = useRef(null);
  const mode = useDemoStage(wrapRef, { wide: WIDE, narrow: NARROW, breakpoint: 760 });
  const lastChars = useRef(-1);
  const onFrame = useCallback((ms) => {
    const chars = Math.max(0, Math.min(PROMPT.length, Math.floor((ms - TYPE_AT) / CHAR_MS)));
    if (chars === lastChars.current || !typedRef.current) return;
    lastChars.current = chars;
    typedRef.current.textContent = PROMPT.slice(0, chars);
    restRef.current.textContent = PROMPT.slice(chars);
  }, []);
  const clock = useDemoClock(wrapRef, { total: TOTAL, restAt: TOTAL - 600, derive: viewAt, onFrame });
  const [phase, nodes, fit, toast] = clock.view.split(':');
  const count = phase === 'canvas' ? +nodes : 0;
  const narrow = mode === 'narrow';

  return (
    <div className="sc-frame wfd-frame">
      <div className="sc-bar">
        <i /><i /><i />
        <span>Workflow studio</span>
        {!clock.reduce && (
          <button
            className="sc-ctl"
            type="button"
            onClick={() => clock.setPaused(!clock.paused)}
            aria-label={clock.paused ? 'Play the walkthrough' : 'Pause the walkthrough'}
          >
            <DemoIcon name={clock.paused ? 'play' : 'pause'} />
          </button>
        )}
      </div>
      <div className="scene-wrap wfd-wrap" ref={wrapRef}>
        <div className={`wfd ${mode} is-${phase}${clock.reduce ? ' reduce' : ''}`}>
          <Studio typedRef={typedRef} restRef={restRef} />
          <Canvas count={count} fit={fit === '1' || narrow} toast={toast === '1'} narrow={narrow} />
        </div>
      </div>
    </div>
  );
}
