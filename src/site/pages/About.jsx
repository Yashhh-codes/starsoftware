// Ported from the live site (starsoftware.co), chunk About-BlpvqvwR.js.
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, ScanText, BadgeCheck, Users, ChevronDown, FlaskConical, Receipt, GraduationCap, FileText, Database, GitCompareArrows, ShieldCheck, Route, Zap, UserCheck, TrendingUp, Sparkles, Activity, ArrowUpRight, Bot, BrainCircuit, ChartLine, CircleCheck, FileCheckCorner, FileSpreadsheet, MessageSquareMore, Network, Quote, SearchX, ShoppingCart, Stamp, Target, Timer, Truck, Workflow } from 'lucide-react';
import { ABOUT_HERO, ABOUT_STORY, ABOUT_CHALLENGE, ABOUT_MISSION, ABOUT_HOW, ABOUT_WHERE, ABOUT_AGENTS, ABOUT_CAPABILITIES, ABOUT_OUTCOMES, ABOUT_BELIEF, ABOUT_PHOTOS, unsplash } from '../aboutData';
import { Breadcrumb, TRAILS } from '../Breadcrumb';
import { usePageMeta, CONTACT_PATH, DEMO_PATH } from '../core';
import { Navbar, Footer } from '../Footer';
import { Marked, emph } from '../Marked';
import { MtEyebrow } from '../MtrParts';
import { usePrefersReducedMotion, useReveal } from '../useMotion';
import './About.page.css';

