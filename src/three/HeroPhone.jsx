// 3D hero: a floating phone whose home screen shows Jishnu's app icons, inside a soft
// particle cloud in the Instagram gradient colours. Tilts with the mouse.
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { APPS, LIVE } from '../data/apps.js';
import { useReducedMotion } from '../components/ui.jsx';

const W = 1.12, H = 2.3, D = 0.13, R = 0.14;
const SW = W - 0.09, SH = H - 0.09;
const FRONT = D / 2 + 0.002;
const PALETTE = ['#feda75', '#fa7e1e', '#d62976', '#962fbf', '#4f5bd5'];

function roundedRect(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ShapeGeometry(s, 12);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h);
  uv.needsUpdate = true;
  return g;
}

// ---- Home screen, drawn on a canvas: photo widget, app icon grid and a dock ----
const CW = 600, CH = Math.round(CW * (SH / SW));
const DOCK = [
  { mark: 'FL', g: ['#54c5f8', '#1d4ed8'] },
  { mark: 'RE', g: ['#61dafb', '#0e7490'] },
  { mark: 'JS', g: ['#8cc84b', '#3c873a'] },
  { mark: 'DB', g: ['#4ade80', '#13aa52'] },
];
const FONT = 'Inter, system-ui, -apple-system, Segoe UI, sans-serif';

function loadImg(src) {
  return new Promise((res) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => res(null);
    im.src = src;
  });
}

function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

