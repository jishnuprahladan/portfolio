import { useEffect, useState } from 'react';

const TABS = [
  ['posts', 'Projects', <><rect x="3" y="3" width="18" height="18" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" /></>],
  ['apps', 'Apps', <><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" /></>],
  ['backend', 'Backend', <><rect x="3" y="3" width="18" height="7" rx="2" /><rect x="3" y="14" width="18" height="7" rx="2" /><path d="M7 6.5h.01M7 17.5h.01" /></>],
  ['skills', 'Skills', <path d="M8 6l-6 6 6 6M16 6l6 6-6 6" />],
  ['experience', 'Experience', <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V4h6v3" /></>],
];

export default function Tabs() {
  const [active, setActive] = useState('posts');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    TABS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const onScroll = () => { if (window.scrollY < 300) setActive('posts'); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  return (
    <nav className="tabs">
      {TABS.map(([id, label, icon]) => (
        <a key={id} href={`#${id}`} className={active === id ? 'on' : undefined}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{icon}</svg>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
