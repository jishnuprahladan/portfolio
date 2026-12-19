import { useEffect, useRef, useState } from 'react';
import { APPS, LIVE, grad, isLive } from '../data/apps.js';
import { AppIcon, AppleLogo, PlayLogo, StoreButtons } from './ui.jsx';

export default function Apps() {
  const [openId, setOpenId] = useState(null);
  const open = APPS.find((a) => a.id === openId) || null;

  return (
    <section id="apps">
      <div className="apps">
        <div className="copy">
          <div className="sh"><h3>Apps you can download</h3></div>
          <p>Apps I built, signed and released on the App Store and Google Play. Tap any app on the phone to open its store page, just like on iPhone.</p>
          <div className="legend">
            {LIVE.map((a) => (
              <button key={a.id} className="btn" onClick={() => setOpenId(a.id)}>
                <AppIcon app={a} style={{ width: 22, height: 22, borderRadius: 6 }} />{a.name}
              </button>
            ))}
          </div>
          <ShipCard />
        </div>
        <Phone open={open} onOpen={setOpenId} onBack={() => setOpenId(null)} />
      </div>
    </section>
  );
}

function ShipCard() {
  const lanes = [
    [<PlayLogo key="p" />, [['Release build', 'Android App Bundle'], ['Sign', 'Upload keystore'], ['Upload', 'Play Console'], ['Review']], 'Live on Google Play'],
    [<AppleLogo key="a" />, [['Archive', 'Xcode'], ['Sign', 'Certificates & profiles'], ['Upload', 'App Store Connect'], ['Review']], 'Live on App Store'],
  ];
  return (
    <div className="ship">
      <h4>From code to store, I sign and release every app</h4>
      {lanes.map(([logo, steps, live], i) => (
        <div className="lane" key={i}>
          <span className="lic">{logo}</span>
          <ol>
            {steps.map(([t, s]) => <li key={t}>{t}{s && <small>{s}</small>}</li>)}
            <li className="live">{live}</li>
          </ol>
        </div>
      ))}
    </div>
  );
}

function useClock() {
  const fmt = () => { const d = new Date(); return `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const [t, setT] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setT(fmt()), 30000); return () => clearInterval(id); }, []);
  return t;
}

function Phone({ open, onOpen, onBack }) {
  const clock = useClock();
  const detail = useRef(null);
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const featured = APPS[0];

  useEffect(() => { if (open && detail.current) detail.current.scrollTop = 0; }, [open]);

  const Row = ({ a }) => (
    <button className="row" onClick={() => onOpen(a.id)}>
      <AppIcon app={a} />
      <div className="txt">
        <div className="nm">
          <b>{a.name}</b><span>{a.sub}</span>
          <div className="plat">{a.ios && <AppleLogo />}{a.play && <PlayLogo />}</div>
        </div>
        <span className={'get' + (isLive(a) ? '' : ' off')}>{isLive(a) ? 'GET' : 'Private'}</span>
      </div>
    </button>
  );

  return (
    <div className="phone">
      <div className={'screen' + (open ? ' open' : '')}>
        <div className="island" />
        <div className="status"><span>{clock}</span><span>●●● ▮</span></div>

        <div className="view" id="store" aria-hidden={Boolean(open)}>
          <div className="date">{today}</div>
          <div className="big"><h4>Apps</h4><div className="me" role="img" aria-label="Jishnu Prahladan" /></div>
          <button className="today" style={{ background: grad(featured) }} onClick={() => onOpen(featured.id)}>
            <div className="hero">
              <small>Featured · Healthcare</small>
              <strong>Patient records in your pocket</strong>
            </div>
            <div className="foot">
              <AppIcon app={featured} style={{ width: 44, height: 44, borderRadius: 10, background: '#fff' }} />
              <div style={{ flex: 1 }}><b style={{ display: 'block', fontSize: 15 }}>{featured.name}</b><span style={{ fontSize: 12, opacity: 0.85 }}>{featured.sub}</span></div>
              <span className="get" style={{ background: 'rgba(255,255,255,.25)', color: '#fff' }}>GET</span>
            </div>
          </button>
          <div className="list">
            <h5>Built by Jishnu</h5><p className="note">Live on App Store & Google Play</p>
            {LIVE.map((a) => <Row key={a.id} a={a} />)}
          </div>
          <div className="list" style={{ marginTop: 18 }}>
            <h5>Client & enterprise apps</h5><p className="note">Delivered privately to clients</p>
            {APPS.filter((a) => !isLive(a)).map((a) => <Row key={a.id} a={a} />)}
          </div>
        </div>

        <div className="view" id="detail" ref={detail} aria-hidden={!open}>
          {open && <Detail a={open} onBack={onBack} />}
        </div>

        <div className="tabbar" aria-hidden="true">
          <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 9h8M8 13h5" /></svg>Today</div>
          <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3l2.5 6H21l-5 4 2 7-6-4-6 4 2-7-5-4h6.5z" /></svg>Games</div>
          <div className="on"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /></svg>Apps</div>
          <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" /></svg>Search</div>
        </div>
      </div>
    </div>
  );
}

function Detail({ a, onBack }) {
  return (
    <>
      <button className="back" onClick={onBack}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 5l-7 7 7 7" /></svg>Apps
      </button>
      <div className="dh">
        <AppIcon app={a} />
        <div><h6>{a.name}</h6><p>{a.sub}</p><span className={'get' + (isLive(a) ? '' : ' off')}>{isLive(a) ? 'GET' : 'Private'}</span></div>
      </div>
      <div className="strip">
        <div><small>Category</small><b>{a.cat}</b></div>
        <div><small>Platform</small><b>{a.plat}</b></div>
        <div><small>Built with</small><b>{a.tech[0]}</b></div>
      </div>
      <div className="stores"><StoreButtons app={a} /></div>
      {a.shots ? (
        <>
          <div className="dsec"><h6>Preview</h6></div>
          <div className="shots">
            {a.shots.map((s, n) => <img key={s} src={s} alt={`${a.name} screenshot ${n + 1}`} loading="lazy" />)}
          </div>
        </>
      ) : (
        <div className="shots">
          {a.feat.slice(0, 4).map((t) => (
            <div key={t} style={{ background: grad(a) }}>{t}<span><i /><i style={{ width: '70%' }} /><i style={{ width: '85%' }} /><i style={{ width: '55%' }} /></span></div>
          ))}
        </div>
      )}
      <div className="dsec">
        <h6>About this app</h6><p>{a.desc}</p>
        <h6>Features</h6><ul className="chips">{a.feat.map((x) => <li key={x}>{x}</li>)}</ul>
        <h6>Tech stack</h6><ul className="chips">{a.tech.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    </>
  );
}