function iconTile(ctx, x, y, s, { img, g, mark }) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.28)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
  rr(ctx, x, y, s, s, s * 0.23);
  const grd = ctx.createLinearGradient(x, y, x + s, y + s);
  grd.addColorStop(0, g[0]); grd.addColorStop(1, g[1]);
  ctx.fillStyle = grd; ctx.fill();
  ctx.restore();
  ctx.save();
  rr(ctx, x, y, s, s, s * 0.23); ctx.clip();
  if (img) ctx.drawImage(img, x, y, s, s);
  else {
    ctx.fillStyle = '#fff'; ctx.font = `800 ${s * 0.36}px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(mark, x + s / 2, y + s / 2 + 2);
  }
  ctx.restore();
}

function drawHome(ctx, imgs, me, active) {
  // wallpaper
  const bg = ctx.createLinearGradient(0, 0, CW, CH);
  ['#4f5bd5', '#962fbf', '#d62976', '#fa7e1e', '#feda75'].forEach((c, i) => bg.addColorStop(i / 4, c));
  ctx.fillStyle = bg; ctx.fillRect(0, 0, CW, CH);
  ctx.fillStyle = 'rgba(10,8,30,.28)'; ctx.fillRect(0, 0, CW, CH);

  // status bar
  ctx.fillStyle = '#fff'; ctx.textBaseline = 'alphabetic';
  ctx.font = `700 30px ${FONT}`; ctx.textAlign = 'left'; ctx.fillText('9:41', 62, 66);
  [0, 1, 2, 3].forEach((i) => { rr(ctx, 438 + i * 11, 58 - (i + 1) * 5, 7, (i + 1) * 5, 2); ctx.fill(); });
  rr(ctx, 494, 42, 46, 24, 7); ctx.lineWidth = 2.5; ctx.strokeStyle = '#fff'; ctx.stroke();
  rr(ctx, 498, 46, 34, 16, 4); ctx.fill();

  // profile widget
  rr(ctx, 36, 116, CW - 72, 200, 42); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fill();
  ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.arc(128, 216, 62, 0, Math.PI * 2); ctx.clip();
  if (me) ctx.drawImage(me, 66, 154, 124, 124); else { ctx.fillStyle = '#1f2937'; ctx.fill(); }
  ctx.restore();
  ctx.beginPath(); ctx.arc(128, 216, 66, 0, Math.PI * 2); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.textAlign = 'left';
  ctx.font = `800 31px ${FONT}`; ctx.fillText('Jishnu Prahladan', 214, 196);
  ctx.font = `500 23px ${FONT}`; ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillText('Flutter & MERN Developer', 214, 232);
  ctx.font = `600 21px ${FONT}`; ctx.fillStyle = 'rgba(255,255,255,.8)';
  ctx.fillText(`${LIVE.length} live apps · iOS & Android`, 214, 266);

  // app grid, 3 per row
  const S = 132, colW = (CW - 60) / 3, top = 372, rowH = 222;
  APPS.forEach((a, i) => {
    const cx = 30 + colW * (i % 3) + colW / 2, y = top + rowH * Math.floor(i / 3);
    const x = cx - S / 2;
    if (a === active) {
      rr(ctx, x - 9, y - 9, S + 18, S + 18, S * 0.3);
      ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();
    }
    iconTile(ctx, x, y, S, { img: imgs[a.id], g: a.g, mark: a.name[0] });
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.font = `${a === active ? 700 : 600} 25px ${FONT}`;
    ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 6;
    ctx.fillText(a.name, cx, y + S + 40);
    ctx.shadowBlur = 0;
  });

  // page dots
  [0, 1, 2].forEach((i) => {
    ctx.beginPath(); ctx.arc(CW / 2 - 22 + i * 22, CH - 192, 6, 0, Math.PI * 2);
    ctx.fillStyle = i === 0 ? '#fff' : 'rgba(255,255,255,.45)'; ctx.fill();
  });

  // dock: the stack
  rr(ctx, 26, CH - 160, CW - 52, 136, 48); ctx.fillStyle = 'rgba(255,255,255,.24)'; ctx.fill();
  const dS = 96, gap = (CW - 52 - dS * 4) / 5;
  DOCK.forEach((d, i) => iconTile(ctx, 26 + gap + i * (dS + gap), CH - 160 + 20, dS, d));
}

function Screen({ active }) {
  const geo = useMemo(() => roundedRect(SW, SH, 0.11), []);
  const { canvas, tex } = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = CW; canvas.height = CH;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return { canvas, tex };
  }, []);
  const assets = useRef({ imgs: {}, me: null });

  const redraw = () => {
    drawHome(canvas.getContext('2d'), assets.current.imgs, assets.current.me, active);
    tex.needsUpdate = true;
  };

  useEffect(() => {
    let live = true;
    Promise.all([
      ...APPS.filter((a) => a.img).map((a) => loadImg(a.img).then((im) => { assets.current.imgs[a.id] = im; })),
      loadImg(`${import.meta.env.BASE_URL}img/me.jpg`).then((im) => { assets.current.me = im; }),
      document.fonts ? document.fonts.ready : null,
    ]).then(() => { if (live) redraw(); });
    return () => { live = false; };
  }, []);

  useEffect(redraw, [active]);
  useEffect(() => () => tex.dispose(), [tex]);

  return (
    <mesh geometry={geo} position={[0, 0, FRONT]}>
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

function Phone({ active, reduced, onTap }) {
  const g = useRef();
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const px = reduced ? 0 : state.pointer.x;
    const py = reduced ? 0 : state.pointer.y;
    const ry = -0.2 + px * 0.45 + (reduced ? 0 : Math.sin(t * 0.5) * 0.12);
    const rx = 0.06 - py * 0.25;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, ry, 4, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, rx, 4, dt);
    g.current.position.y = reduced ? 0 : Math.sin(t * 0.9) * 0.07;
  });

  return (
    <group ref={g} onClick={onTap}>
      {/* metal rim in the accent pink */}
      <RoundedBox args={[W + 0.04, H + 0.04, D - 0.02]} radius={R + 0.02} smoothness={6}>
        <meshStandardMaterial color="#d62976" metalness={0.8} roughness={0.25} />
      </RoundedBox>
      <RoundedBox args={[W, H, D]} radius={R} smoothness={6}>
        <meshStandardMaterial color="#0b0b0f" metalness={0.3} roughness={0.45} />
      </RoundedBox>
      <Screen active={active} />
      {/* Dynamic Island */}
      <RoundedBox args={[0.3, 0.085, 0.01]} radius={0.04} smoothness={4} position={[0, H / 2 - 0.12, FRONT + 0.004]}>
        <meshBasicMaterial color="#000" />
      </RoundedBox>
      {/* camera bump on the back */}
      <RoundedBox args={[0.4, 0.4, 0.05]} radius={0.09} smoothness={4} position={[-W / 2 + 0.29, H / 2 - 0.29, -D / 2 - 0.02]}>
        <meshStandardMaterial color="#1a1a1f" metalness={0.5} roughness={0.35} />
      </RoundedBox>
    </group>
  );
}

function Particles({ count = 520, reduced }) {
  const ref = useRef();
  const { positions, colors, dot } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const pal = PALETTE.map((h) => new THREE.Color(h));
    for (let i = 0; i < count; i++) {
      const r = 1.9 + Math.random() * 1.9;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      positions.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.75, r * Math.sin(ph) * Math.sin(th) - 0.6], i * 3);
      const c = pal[i % pal.length];
      colors.set([c.r, c.g, c.b], i * 3);
    }
    // soft round sprite
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const ctx = cv.getContext('2d');
    const grd = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 64, 64);
    return { positions, colors, dot: new THREE.CanvasTexture(cv) };
  }, [count]);

  useFrame((_, dt) => { if (!reduced && ref.current) ref.current.rotation.y += dt * 0.05; });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.09} map={dot} vertexColors transparent opacity={0.9} depthWrite={false} sizeAttenuation />
    </points>
  );
}

export default function HeroPhone({ active }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % LIVE.length);

  useEffect(() => {
    if (reduced || !active) return undefined;
    const id = setInterval(next, 2800);
    return () => clearInterval(id);
  }, [reduced, active]);

  const app = LIVE[index];

  return (
    <>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 4.7], fov: 35 }}
        frameloop={active ? 'always' : 'never'}
        gl={{ antialias: true, alpha: true }}
        aria-label="3D phone with a home screen of Jishnu's apps"
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 4, 5]} intensity={1.8} />
        <pointLight position={[-3, -2, 2]} intensity={14} color="#d62976" />
        <pointLight position={[3, 2, -2]} intensity={10} color="#4f5bd5" />
        <Suspense fallback={null}>
          <Phone active={app} reduced={reduced} onTap={next} />
        </Suspense>
        <Particles reduced={reduced} />
      </Canvas>
      <button className="cap3d" onClick={next} aria-label={`Showing ${app.name}. Show next app`}>
        <img src={app.img} alt="" />{app.name}<span>{app.sub}</span>
      </button>
    </>
  );
}
