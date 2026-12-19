import { lazy, Suspense, useRef, useState } from 'react';
import { AVAILABILITY, CONTACT, HIGHLIGHTS } from '../data/profile.js';
import { APPS, LIVE } from '../data/apps.js';
import { Modal, SafeBoundary, useInView } from './ui.jsx';
import { OpenToWork, ResumeButton } from './Resume.jsx';

const HeroPhone = lazy(() => import('../three/HeroPhone.jsx'));

export function TopBar() {
  return (
    <header className="top">
      <div className="wrap">
        <div className="logo">jishnu<b>prahladan</b></div>
        <div className="sp" />
        <a className="btn hide-sm" href={CONTACT.github}>GitHub</a>
        <ResumeButton />
        <a className="btn pri" href="#contact">Hire me</a>
      </div>
    </header>
  );
}

export function Profile() {
  const [picOpen, setPicOpen] = useState(false);
  const stage = useRef(null);
  const show3d = useInView(stage, '0px');

  return (
    <main className="wrap">
      <div className="intro">
        <div className="prof">
          <button className="av" aria-label="View profile picture" onClick={() => setPicOpen(true)}><div /></button>
          <div>
            <div className="h1row">
              <h1>jishnuprahladan</h1>
              <OpenToWork />
            </div>
            <ul className="stats">
              <li><b>{APPS.length}</b> projects</li>
              <li><b>{LIVE.length}</b> live apps</li>
              <li><b>3+</b> years exp</li>
            </ul>
            <div className="bio">
              <h2>Jishnu Prahladan</h2>
              <p className="cat">Flutter & Full Stack MERN Developer</p>
              <p>Building cross-platform Android & iOS apps with Flutter, and web apps with React, Node.js & MongoDB.</p>
              <p>Multi-tenant backends with Odoo, Zoho, eBay & Seller Ledger API integrations.</p>
              <p>Healthcare · Warehouse · Workplace products, end to end.</p>
              <p>Full Stack Developer at Manayil Consulting, Bengaluru</p>
              <p className="avail">
                <b>Available:</b> {AVAILABILITY.roles} · {AVAILABILITY.location}
                {AVAILABILITY.notice && <> · Notice: {AVAILABILITY.notice}</>}
              </p>
              <p><a href={CONTACT.linkedin}>linkedin.com/in/jishnu-prahladan</a></p>
            </div>
            <div className="acts">
              <a className="btn" href="#apps">View apps</a>
              <ResumeButton>Resume</ResumeButton>
              <a className="btn" href="#contact">Message</a>
            </div>
          </div>
        </div>

        <nav className="hl" aria-label="Skill highlights">
          {HIGHLIGHTS.map(([label, mark, href]) => (
            <a key={label} href={href}><i><span>{mark}</span></i>{label}</a>
          ))}
        </nav>

        <div className="stage" ref={stage}>
          <SafeBoundary fallback={<StageFallback />}>
            <Suspense fallback={<StageFallback />}>
              <HeroPhone active={show3d} />
            </Suspense>
          </SafeBoundary>
        </div>
      </div>

      <Modal id="pic" aria-label="Profile picture" open={picOpen} onClose={() => setPicOpen(false)} closeOnAnyClick>
        <div className="bigpic" role="img" aria-label="Jishnu Prahladan" />
        <b>jishnuprahladan</b>
      </Modal>
    </main>
  );
}

// Shown while the 3D chunk loads, or if WebGL is unavailable.
function StageFallback() {
  return (
    <div className="stage-fallback">
      {LIVE.slice(0, 6).map((a) => (
        <img key={a.id} src={a.img} alt="" />
      ))}
    </div>
  );
}
