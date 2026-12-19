# Jishnu Prahladan – Portfolio

**Live site:** https://jishnuprahladan.vercel.app

Every push to `main` deploys automatically on Vercel.

Instagram-style developer portfolio built with **React 19 + Vite**, with 3D elements from
**React Three Fiber** and **drei** (three.js).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

## Edit content

| What | File |
|---|---|
| Apps / projects, store links, icons, screenshots | `src/data/apps.js` |
| Contact links, skills, experience, education, backend platforms | `src/data/profile.js` |
| Images (icons, screenshots, profile photo) | `public/img/` |
| Styles | `src/styles.css`, `src/extra.css` |

## 3D scenes

- `src/three/HeroPhone.jsx` – floating phone cycling through app screenshots, with a particle cloud.
- `src/three/BackendOrbit.jsx` – multi-tenant backend core with orbiting platform APIs and apps.

Both load lazily after the page content, pause when off-screen, calm down for
"reduce motion" users, and fall back to a flat version if WebGL is unavailable.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build: `npm run build`, output: `dist`). Click **Deploy**.

Or from the terminal: `npx vercel` (first time), then `npx vercel --prod`.

After the first deploy:

- **Link previews:** they use Vercel's production domain automatically. With a custom
  domain, add an environment variable `VITE_SITE_URL` = `https://your-domain` and redeploy.
- **Analytics:** in the Vercel project, open **Analytics** and click **Enable**. The tracking
  code is already in the site and only runs in builds made on Vercel.
- **Availability / notice period / resumes:** edit `AVAILABILITY` and `RESUMES` in
  `src/data/profile.js`; the PDFs live in `public/resume/`.
