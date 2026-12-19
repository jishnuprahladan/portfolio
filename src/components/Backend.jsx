import { lazy, Suspense, useRef } from 'react';
import { CLIENTS, PLATFORMS } from '../data/profile.js';
import { SafeBoundary, useInView } from './ui.jsx';

const BackendOrbit = lazy(() => import('../three/BackendOrbit.jsx'));

export default function Backend() {
  const stage = useRef(null);
  const visible = useInView(stage);
  const seen = useRef(false); // load the 3D chunk the first time the section nears the screen, then keep it
  if (visible) seen.current = true;

  return (
    <section id="backend">
      <div className="sh"><h3>Backend & integrations</h3><small>One backend, many apps and platforms</small></div>
      <div className="bk">
        <div className="orbit" ref={stage}>
          {seen.current ? (
            <SafeBoundary fallback={<OrbitFallback />}>
              <Suspense fallback={<OrbitFallback />}>
                <BackendOrbit active={visible} />
              </Suspense>
            </SafeBoundary>
          ) : <OrbitFallback />}
          <p className="orbit-hint">Drag to rotate</p>
        </div>

        <div className="hub">
          <small>Built at Manayil Consulting</small>
          <h4>Multi-tenant backend</h4>
          <p>One backend that serves many clients, each tenant's data kept separate, connecting every app to Odoo, Zoho, eBay and Seller Ledger.</p>
          <div className="ten"><span>Tenant A</span><span>Tenant B</span><span>Tenant C</span></div>
          <ul className="chips">
            {['Node.js', 'Express.js', 'MongoDB cloud', 'DigitalOcean', 'JWT auth', 'Google sign-in'].map((c) => <li key={c}>{c}</li>)}
          </ul>
          <div className="hublist">
            <div>
              <small>Platform APIs</small>
              {PLATFORMS.map((p) => <Node key={p.name} {...p} />)}
            </div>
            <div>
              <small>Serves</small>
              {CLIENTS.map((p) => <Node key={p.name} {...p} />)}
            </div>
          </div>
        </div>
      </div>

      <ul className="caps">
        <li><b>4 platforms, one backend</b>Odoo, Zoho, eBay and Seller Ledger APIs behind a single API for web and mobile apps</li>
        <li><b>Authentication</b>JWT tokens and Google sign-in</li>
        <li><b>Cloud</b>Node.js on DigitalOcean with a MongoDB cloud database</li>
        <li><b>Multi-tenant</b>Each client's data isolated, with secure, optimized services</li>
      </ul>
    </section>
  );
}

function Node({ name, sub, color, mark }) {
  return (
    <div className="hn">
      <span className="nb" style={{ background: color }}>{mark}</span>
      <div><b>{name}</b><span>{sub}</span></div>
    </div>
  );
}

function OrbitFallback() {
  return (
    <div className="orbit-fallback">
      <div className="core">Multi-tenant backend</div>
      <div className="ring">{[...PLATFORMS, ...CLIENTS].map((p) => <span key={p.name} style={{ background: p.color }}>{p.name}</span>)}</div>
    </div>
  );
}
