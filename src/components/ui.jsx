import { Component, useEffect, useRef, useState } from 'react';

// Fallback glyphs for apps without a store icon (static, trusted SVG markup).
const GLYPHS = {
  cross: '<path fill="currentColor" d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
  pill: '<g fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-40 12 12)"/><path d="M9.2 8.6l6.2 6.8"/></g>',
  folder: '<path fill="currentColor" d="M3 6a2 2 0 012-2h5l2 2h7a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
  chart: '<g fill="currentColor"><rect x="4" y="12" width="4" height="8" rx="1"/><rect x="10" y="7" width="4" height="13" rx="1"/><rect x="16" y="3" width="4" height="17" rx="1"/></g>',
  box: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/></g>',
  mic: '<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="2.5" width="6" height="12" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0014 0M12 18v3.5"/></g>',
  crane: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 21V4l14 3H6M10 4l-4 3M6 11h4M6 15h4"/><path d="M18 7v5"/><rect x="16" y="12" width="4" height="3" fill="currentColor"/><path d="M3 21h10"/></g>',
};

export const Glyph = ({ k }) => <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: GLYPHS[k] }} />;

export const AppleLogo = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5a4.3 4.3 0 00-3.4-1.8c-1.4-.2-2.8.8-3.5.8-.7 0-1.8-.8-3-.8a4.5 4.5 0 00-3.8 2.3c-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3a10 10 0 001.3-2.6 4 4 0 01-2.5-3.7zM14.1 5.8A4 4 0 0015 3a4.1 4.1 0 00-2.7 1.4 3.8 3.8 0 00-1 2.7 3.4 3.4 0 002.8-1.3z" /></svg>
);

export const PlayLogo = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#00d7fe" d="M3.6 2.3L13.5 12l-9.9 9.7a1.6 1.6 0 01-.6-1.3V3.6c0-.5.2-1 .6-1.3z" />
    <path fill="#ffce00" d="M17 8.6L20.4 10.5c1 .6 1 2.4 0 3L17 15.4 13.5 12z" />
    <path fill="#00f076" d="M3.6 2.3c.4-.3 1-.4 1.6-.1L17 8.6 13.5 12z" />
    <path fill="#f63448" d="M13.5 12L17 15.4 5.2 21.8c-.6.3-1.2.2-1.6-.1z" />
  </svg>
);

/** App icon: the real store icon when we have one, otherwise a drawn glyph on the app colours. */
export function AppIcon({ app, className = 'icon', style }) {
  return (
    <div className={className} style={{ background: `linear-gradient(140deg,${app.g[0]},${app.g[1]})`, ...style }}>
      {app.img ? <img src={app.img} alt={`${app.name} app icon`} /> : <Glyph k={app.ic} />}
    </div>
  );
}

export function StoreButtons({ app }) {
  if (!app.ios && !app.play) {
    return (
      <div className="store na"><Glyph k={app.ic} /><span><small>{app.plat}</small><b>Private client build</b></span></div>
    );
  }
  return (
    <>
      {app.ios && (
        <a className="store" href={app.ios} target="_blank" rel="noopener noreferrer"><AppleLogo /><span><small>Download on the</small><b>App Store</b></span></a>
      )}
      {app.play && (
        <a className="store" href={app.play} target="_blank" rel="noopener noreferrer"><PlayLogo /><span><small>Get it on</small><b>Google Play</b></span></a>
      )}
    </>
  );
}

/** Native <dialog> driven by React state. Clicking the backdrop closes it. */
export function Modal({ open, onClose, closeOnAnyClick = false, children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (closeOnAnyClick || e.target === ref.current) onClose(); }}
      {...rest}
    >
      {open && children}
    </dialog>
  );
}

export function useInView(ref, rootMargin = '200px') {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

export function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const f = () => setReduced(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return reduced;
}

/** Shows `fallback` if a 3D scene throws (for example when WebGL is unavailable). */
export class SafeBoundary extends Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? (this.props.fallback ?? null) : this.props.children; }
}
