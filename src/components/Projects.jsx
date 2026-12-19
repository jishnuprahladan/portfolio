import { useState } from 'react';
import { APPS, LIVE, isLive, tint } from '../data/apps.js';
import { AppIcon, AppleLogo, Glyph, Modal, StoreButtons } from './ui.jsx';
import { ResumeButton } from './Resume.jsx';

export default function Projects() {
  const [open, setOpen] = useState(null);

  return (
    <section id="posts">
      <div className="sh"><h3>Projects</h3><small>Tap a post to open it</small></div>
      <div className="grid">
        {APPS.map((a) => (
          <button key={a.id} className="post app" aria-label={`Open ${a.name}`} onClick={() => setOpen(a)}>
            <div className="bg" style={{ background: tint(a) }} />
            <div className="art">
              <AppIcon app={a} className="icon appic" />
              <div><div className="t">{a.name}</div><div className="s">{a.sub}</div></div>
            </div>
            <span className={'tag' + (isLive(a) ? '' : ' priv')}>{isLive(a) ? 'Live' : 'Private client'}</span>
            <div className="ov"><span>{a.tech[0]}</span><span>+{a.tech.length - 1}</span></div>
          </button>
        ))}
        <a className="post" href="#apps" style={{ textDecoration: 'none' }}>
          <div className="bg" style={{ background: 'linear-gradient(120deg,#fa7e1e,#d62976 55%,#4f5bd5)' }} />
          <div className="art"><div className="ic"><AppleLogo /></div><div><div className="t">{LIVE.length} apps live on the stores</div><div className="s">App Store · Google Play</div></div></div>
        </a>
        <ResumeButton className="post" label="Open resume options">
          <div className="bg" style={{ background: 'linear-gradient(140deg,#111827,#374151)' }} />
          <div className="art"><div className="ic"><Glyph k="folder" /></div><div><div className="t">Resume</div><div className="s">Flutter · Full Stack MERN · PDF</div></div></div>
        </ResumeButton>
      </div>

      <Modal open={Boolean(open)} onClose={() => setOpen(null)} aria-label={open ? open.name : 'Project'}>
        {open && <Post app={open} onClose={() => setOpen(null)} />}
      </Modal>
    </section>
  );
}

function Post({ app, onClose }) {
  return (
    <div className="md">
      <div className="vis" style={{ background: tint(app) }}>
        <AppIcon app={app} style={{ boxShadow: '0 18px 40px -14px rgba(0,0,0,.5)' }} />
      </div>
      <div className="cap">
        <div className="who">
          <div className="me" role="img" aria-label="Jishnu Prahladan" />
          <b>jishnuprahladan</b>
          <button className="x" aria-label="Close" onClick={onClose}>×</button>
        </div>
        <div className="body">
          <p><b>{app.name}</b> · {app.sub}</p>
          <p>{app.desc}</p>
          <ul className="chips">{app.feat.map((f) => <li key={f}>{f}</li>)}</ul>
          <p className="hash">{app.tech.map((t) => '#' + t.replace(/[^A-Za-z0-9]/g, '')).join(' ')}</p>
        </div>
        <div className="stores"><StoreButtons app={app} /></div>
      </div>
    </div>
  );
}