/**
* @license lucide-react v1.40.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/ /**
   * @license lucide-react v1.40.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */ /**
      * @license lucide-react v1.40.0 - ISC
      *
      * This source code is licensed under the ISC license.
      * See the LICENSE file in the root directory of this source tree.
      */ /**
         * @license lucide-react v1.40.0 - ISC
         *
         * This source code is licensed under the ISC license.
         * See the LICENSE file in the root directory of this source tree.
         */ /**
            * @license lucide-react v1.40.0 - ISC
            *
            * This source code is licensed under the ISC license.
            * See the LICENSE file in the root directory of this source tree.
            */ /**
               * @license lucide-react v1.40.0 - ISC
               *
               * This source code is licensed under the ISC license.
               * See the LICENSE file in the root directory of this source tree.
               */ /**
                  * @license lucide-react v1.40.0 - ISC
                  *
                  * This source code is licensed under the ISC license.
                  * See the LICENSE file in the root directory of this source tree.
                  */ /**
                     * @license lucide-react v1.40.0 - ISC
                     *
                     * This source code is licensed under the ISC license.
                     * See the LICENSE file in the root directory of this source tree.
                     */ /**
                        * @license lucide-react v1.40.0 - ISC
                        *
                        * This source code is licensed under the ISC license.
                        * See the LICENSE file in the root directory of this source tree.
                        */ /**
                           * @license lucide-react v1.40.0 - ISC
                           *
                           * This source code is licensed under the ISC license.
                           * See the LICENSE file in the root directory of this source tree.
                           */ /**
                              * @license lucide-react v1.40.0 - ISC
                              *
                              * This source code is licensed under the ISC license.
                              * See the LICENSE file in the root directory of this source tree.
                              */ /**
                                 * @license lucide-react v1.40.0 - ISC
                                 *
                                 * This source code is licensed under the ISC license.
                                 * See the LICENSE file in the root directory of this source tree.
                                 */ /**
                                    * @license lucide-react v1.40.0 - ISC
                                    *
                                    * This source code is licensed under the ISC license.
                                    * See the LICENSE file in the root directory of this source tree.
                                    */ /**
                                       * @license lucide-react v1.40.0 - ISC
                                       *
                                       * This source code is licensed under the ISC license.
                                       * See the LICENSE file in the root directory of this source tree.
                                       */ /**
                                          * @license lucide-react v1.40.0 - ISC
                                          *
                                          * This source code is licensed under the ISC license.
                                          * See the LICENSE file in the root directory of this source tree.
                                          */ /**
                                             * @license lucide-react v1.40.0 - ISC
                                             *
                                             * This source code is licensed under the ISC license.
                                             * See the LICENSE file in the root directory of this source tree.
                                             */ /**
                                                * @license lucide-react v1.40.0 - ISC
                                                *
                                                * This source code is licensed under the ISC license.
                                                * See the LICENSE file in the root directory of this source tree.
                                                */ /**
                                                   * @license lucide-react v1.40.0 - ISC
                                                   *
                                                   * This source code is licensed under the ISC license.
                                                   * See the LICENSE file in the root directory of this source tree.
                                                   */function CP({
  name: a,
  sizes: s,
  eager: t = false,
  className: i = ""
}) {
  const {
    id: c,
    alt: G
  } = ABOUT_PHOTOS[a];
  return <img className={i} src={unsplash(c, 1200)} srcSet={[600, 900, 1200, 1800].map(A => `${unsplash(c, A)} ${A}w`).join(", ")} sizes={s} alt={G} loading={t ? "eager" : "lazy"} decoding="async" />;
}
function Pe(a) {
  const s = document.querySelector(a.currentTarget.getAttribute("href"));
  if (!s) return;
  a.preventDefault();
  const t = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  s.scrollIntoView({
    behavior: t ? "auto" : "smooth",
    block: "start"
  });
}
const Fe = [FlaskConical, Receipt, ShoppingCart, GraduationCap];
function Ue() {
  return <section className="ab-hero" aria-labelledby="ab-hero-title"><div className="ab-hero-bg" aria-hidden="true" /><div className="mt-wrap"><Breadcrumb trail={TRAILS.company("About us")} className="ab-crumbs" /><p className="mt-chip ab-hero-chip" data-reveal={true}><i aria-hidden="true" />{ABOUT_HERO.eyebrow}</p><div className="ab-hero-grid"><h1 id="ab-hero-title" className="ab-h1" data-reveal={true} style={{
          "--rv-delay": "80ms"
        }}><Marked text={ABOUT_HERO.title} marks={[{
            phrase: ABOUT_HERO.titleHighlight,
            render: emph
          }]} /></h1><div className="ab-hero-side" data-reveal={true} style={{
          "--rv-delay": "180ms"
        }}><p className="ab-hero-text">{ABOUT_HERO.text}</p><div className="mt-actions"><a className="mt-btn mt-btn--primary" href={CONTACT_PATH}>{ABOUT_HERO.primaryCta}<ArrowRight size={18} aria-hidden="true" /></a><a className="mt-btn mt-btn--ghost" href="#solutions" onClick={Pe}>{ABOUT_HERO.secondaryCta}<ChevronDown size={18} aria-hidden="true" /></a></div></div></div></div><div className="ab-band-wrap"><ul className="ab-band" aria-label="Where Star works">{ABOUT_HERO.band.map((a, s) => {
          const CT = Fe[s];
          return <li key={a.label} className="ab-band-item" data-reveal="scale" style={{
            "--rv-delay": `${200 + s * 90}ms`
          }}><CP name={a.photo} sizes="(max-width: 760px) 50vw, 25vw" eager={s < 2} /><span className="ab-band-label"><span className="ab-band-ic" aria-hidden="true"><CT size={14} /></span>{a.label}</span></li>;
        })}</ul><span className="ab-band-line" aria-hidden="true" /></div></section>;
}
const Ve = [ShoppingCart, Receipt, FileCheckCorner, FlaskConical, GraduationCap];
function De() {
  return <section className="mt-sec ab-story" aria-labelledby="ab-story-title"><div className="mt-wrap ab-story-grid"><div className="ab-story-copy"><h2 id="ab-story-title" className="mt-h2 ab-h2-xl" data-reveal={true}><Marked text={ABOUT_STORY.title} marks={[{
            phrase: "information.",
            render: emph
          }]} /></h2><p className="ab-story-text" data-reveal={true} style={{
          "--rv-delay": "100ms"
        }}>{ABOUT_STORY.text}</p></div><ol className="ab-docs">{ABOUT_STORY.documents.map((a, s) => {
          const CT2 = Ve[s];
          return <li key={a.doc} className="ab-doc" data-reveal={true} style={{
            "--rv-delay": `${s * 90}ms`
          }}><span className="ab-doc-ic" aria-hidden="true"><CT2 size={19} /></span><p className="ab-doc-text"><b>{a.doc}</b>{" "}{a.role}</p><span className="ab-doc-n" aria-hidden="true">{String(s + 1).padStart(2, "0")}</span></li>;
        })}</ol></div></section>;
}
const Ge = [FileText, Mail, FileSpreadsheet, Truck, Database],
  We = [ScanText, GitCompareArrows, ShieldCheck, SearchX, Stamp];
