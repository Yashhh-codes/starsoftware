import React from 'react';
import Icon from '../home/Icon';
import { CoaRegulations } from './CertStandards';

// The COA page's regulations section (deck slides 25 to 33): the shared
// industry tabs and certificate (CertStandards, also on the preview page),
// followed on this page by the compliance steps, what Star helps with and
// the risk line.
export default function CoaRegMap({ intro, industries, regs, compliance }) {
  return (
    <CoaRegulations intro={intro} industries={industries} regs={regs}>
      <ol className="cc-steps">
        {compliance.steps.map((s, i) => <li key={s}><span>{i + 1}</span>{s}</li>)}
      </ol>
      <div className="cc-helps">
        {compliance.helps.map(([icon, title, text]) => (
          <div key={title}>
            <span className="ico"><Icon name={icon} /></span>
            <b>{title}</b>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <div className="cc-risk">
        <p><Icon name="alert" />{compliance.risk[0]} <b>{compliance.risk[1]}</b></p>
        <small>{compliance.disclaimer}</small>
      </div>
    </CoaRegulations>
  );
}
