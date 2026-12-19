import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import './extra.css';

// Profile photo path, used by the avatar styles (works under any base path).
// Resolved to an absolute URL so it doesn't get read relative to the CSS file.
const me = new URL(`${import.meta.env.BASE_URL}img/me.jpg`, document.baseURI).href;
document.documentElement.style.setProperty('--me', `url("${me}")`);

// Visitor analytics: only in builds made on Vercel (turn on Analytics in the Vercel project).
if (__ON_VERCEL__) import('@vercel/analytics').then((m) => m.inject());

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