function Ye() {
  return <section className="mt-sec mt-sec--soft ab-challenge" aria-labelledby="ab-challenge-title"><div className="mt-wrap ab-challenge-grid"><figure className="ab-scatter" data-reveal="scale"><CP name="paperwork" sizes="(max-width: 1023px) 100vw, 45vw" /><span className="ab-scatter-shade" aria-hidden="true" /><ul className="ab-sources" aria-label="Where the information sits">{ABOUT_CHALLENGE.sources.map((a, s) => {
            const CT3 = Ge[s];
            return <li key={a} className={`ab-source ab-source--${s + 1}`}><CT3 size={14} aria-hidden="true" />{a}</li>;
          })}</ul></figure><div className="ab-challenge-copy"><MtEyebrow>{ABOUT_CHALLENGE.eyebrow}</MtEyebrow><h2 id="ab-challenge-title" className="mt-h2" data-reveal={true}><Marked text={ABOUT_CHALLENGE.title} marks={[{
            phrase: "The context and actions are not.",
            render: emph
          }]} sentences={true} /></h2><p className="mt-lead" data-reveal={true} style={{
          "--rv-delay": "80ms"
        }}>{ABOUT_CHALLENGE.text}</p><ul className="ab-work">{ABOUT_CHALLENGE.work.map((a, s) => {
            const CT4 = We[s];
            return <li key={a} className="ab-work-item" data-reveal={true} style={{
              "--rv-delay": `${120 + s * 60}ms`
            }}><span className="ab-work-ic" aria-hidden="true"><CT4 size={15} /></span>{a}<span className="ab-work-tag">Manual</span></li>;
          })}</ul><p className="ab-closing" data-reveal={true}><Timer size={18} aria-hidden="true" />{ABOUT_CHALLENGE.closing}</p></div></div></section>;
}
function Ze() {
  return <section className="mt-sec ab-mission" aria-labelledby="ab-mission-title"><div className="ab-mission-bg" aria-hidden="true"><span className="mt-orb mt-orb--a" /><span className="mt-orb mt-orb--b" /></div><div className="mt-wrap"><h2 id="ab-mission-title" className="mt-h2 ab-mission-title" data-reveal={true}>{ABOUT_MISSION.title}</h2><div className="ab-mission-grid"><p className="ab-mission-lead" data-reveal={true} style={{
          "--rv-delay": "80ms"
        }}>{ABOUT_MISSION.lead}</p><p className="ab-mission-text" data-reveal={true} style={{
          "--rv-delay": "160ms"
        }}>{ABOUT_MISSION.text}</p></div><blockquote className="ab-quote" data-reveal="scale"><Quote size={28} className="ab-quote-mark" aria-hidden="true" /><p><Marked text={ABOUT_MISSION.quote} marks={[{
            phrase: "intelligence drives action.",
            render: emph
          }]} /></p></blockquote></div></section>;
}
const Ke = [ScanText, GitCompareArrows, BrainCircuit, Workflow, Network];
function Qe() {
  const a = ABOUT_HOW.title.split(" ");
  return <section className="mt-sec ab-approach" aria-labelledby="ab-approach-title"><div className="mt-wrap"><div className="mt-head mt-head--center ab-approach-head"><MtEyebrow>{ABOUT_HOW.eyebrow}</MtEyebrow><h2 id="ab-approach-title" className="mt-h2 ab-verbs" data-reveal={true}>{a.map((s, t) => <React.Fragment key={s}>{t > 0 && " "}<span className="ab-verb" style={{
              "--i": t
            }}>{s}</span></React.Fragment>)}</h2></div><ol className="ab-steps"><span className="ab-steps-line" aria-hidden="true" />{ABOUT_HOW.steps.map((s, t) => {
          const CI = Ke[t];
          return <li key={s.title} className="ab-step" data-reveal={true} style={{
            "--rv-delay": `${t * 100}ms`,
            "--i": t
          }}><span className="ab-step-node" aria-hidden="true"><CI size={20} /></span><span className="ab-step-n">{String(t + 1).padStart(2, "0")}</span><h3 className="ab-step-title">{s.title}</h3><p className="ab-step-text">{s.text}</p></li>;
        })}</ol></div></section>;
}
const Xe = {
  "Manufacturing Quality": FlaskConical,
  Finance: Receipt,
  Procurement: ShoppingCart,
  Education: GraduationCap
};
function CC({
  item: a,
  feature: s = false,
  index: t
}) {
  const CI2 = Xe[a.area];
  return <article className={`ab-sol${s ? " ab-sol--feature" : ""}`} data-reveal={true} style={{
    "--rv-delay": `${t * 90}ms`
  }}><div className="ab-sol-media"><CP name={a.photo} sizes={s ? "(max-width: 1023px) 100vw, 50vw" : "(max-width: 760px) 100vw, (max-width: 1023px) 50vw, 33vw"} /><span className="ab-sol-area"><CI2 size={14} aria-hidden="true" />{a.area}</span></div><div className="ab-sol-body"><h3 className="ab-sol-title">{a.title}</h3><p className="ab-sol-text">{a.text}</p>{a.links && <div className="ab-sol-links">{a.links.map(c => <Link key={c.to} className="ab-sol-link" to={c.to}>{c.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}</div>}</div></article>;
}
function Je() {
  const [a, ...s] = ABOUT_WHERE.items,
    {
      studio: t
    } = ABOUT_WHERE;
  return <section id="solutions" className="mt-sec mt-sec--soft ab-solutions" aria-labelledby="ab-solutions-title"><div className="mt-wrap"><div className="ab-sol-head"><div><MtEyebrow>{ABOUT_WHERE.eyebrow}</MtEyebrow><h2 id="ab-solutions-title" className="mt-h2" data-reveal={true}><Marked text={ABOUT_WHERE.title} marks={[{
              phrase: "Beyond Individual Documents",
              render: emph
            }]} /></h2></div><p className="mt-lead" data-reveal={true} style={{
          "--rv-delay": "80ms"
        }}>{ABOUT_WHERE.text}</p></div><div className="ab-sols"><CC item={a} feature={true} index={0} />{s.map((i, c) => <CC key={i.title} item={i} index={c + 1} />)}<article className="ab-studio" data-reveal={true}><div className="ab-studio-body"><span className="ab-studio-area"><Workflow size={14} aria-hidden="true" />{t.area}</span><h3 className="ab-studio-title">{t.title}</h3><p className="ab-studio-text">{t.text}</p><ul className="ab-studio-parts" aria-label="What Workflow Studio brings together">{["Documents", "AI agents", "Business rules", "People", "Enterprise applications"].map((i, c) => <li key={i} style={{
                "--i": c
              }}>{i}</li>)}</ul></div><div className="ab-studio-media"><CP name={t.photo} sizes="(max-width: 1023px) 100vw, 45vw" /></div></article></div><p className="ab-vision" data-reveal={true}><Marked text={ABOUT_WHERE.closing} marks={[{
          phrase: "it connects information, decisions and actions across the enterprise.",
          render: emph
        }]} /></p></div></section>;
}
const ea = [ScanText, GitCompareArrows, BadgeCheck, ChartLine, SearchX],
  aa = [Route, Zap, MessageSquareMore, Users, Activity];
function Sa() {
  return <section className="mt-sec ab-agents" aria-labelledby="ab-agents-title"><div className="mt-wrap"><div className="ab-agents-head"><MtEyebrow>{ABOUT_AGENTS.eyebrow}</MtEyebrow><h2 id="ab-agents-title" className="mt-h2" data-reveal={true}><Marked text={ABOUT_AGENTS.title} marks={[{
            phrase: "Workflows That Move It Forward.",
            render: emph
          }]} sentences={true} /></h2></div><div className="ab-agents-grid"><div className="ab-agents-copy"><p className="ab-agents-lead" data-reveal={true} style={{
            "--rv-delay": "80ms"
          }}>{ABOUT_AGENTS.lead}</p>{ABOUT_AGENTS.text.map((a, s) => <p key={a.slice(0, 20)} className="ab-agents-text" data-reveal={true} style={{
            "--rv-delay": `${140 + s * 60}ms`
          }}>{a}</p>)}</div><div className="ab-lanes" data-reveal="scale" aria-hidden="true"><div className="ab-lane"><p className="ab-lane-title"><Bot size={15} />AI agents</p><ul>{ABOUT_AGENTS.agentTasks.map((a, s) => {
                const CT5 = ea[s];
                return <li key={a} className="ab-agent" style={{
                  "--i": s
                }}><CT5 size={14} />{a}</li>;
              })}</ul></div><div className="ab-lanes-link"><span /></div><div className="ab-lane ab-lane--flow"><p className="ab-lane-title"><Workflow size={15} />Workflow</p><ul>{ABOUT_AGENTS.workflowActions.map((a, s) => {
                const CT6 = aa[s];
                return <li key={a} className="ab-action" style={{
                  "--i": s
                }}><CT6 size={14} />{a}</li>;
              })}</ul></div></div></div><figure className="ab-human" data-reveal="scale"><CP name="expert" sizes="(max-width: 1023px) 100vw, 80vw" /><figcaption className="ab-human-caption"><span className="ab-human-ic" aria-hidden="true"><UserCheck size={20} /></span><p>{ABOUT_AGENTS.human}</p></figcaption></figure></div></section>;
}
const ta = [ScanText, ShieldCheck, BrainCircuit, Workflow, ChartLine, Network];
function Ra() {
  return <section className="mt-sec mt-sec--soft ab-caps" aria-labelledby="ab-caps-title"><div className="mt-wrap"><div className="mt-head mt-head--center"><MtEyebrow>{ABOUT_CAPABILITIES.eyebrow}</MtEyebrow><h2 id="ab-caps-title" className="mt-h2" data-reveal={true}><Marked text={ABOUT_CAPABILITIES.title} marks={[{
            phrase: "Core Capabilities",
            render: emph
          }]} /></h2></div><ul className="ab-cap-grid">{ABOUT_CAPABILITIES.items.map((a, s) => {
          const CT7 = ta[s];
          return <li key={a.title} className="ab-cap" data-reveal={true} style={{
            "--rv-delay": `${s % 3 * 90 + Math.floor(s / 3) * 120}ms`
          }}><span className="ab-cap-top"><span className="ab-cap-ic" aria-hidden="true"><CT7 size={22} /></span><span className="ab-cap-n" aria-hidden="true">{String(s + 1).padStart(2, "0")}</span></span><h3 className="ab-cap-title">{a.title}</h3><p className="ab-cap-text">{a.text}</p></li>;
        })}</ul></div></section>;
}
const ia = [TrendingUp, Timer, ShieldCheck, CircleCheck, Target],
  O = [727, 455],
  D = [[575, 390, 7], [600, 545, 5], [690, 290, 8], [862, 340, 6], [890, 505, 9], [790, 612, 5]],
  ca = [[420, 300, 4], [470, 470, 6], [400, 610, 5], [525, 190, 7], [505, 655, 5], [640, 150, 6], [830, 180, 8], [960, 250, 5], [1060, 335, 6], [1010, 445, 7], [1110, 520, 5], [975, 610, 6], [1075, 680, 4], [580, 720, 5], [895, 720, 6], [740, 760, 5]],
  la = [[460, 380], [560, 280], [930, 170], [1120, 420], [1040, 560], [450, 540], [660, 660], [850, 660], [380, 200], [1100, 240], [720, 200], [990, 330]],
  g = [...D, ...ca],
  na = g.flatMap((a, s) => g.slice(s + 1).filter(t => Math.hypot(a[0] - t[0], a[1] - t[1]) < 185).map(t => [a, t]));
function Da() {
  return <svg className="ab-net" viewBox="0 0 1500 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="ab-net-halo"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>{na.map(([a, s]) => <line key={`${a}-${s}`} x1={a[0]} y1={a[1]} x2={s[0]} y2={s[1]} />)}{D.map(([a, s]) => <line key={`ray-${a}-${s}`} className="ab-net-ray" x1={a} y1={s} x2={O[0]} y2={O[1]} />)}{g.map(([a, s, t], i) => <g key={`${a}-${s}`} className="ab-net-node" style={{
      "--i": i
    }}><circle className="ab-net-halo" cx={a} cy={s} r={t * 3.2} /><circle cx={a} cy={s} r={t} /></g>)}{la.map(([a, s]) => <circle key={`dust-${a}-${s}`} className="ab-net-dust" cx={a} cy={s} r="2.5" />)}</svg>;
}
function Oa() {
  const {
    objective: a
  } = ABOUT_OUTCOMES;
  return <section className="mt-sec ab-outcomes" aria-labelledby="ab-outcomes-title"><div className="mt-wrap"><div className="ab-outcomes-grid"><div className="ab-outcomes-copy"><MtEyebrow>{ABOUT_OUTCOMES.eyebrow}</MtEyebrow><h2 id="ab-outcomes-title" className="mt-h2" data-reveal={true}><Marked text={ABOUT_OUTCOMES.title} marks={[{
              phrase: "Business Outcomes",
              render: emph
            }]} /></h2><p className="ab-outcomes-lead" data-reveal={true} style={{
            "--rv-delay": "80ms"
          }}>{ABOUT_OUTCOMES.lead}</p>{ABOUT_OUTCOMES.text.map((s, t) => <p key={s.slice(0, 20)} className="ab-outcomes-text" data-reveal={true} style={{
            "--rv-delay": `${140 + t * 60}ms`
          }}>{s}</p>)}</div><figure className="ab-objective" data-reveal="scale"><CP name="idea" sizes="(max-width: 1023px) 100vw, 45vw" /><Da /><figcaption className="ab-objective-card"><span className="ab-objective-label"><Target size={13} aria-hidden="true" />{a.label}</span><p className="ab-objective-title">{a.title}</p></figcaption></figure></div><div className="ab-aims"><p className="ab-aims-text" data-reveal={true}>{a.text}</p><ul className="ab-aim-list">{a.aims.map((s, t) => {
            const CI3 = ia[t];
            return <li key={s} className="ab-aim" data-reveal={true} style={{
              "--rv-delay": `${t * 70}ms`
            }}><span className="ab-aim-ic" aria-hidden="true"><CI3 size={18} /></span>{s}</li>;
          })}<li className="ab-aim ab-aim--people" data-reveal={true} style={{
            "--rv-delay": "350ms"
          }}><span className="ab-aim-ic" aria-hidden="true"><UserCheck size={18} /></span>People stay in control</li></ul></div></div></section>;
}
const ha = [FileText, Sparkles, Zap];
function Ma() {
  return <section className="mt-sec ab-belief" aria-labelledby="ab-belief-title"><div className="ab-belief-bg" aria-hidden="true" /><div className="mt-wrap"><MtEyebrow>{ABOUT_BELIEF.eyebrow}</MtEyebrow><h2 id="ab-belief-title" className="ab-belief-lines">{ABOUT_BELIEF.lines.map((a, s) => {
          const CT8 = ha[s];
          return <span key={a} className={`ab-belief-line ab-belief-line--${s + 1}`} data-reveal={true} style={{
            "--rv-delay": `${s * 140}ms`
          }}><span className="ab-belief-ic" aria-hidden="true"><CT8 size={20} /></span><span>{s === 2 ? <Marked text={a} marks={[{
                phrase: "turns insight into action.",
                render: emph
              }]} /> : a}</span></span>;
        })}</h2><div className="ab-belief-foot"><p className="ab-belief-text" data-reveal={true}>{ABOUT_BELIEF.text}</p><div className="mt-actions" data-reveal={true} style={{
          "--rv-delay": "100ms"
        }}><a className="mt-btn mt-btn--primary" href={CONTACT_PATH}>{ABOUT_BELIEF.primaryCta}<ArrowRight size={18} aria-hidden="true" /></a><a className="mt-btn ab-btn-light" href={DEMO_PATH}>{ABOUT_BELIEF.secondaryCta}</a></div></div></div></section>;
}
function $a() {
  const a = useRef(null),
    s = usePrefersReducedMotion();
  return usePageMeta("About | Star Software", ABOUT_HERO.text), useReveal(a), <div ref={a} className={`mtr-page about-page${s ? "" : " mt-anim"}`}><Navbar variant="solid" /><main className="mtr-main"><Ue /><De /><Ye /><Ze /><Qe /><Je /><Sa /><Ra /><Oa /><Ma /></main><Footer /></div>;
}
export default $a;
