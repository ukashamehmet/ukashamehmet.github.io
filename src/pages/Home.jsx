import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  SITE, MAILTO_ENGAGEMENT, MAILTO_REPORT, METRICS, SECTORS, HOME_CASES, APPROACH, ARTIFACTS,
  CAPABILITIES, LEDGER, TOOLBELT, EXPERIENCE, CREDENTIALS, PRINCIPLES, NOTES, postPath,
} from '../data/site.js';
import '../styles/casefile.css';

/* Home page in the "case file" design: white paper, serif type, a sanitized
   report page as the hero picture. Content still comes from src/data/site.js.
   Styles live in src/styles/casefile.css, scoped under .cf. */

const NAV = [
  ['Work', '#work'], ['Approach', '#approach'], ['Capabilities', '#capabilities'],
  ['About', '#about'], ['Writing', '#writing'],
];

function TextSize() {
  const [large, setLarge] = useState(false);
  useEffect(() => setLarge(document.documentElement.classList.contains('large-text')), []);
  const toggle = () => {
    const next = !large;
    document.documentElement.classList.toggle('large-text', next);
    setLarge(next);
    try { localStorage.setItem('om-large-text', next ? '1' : '0'); } catch { /* still works for this view */ }
  };
  return (
    <button type="button" className="textsize" onClick={toggle} aria-pressed={large}
      aria-label={large ? 'Use standard text size' : 'Use larger text'}>Aa</button>
  );
}

function Header() {
  const [current, setCurrent] = useState('');
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) setCurrent(en.target.id);
    }), { rootMargin: '-45% 0px -50% 0px' });
    NAV.forEach(([, href]) => { const el = document.getElementById(href.slice(1)); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <header className="site-head">
      <div className="wrap">
        <a className="name" href="#top">{SITE.name}</a>
        <nav className="site-nav" aria-label="Primary">
          <ul>
            {NAV.map(([label, href]) => (
              <li key={href}><a href={href} aria-current={current === href.slice(1) ? 'true' : undefined}>{label}</a></li>
            ))}
            <li><a className="talk" href="#contact">Let&rsquo;s talk</a></li>
          </ul>
          <TextSize />
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <div className="hero" id="top">
      <div className="wrap">
        <div>
          <p className="kicker"><b>Penetration tester and reverse engineer</b> · Islamabad, remote worldwide · open to senior security roles and selected contracts</p>
          <h1>I find the failure before it becomes an incident.</h1>
          <p className="lede">I work across web, API, mobile and network systems. For the last three years I&rsquo;ve helped government, telecom, fintech and SaaS teams prove what is exploitable, fix it properly, and verify the fix.</p>
          <div className="ctas">
            <Link className="btn" to="/projects/">Read the case studies</Link>
            <a className="link" href="#contact">Start a conversation</a>
            <a className="link" href={SITE.cv} download>Download CV</a>
          </div>
          <p className="note"><b>Confidentiality is part of the craft.</b> Names, domains, IPs and data never leave the report.</p>
        </div>
        <figure className="exhibit">
          <div className="sheet" role="img" aria-label="A sanitized page from a finding report, with client details blacked out and a red Sanitized stamp">
            <div className="sheet-top"><span>Case file 047</span><span>Executive summary</span></div>
            <h2>Cross-tenant object access</h2>
            <span className="sev-box">Critical</span>
            <dl>
              <dt>Client</dt><dd><span className="redact" style={{ width: '62%' }} /></dd>
              <dt>Sector</dt><dd>Legal technology</dd>
              <dt>Surface</dt><dd>Authenticated web + API</dd>
            </dl>
            <p>The platform verified that a user was logged in, but not which organization a record belonged to. A user of <span className="redact" style={{ width: '5.5em' }} /> could read records of <span className="redact" style={{ width: '4.5em' }} />.</p>
            <div className="req">{'GET /api/matters/{id}/\nAuthorization: Bearer [tenant_A_user]\n'}<span className="bad">→ 200 OK, organization: tenant_B</span></div>
            <span className="stamp" aria-hidden="true">SANITIZED</span>
          </div>
          <figcaption>Illustrative excerpt, based on case 01. Full redacted reports are available under NDA.</figcaption>
        </figure>
      </div>
    </div>
  );
}

function Facts() {
  return (
    <>
      <div className="facts" aria-label="Practice at a glance">
        <div className="wrap">
          <dl>
            {METRICS.map((m) => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}{m.accent || ''}</dd></div>)}
          </dl>
        </div>
      </div>
      <div className="sectors" aria-label="Sectors worked in">
        <div className="wrap">
          <span>Experience across</span>
          <ul>{SECTORS.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </div>
    </>
  );
}

