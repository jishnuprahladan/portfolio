import { useState } from 'react';
import { AVAILABILITY, RESUMES } from '../data/profile.js';
import { Modal } from './ui.jsx';

const DocIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" />
  </svg>
);
const DownIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);

// Inside a Claude artifact, pages can't start downloads themselves; the platform's
// `downloads` capability saves the file instead. Everywhere else (Vercel) a normal
// <a download> is used.
const inClaude = () => typeof window !== 'undefined' && typeof window.claude?.use === 'function';
let downloadsNs;
const getDownloads = () => (downloadsNs ??= window.claude.use('downloads').catch(() => null));

async function downloadPdf(r) {
  const filename = r.href.split('/').pop();
  if (inClaude()) {
    const dl = await getDownloads();
    if (!dl) return 'Downloading isn’t available in this view.';
    try {
      const res = await fetch(r.href);
      if (!res.ok) throw new Error('missing');
      await dl.save({ filename, data: await res.blob() });
      return 'Downloaded ✓';
    } catch (e) {
      return e?.code === 'declined' ? 'Download cancelled.' : 'Couldn’t download. Please try again.';
    }
  }
  const a = document.createElement('a');
  a.href = r.href; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  return 'Downloaded ✓';
}

// A button that opens a small sheet; tapping a resume downloads its PDF.
export function ResumeButton({ className = 'btn', children = 'Resume', label = 'Open resume options' }) {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState({});
  const [busy, setBusy] = useState('');

  const openSheet = () => {
    setMsg({});
    if (inClaude()) getDownloads(); // warm up so the click feels instant
    setOpen(true);
  };
  const get = async (r) => {
    setBusy(r.href);
    const m = await downloadPdf(r);
    setBusy('');
    setMsg((s) => ({ ...s, [r.href]: m }));
  };

  return (
    <>
      <button type="button" className={className} aria-label={label} onClick={openSheet}>{children}</button>
      <Modal className="rsdlg" aria-label="Resume" open={open} onClose={() => setOpen(false)}>
        <div className="rsheet">
          <header>
            <h3>Download resume</h3>
            <button className="x" aria-label="Close" onClick={() => setOpen(false)}>×</button>
          </header>
          <p>Pick the version that fits the role. Tap to download the PDF.</p>
          <ul>
            {RESUMES.map((r) => (
              <li key={r.href}>
                <button type="button" className="rdoc" onClick={() => get(r)} disabled={busy === r.href}
                  aria-label={`Download ${r.label} resume (PDF)`}>
                  <i><DocIcon /></i>
                  <span>
                    <b>{r.label}</b>
                    <small aria-live="polite">{busy === r.href ? 'Preparing…' : msg[r.href] || `${r.sub} · PDF`}</small>
                  </span>
                  <em className="rdl"><DownIcon /></em>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Modal>
    </>
  );
}

export function OpenToWork({ long = false }) {
  return (
    <span className="otw"><i />{long ? `Open to ${AVAILABILITY.roles}` : 'Open to work'}</span>
  );
}
