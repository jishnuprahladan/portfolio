import { useState } from 'react';
import { AVAILABILITY, CONTACT, CORE_SKILLS, EDUCATION, EXPERIENCE, SKILLS } from '../data/profile.js';
import { OpenToWork, ResumeButton } from './Resume.jsx';

const FIRST = 4; // skill groups shown before "Show all"

export function Skills() {
  const [all, setAll] = useState(false);
  const groups = all ? SKILLS : SKILLS.slice(0, FIRST);
  return (
    <section id="skills">
      <div className="sh"><h3>Skills</h3><small>Core stack first</small></div>
      <div className="core">
        <h4>Core stack</h4>
        <ul>{CORE_SKILLS.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
      <div className="sk" id="skill-groups">
        {groups.map(([title, mark, items]) => (
          <article key={title}>
            <header><i><span>{mark}</span></i><h4>{title}</h4></header>
            <ul className="chips">{items.map((x) => <li key={x}>{x}</li>)}</ul>
          </article>
        ))}
      </div>
      <button className="btn more" aria-expanded={all} aria-controls="skill-groups" onClick={() => setAll((v) => !v)}>
        {all ? 'Show less' : `Show all ${SKILLS.length} skill groups`}
      </button>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience">
      <div className="sh"><h3>Experience</h3><small>3+ years</small></div>
      <ol className="tl">
        {EXPERIENCE.map(([mark, role, meta, bullets], i) => (
          <li key={role}>
            <div className={'dot' + (i === EXPERIENCE.length - 1 ? ' old' : '')}><span>{mark}</span></div>
            <div>
              <h4>{role}</h4>
              <div className="meta">{meta}</div>
              {bullets.length > 0 && <ul>{bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            </div>
          </li>
        ))}
      </ol>
      <div className="sh"><h3>Education</h3></div>
      <div className="edu">
        {EDUCATION.map(([t, s]) => <div key={t}><b>{t}</b><span>{s}</span></div>)}
      </div>
    </section>
  );
}

// Opens the visitor's email app with a ready-made message. No server needed.
function HireForm() {
  const [f, setF] = useState({ name: '', company: '', type: 'Full-time role', msg: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = (e) => {
    e.preventDefault();
    const subject = `${f.type} – ${f.company || f.name}`;
    const body = `Hi Jishnu,\n\n${f.msg}\n\n${f.name}${f.company ? `\n${f.company}` : ''}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form className="hire" onSubmit={send}>
      <label><span>Your name</span><input required value={f.name} onChange={set('name')} autoComplete="name" /></label>
      <label><span>Company</span><input value={f.company} onChange={set('company')} autoComplete="organization" /></label>
      <label className="full"><span>Looking for</span>
        <select value={f.type} onChange={set('type')}>
          <option>Full-time role</option><option>Contract</option><option>Freelance project</option>
        </select>
      </label>
      <label className="full"><span>Message</span><textarea required rows={4} value={f.msg} onChange={set('msg')} placeholder="Role, stack and timeline" /></label>
      <button className="btn pri full" type="submit">Send via email</button>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact">
      <div className="contact">
        <OpenToWork />
        <h3>Let's build your next app.</h3>
        <p>
          Open to {AVAILABILITY.roles} and freelance projects · {AVAILABILITY.location}
          {AVAILABILITY.notice && <> · Notice: {AVAILABILITY.notice}</>}
        </p>
        <HireForm />
        <div className="cta2"><ResumeButton className="btn">Download resume</ResumeButton></div>
        <div className="cl">
          <a href={`mailto:${CONTACT.email}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>{CONTACT.email}</a>
          <a href={`tel:${CONTACT.tel}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" /></svg>{CONTACT.phone}</a>
          <a href={CONTACT.linkedin}><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z" /></svg>LinkedIn</a>
          <a href={CONTACT.github}><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 011-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 011 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0012 2z" /></svg>GitHub</a>
        </div>
      </div>
    </section>
  );
}