const CATS = ['All', ...HOME_CASES.map((c) => c.cat)];

function Work() {
  const [cat, setCat] = useState('All');
  const shown = HOME_CASES.filter((c) => cat === 'All' || c.cat === cat).length;
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="head">
          <h2 className="title" id="work-title">The work is the argument.</h2>
          <p>Four sanitized case studies from confidential engagements. Each one shows the signal, the proof and the fix, without naming the client.</p>
        </div>
        <div className="filter" role="group" aria-label="Filter case studies">
          <span>Show</span>
          {CATS.map((c) => (
            <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
          ))}
          <span className="vh" aria-live="polite">{cat === 'All' ? '' : `${shown} ${shown === 1 ? 'case' : 'cases'} shown`}</span>
        </div>
        <ol className="cases">
          {HOME_CASES.map((c) => (
            <li key={c.id} className="case" hidden={!(cat === 'All' || c.cat === cat)}>
              <div className="meta"><span className={`sev ${c.sev === 'Critical' ? 'crit' : 'high'}`}>{c.sev}</span><br />{c.cat} · {c.sector}</div>
              <div>
                <h3><Link to={`/projects/#${c.id}`}>{c.title}</Link></h3>
                <p>{c.body}</p>
                <p className="tags">{c.tags.join(' · ')}</p>
              </div>
              <ul className="outcomes">{c.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
            </li>
          ))}
        </ol>
        <Link className="link more" to="/projects/">All ten case studies</Link>
      </div>
    </section>
  );
}

const TABS = [['exec', 'Executive summary'], ['tech', 'Technical finding'], ['fix', 'Remediation & retest']];

function Report() {
  const [tab, setTab] = useState('exec');
  const onKey = (e, i) => {
    let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') n = (i - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = TABS.length - 1;
    if (n === null) return;
    e.preventDefault();
    setTab(TABS[n][0]);
    document.getElementById(`tab-${TABS[n][0]}`)?.focus();
  };
  return (
    <section className="section tint" id="deliverable" aria-labelledby="deliverable-title">
      <div className="wrap split">
        <div className="intro">
          <h2 className="title" id="deliverable-title">Written for two audiences at once.</h2>
          <p>The executive who needs the risk, and the developer who needs the exact change. This is the shape of every finding: an illustrative, sanitized excerpt based on case 01.</p>
          <ul className="checks">
            <li>Business impact and overall risk</li>
            <li>CVSS, affected component, owner</li>
            <li>Reproducible request evidence</li>
            <li>Exact remediation and retest memo</li>
          </ul>
          <a className="btn" href={MAILTO_REPORT}>Request a redacted report</a>
          <p className="small">Full redacted reports and references available under NDA.</p>
        </div>

        <div className="dossier">
          <div className="dossier-top">
            <span>Finding dossier · case file 047 · <span className="redact" style={{ width: '7em', background: '#9a9a96' }} /></span>
            <span className="stamp-sm">SANITIZED</span>
          </div>
          <div role="tablist" aria-label="Report sections">
            {TABS.map(([id, label], i) => (
              <button key={id} role="tab" type="button" id={`tab-${id}`} aria-controls={`panel-${id}`}
                aria-selected={tab === id} tabIndex={tab === id ? 0 : -1}
                onClick={() => setTab(id)} onKeyDown={(e) => onKey(e, i)}>{label}</button>
            ))}
          </div>

          <div role="tabpanel" id="panel-exec" aria-labelledby="tab-exec" tabIndex={0} hidden={tab !== 'exec'}>
            <p className="label">Engagement profile</p>
            <p className="panel-lead">Multi-tenant SaaS · Web application + REST API</p>
            <dl className="kv">
              <div><dt>Surface</dt><dd>Authenticated web + API</dd></div>
              <div><dt>Window</dt><dd>10 days</dd></div>
              <div><dt>Framework</dt><dd>OWASP WSTG / API Top 10</dd></div>
              <div><dt>Sector</dt><dd>Legal technology</dd></div>
            </dl>
            <p>The multi-tenant platform verified that a user was logged in, but not which organization a record belonged to. An authenticated user of one tenant could read another tenant&rsquo;s records. The issue was proven with minimal access, with no bulk data collection, and overall risk is rated <strong className="bad">critical</strong>.</p>
            <ul className="chips">
              <li className="hot">Critical · cross-tenant object access</li>
              <li>Signal · proven, not theoretical</li>
              <li>Fix validated · retest clean</li>
              <li>Evidence retained: 0 records</li>
            </ul>
          </div>

          <div role="tabpanel" id="panel-tech" aria-labelledby="tab-tech" tabIndex={0} hidden={tab !== 'tech'}>
            <ul className="chips" style={{ marginTop: 0 }}>
              <li className="hot">Critical</li><li>BOLA / IDOR</li><li>OWASP API1:2023</li><li>Django REST</li>
            </ul>
            <h3>Cross-tenant object access on record endpoints</h3>
            <p>Object lookups were scoped to the authenticated user&rsquo;s session but not to their organization, so a valid ID from another tenant was returned in full.</p>
            <pre className="code"><span className="c"># illustrative · identifiers redacted · tenant A session, tenant B object</span>{'\nGET /api/'}<span className="redact" style={{ width: '4em' }} />{'/{id}/ HTTP/1.1\nHost: '}<span className="redact" style={{ width: '8em' }} />{'\nAuthorization: Bearer [tenant_A_user]\n\n'}<span className="g">HTTP/1.1 200 OK</span>{'\n{"id": …, "organization": "'}<span className="redact" style={{ width: '4em' }} />{'", …}'}</pre>
          </div>

          <div role="tabpanel" id="panel-fix" aria-labelledby="tab-fix" tabIndex={0} hidden={tab !== 'fix'}>
            <ol className="steps-ol">
              <li>Move tenant enforcement into the data layer: every queryset scoped to the caller&rsquo;s organization, not a controller guard.</li>
              <li>Add authorization regression tests per object route so the boundary can&rsquo;t silently regress.</li>
              <li>Replay the original path and test adjacent routes after the fix.</li>
            </ol>
            <div className="memo">
              <p className="label">Retest memo</p>
              <p style={{ margin: 0 }}><strong>Tenant isolation restored.</strong> Retested across 40+ object routes; original path and adjacent routes closed.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="section approach" id="approach" aria-labelledby="approach-title">
      <div className="wrap">
        <div className="head">
          <h2 className="title" id="approach-title">A test should survive contact with engineering.</h2>
          <p>Findings are not the deliverable. A change that holds is. My process is built to make the risky path obvious, the evidence reproducible, and the fix testable by the people who own the system.</p>
        </div>
        <blockquote className="quote">
          <p style={{ margin: 0 }}>&ldquo;A finding isn&rsquo;t closed when the report is sent. It&rsquo;s closed when the fix survives a retest.&rdquo;</p>
          <footer>Working principle</footer>
        </blockquote>
        <ol className="process">
          {APPROACH.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}
        </ol>
        <dl className="artifacts" aria-label="Engagement artifacts">
          {ARTIFACTS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section className="section tint" id="capabilities" aria-labelledby="cap-title">
      <div className="wrap">
        <div className="head">
          <h2 className="title" id="cap-title">Depth where it matters. Context where it counts.</h2>
          <p>The work spans the application, the API behind it, the device in front of it, and the perimeter around it. The common thread is understanding how the pieces trust each other.</p>
        </div>
        <div className="areas">
          {CAPABILITIES.map((c) => (
            <article className="area" key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <p className="tags">{c.items.join(' · ')}</p>
            </article>
          ))}
        </div>

        <div className="ledger">
          <div className="ledger-head">
            <h3>Fifty-plus engagements. One standard.</h3>
            <p>A representative slice of the work. The scope changes; the discipline does not: understand the system, prove the path, document the repair, verify the result.</p>
          </div>
          <div className="table-box">
            <table className="stack">
              <caption className="vh">Practice ledger</caption>
              <thead><tr><th scope="col">Domain</th><th scope="col">What I test</th><th scope="col">Outcome pattern</th></tr></thead>
              <tbody>
                {LEDGER.map(([d, w, o]) => (
                  <tr key={d}><th scope="row">{d}</th><td data-l="What I test">{w}</td><td data-l="Outcome">{o}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="withheld"><b>Why the details are withheld.</b> Most engagements are under NDA, and several involve state-level infrastructure. Public case studies are sanitized; redacted reports and references are available under NDA.</p>
        </div>

        <div className="toolbelt">
          <h3>Daily toolbelt</h3>
          <ul>{TOOLBELT.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="bio">
          <h2 className="title" id="about-title" style={{ marginBottom: 24 }}>Offensive by trade. Useful by design.</h2>
          <p>I started in web application testing and followed the interesting problems into APIs, Android internals, external attack surfaces and vulnerability research. The thread through all of it is the same: understand why the system trusts something it shouldn&rsquo;t.</p>
          <dl className="about-facts">
            <div><dt>Based in</dt><dd>Islamabad, Pakistan</dd></div>
            <div><dt>Working</dt><dd>Remote worldwide</dd></div>
            <div><dt>Certification</dt><dd>CRTA, CyberWarFare Labs</dd></div>
            <div><dt>References</dt><dd>Available under NDA</dd></div>
          </dl>
          <div className="principles">
            {PRINCIPLES.map(([t, d]) => <div key={t}><h4>{t}</h4><p>{d}</p></div>)}
          </div>
        </div>

        <div>
          <div className="bio">
            <p>I&rsquo;m <strong>{SITE.name}</strong>, a penetration tester and reverse engineer with <strong>three-plus years</strong> of specialised offensive security experience and <strong>50+ completed engagements</strong>. I&rsquo;ve worked with national telecom and regulatory environments, multi-tenant legal SaaS, financial services, logistics, identity platforms and enterprise member portals.</p>
            <p>My favourite part of the job is the handoff. Finding the bug is necessary; explaining it clearly enough that a busy engineering team can fix it correctly is what makes the work matter. I write for two audiences at once: the executive who needs the risk, and the developer who needs the exact change.</p>
          </div>
          <h3 style={{ marginTop: 36 }}>Experience</h3>
          <ul className="jobs">
            {EXPERIENCE.map((j) => (
              <li key={j.role + j.date}>
                <span className="when">{j.date.replace(' — ', ' – ').replace('Present', 'present')}</span>
                <div><h4>{j.role} <span>· {j.org}</span></h4><p>{j.body}</p></div>
              </li>
            ))}
          </ul>
          <h3>Credentials &amp; education</h3>
          <ul className="creds">
            {CREDENTIALS.map((c) => <li key={c.name}>{c.name} <span>{c.issuer}</span></li>)}
          </ul>
          <Link className="link" to="/resume.html">View the one-page CV</Link>
        </div>
      </div>
    </section>
  );
}

function Writing() {
  return (
    <section className="section tint" id="writing" aria-labelledby="writing-title">
      <div className="wrap">
        <div className="head">
          <h2 className="title" id="writing-title">Notes from the work.</h2>
          <p>Short, practical write-ups on the patterns behind the findings, written for the people who have to defend, build or review the same systems. <Link className="link" to="/blog/">All notes</Link></p>
        </div>
        <ul className="posts">
          {NOTES.slice(0, 3).map((n) => (
            <li key={n.slug}>
              <Link to={postPath(n.slug)}>
                <span className="k">{n.cat} · {n.mins} min read</span>
                <h3>{n.title}</h3>
                <p>{n.home}</p>
                <span className="read">Read the note</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  const [pkt, setPkt] = useState('');
  useEffect(() => {
    const fmt = () => {
      try { setPkt(`${new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit' }).format(new Date())} PKT`); } catch { /* leave blank */ }
    };
    fmt();
    const t = setInterval(fmt, 30000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <h2 className="title" id="contact-title">Have a system that needs a serious look?</h2>
          <p>I&rsquo;m open to senior penetration testing, application security and security engineering roles, plus a small number of remote consulting engagements. If you need someone who can test deeply, write clearly, and stay through the fix, let&rsquo;s talk.</p>
          <div className="ctas">
            <a className="btn" href={MAILTO_ENGAGEMENT}>Email me</a>
            <a className="btn ghost" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="link" href={SITE.cv} download>Download CV</a>
          </div>
          <p className="small">Available for select work · replies within one business day</p>
        </div>
        <div>
          <ul className="direct" aria-label="Contact details">
            <li><span>Email</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><span>LinkedIn</span><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">okasha-mehmood</a></li>
            <li><span>Phone</span><a href={`tel:${SITE.tel}`}>{SITE.phone}</a></li>
            <li><span>WhatsApp</span><a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">{SITE.phone}</a></li>
            <li><span>Location</span><span>{SITE.location} <span className="clock">{pkt}</span></span></li>
          </ul>
          <p className="small">Prefer email for first contact. Redacted reports and professional references are available under NDA.</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <p>Penetration testing, API security, mobile reversing, and external attack surface work. Built to be read by both the people who approve the risk and the people who fix it.</p>
        <nav aria-label="Footer">
          <ul>
            <li><Link to="/projects/">Case studies</Link></li>
            <li><a href="#approach">Approach</a></li>
            <li><a href="#about">About</a></li>
            <li><Link to="/blog/">Writing</Link></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href={SITE.cv}>CV</a></li>
          </ul>
        </nav>
        <div className="fine">
          <span>&copy; 2026 {SITE.name}. All rights reserved.</span>
          <span>No trackers. No cookies. No client data.</span>
          <span>Designed for GitHub Pages · Last updated December 2026</span>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="cf">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Facts />
        <Work />
        <Report />
        <Approach />
        <Capabilities />
        <About />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
